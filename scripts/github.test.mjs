import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { parseCalendar, selectRepositories } from "./github.mjs";

const snapshot = JSON.parse(readFileSync(new URL("../src/data/github.json", import.meta.url), "utf8"));
const rows = snapshot.repos.map((repo) => ({
  name: repo.name,
  visibility: "public",
  private: false,
  language: repo.language,
  stargazers_count: repo.stars,
  updated_at: repo.updatedAt,
  html_url: repo.url,
  owner: { login: "not needed on the website" },
}));

test("repository snapshot only contains selected public fields and preserves null languages", () => {
  assert.deepEqual(selectRepositories([...rows, { ...rows[0], name: "irrelevant" }]), snapshot.repos);
});

test("incomplete, private, or malformed repository responses cannot replace the snapshot", () => {
  assert.throws(() => selectRepositories(rows.slice(1)), /Incomplete metadata/);
  for (const change of [{ private: true }, { stargazers_count: -1 }, { html_url: "https://example.org" }]) {
    assert.throws(() => selectRepositories([{ ...rows[0], ...change }, ...rows.slice(1)]), /Incomplete metadata/);
  }
});

const total = snapshot.contributions.reduce((sum, day) => sum + day.count, 0);
const markup = `<h2 id="js-contribution-activity-description">${total} contributions</h2>` +
  snapshot.contributions.map(({ date, level, count }, index) =>
    `<td id="day-${index}" data-level="${level}" data-date="${date}"></td>` +
    `<tool-tip for="day-${index}">${count || "No"} contribution${count === 1 ? "" : "s"} on ${date}.</tool-tip>`
  ).reverse().join("");

test("calendar orders days by date, preserves actual counts and matches GitHub's total", () => {
  assert.deepEqual(parseCalendar(markup), snapshot.contributions);
});

test("missing tooltips, changed totals and unavailable calendars are not treated as zero activity", () => {
  assert.throws(() => parseCalendar(markup.replace('for="day-0"', 'for="unknown"')), /Invalid contribution/);
  assert.throws(() => parseCalendar(markup.replace(`>${total} contributions`, ">999999 contributions")), /total/);
  assert.throws(() => parseCalendar("<html>Unavailable</html>"), /Incomplete calendar/);
});

test("offline builds can use the committed, validated snapshot", () => {
  const result = execFileSync(process.execPath, [fileURLToPath(new URL("./github.mjs", import.meta.url))], {
    encoding: "utf8",
    env: { ...process.env, GITHUB_DATA_OFFLINE: "1" },
  });
  assert.ok(result.includes(`using the checked-in snapshot through ${snapshot.snapshotDate}`));
});
