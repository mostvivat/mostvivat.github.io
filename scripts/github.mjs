import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { pathToFileURL } from "node:url";

const account = "mostvivat";
const profile = `https://github.com/${account}`;
const destination = new URL("../src/data/github.json", import.meta.url);
const selected = [
  "Playwright_Automation_Testing",
  "RobotFramework_Lab",
  "Postman-API-automationexercise",
  "PostAir_Weather_API",
  "Cloud-Mobile-Project-Keptang",
  "Project-Dialogflow-Flutter",
  "Select-Topic-ReactJS-Portfolio",
  "mostvivat.github.io",
  "Playwright_AutomationExerciseTestscript",
];

function isDate(date) {
  return /^\d{4}-\d{2}-\d{2}$/.test(date)
    && Number.isFinite(Date.parse(date))
    && new Date(date).toISOString().slice(0, 10) === date;
}

function validateCalendar(days) {
  // GitHub's rolling year starts on a Sunday and ends on the current day.
  if (days.length < 365 || days.length > 372) throw new Error("Incomplete calendar");
  for (const [index, day] of days.entries()) {
    if (!isDate(day.date)
      || (index > 0 && Date.parse(day.date) - Date.parse(days[index - 1].date) !== 86_400_000)
      || !Number.isInteger(day.level) || day.level < 0 || day.level > 4
      || !Number.isSafeInteger(day.count) || day.count < 0
      || (day.count === 0) !== (day.level === 0)) {
      throw new Error("Invalid contribution day");
    }
  }
}

// The public calendar is available without a GraphQL token. Match tooltips to
// their cells by ID: GitHub emits weekdays in rows, not chronological order.
export function parseCalendar(html) {
  const counts = new Map();
  for (const [, id, value] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on /g)) {
    counts.set(id, value === "No" ? 0 : Number(value.replaceAll(",", "")));
  }
  const days = [];
  for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    days.push({
      date: tag.match(/\bdata-date="([^"]+)"/)?.[1],
      level: Number(tag.match(/\bdata-level="([0-4])"/)?.[1]),
      count: counts.get(tag.match(/\bid="([^"]+)"/)?.[1]),
    });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  validateCalendar(days);
  const total = html.match(/id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contributions?\b/)?.[1];
  if (days.reduce((sum, day) => sum + day.count, 0) !== Number(total?.replaceAll(",", ""))) {
    throw new Error("Calendar total does not match GitHub");
  }
  return days;
}

function validateRepositories(repos) {
  for (const name of selected) {
    const repo = repos.find((entry) => entry.name === name);
    if (!repo || repo.url !== `${profile}/${name}`
      || !(repo.language === null || typeof repo.language === "string")
      || !Number.isSafeInteger(repo.stars) || repo.stars < 0
      || !Number.isFinite(Date.parse(repo.updatedAt))) {
      throw new Error(`Incomplete metadata for ${name}`);
    }
  }
}

export function selectRepositories(rows) {
  const repos = rows
    .filter((row) => row.private === false && row.visibility === "public" && selected.includes(row.name))
    .map((row) => ({
      name: row.name,
      language: row.language,
      stars: row.stargazers_count,
      updatedAt: row.updated_at,
      url: row.html_url,
    }));
  validateRepositories(repos);
  return repos;
}

async function request(url, headers) {
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(10_000), redirect: "error" });
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);
  return response;
}

async function refresh() {
  // Never send a credential to the HTML endpoint or include it in generated data.
  const token = process.env.GITHUB_TOKEN;
  const [repos, calendar] = await Promise.all([
    request(`https://api.github.com/users/${account}/repos?per_page=100`, {
      Accept: "application/vnd.github+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    }).then((response) => response.json()).then(selectRepositories),
    request(`https://github.com/users/${account}/contributions`, {
      "Accept-Language": "en-US",
    }).then((response) => response.text()).then(parseCalendar),
  ]);

  const snapshot = { snapshotDate: calendar.at(-1).date, repos, contributions: calendar };
  const temp = new URL("github.json.tmp", destination);
  await mkdir(new URL(".", destination), { recursive: true });
  await writeFile(temp, JSON.stringify(snapshot, null, 2) + "\n");
  await rename(temp, destination);
  console.info(`GitHub: refreshed ${repos.length} repositories and ${calendar.length} days through ${snapshot.snapshotDate}.`);
}

async function main() {
  if (existsSync(".env.local")) process.loadEnvFile(".env.local");
  if (process.env.GITHUB_DATA_OFFLINE !== "1") {
    try {
      await refresh();
      return;
    } catch (error) {
      console.warn(`GitHub: refresh skipped (${error.message}).`);
    }
  }
  // Never replace a working snapshot with empty entries, fake counts, or a
  // partial response if either public endpoint is unavailable or changed.
  const cached = JSON.parse(await readFile(destination, "utf8"));
  validateRepositories(cached.repos);
  validateCalendar(cached.contributions);
  if (cached.snapshotDate !== cached.contributions.at(-1).date) throw new Error("Invalid snapshot date");
  console.info(`GitHub: using the checked-in snapshot through ${cached.snapshotDate}.`);
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) await main();
