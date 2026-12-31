export type Project = {
  slug: string;
  repo: string;
  title: string;
  category: "Automation" | "API testing" | "Development";
  summary: string;
  stack: string[];
  overview: string;
  problem: string;
  architecture: string;
  contributions: string;
  testing: string;
  challenge: string;
  result: string;
  demo?: string;
  evidence: { label: string; url: string }[];
};

// Pin supporting files to the revisions reviewed for each case study.
function snapshot(repo: string, revision: string) {
  return {
    repo,
    file: (label: string, path: string) => ({
      label,
      url: `https://github.com/mostvivat/${repo}/blob/${revision}/${path}`,
    }),
  };
}

const playwright = snapshot("Playwright_Automation_Testing", "987957a215aaafe8f569dbca0249cc56d5e08ed3");
const robot = snapshot("RobotFramework_Lab", "eb58e3a2c807b060753806add23ef5fa0784fad5");
const robotRoot = "robot-demo(CloudNC)";
const postman = snapshot("Postman-API-automationexercise", "0a6fda6e08a39827e1ba815f80ec5d364b145ee3");
const keptang = snapshot("Cloud-Mobile-Project-Keptang", "60e61656b461e53c55a363c7df7e5a97979ca280");
const postair = snapshot("PostAir_Weather_API", "e084f707503ba90f50a34d92cac5de9e8bef50e7");
const buddybot = snapshot("Project-Dialogflow-Flutter", "a2180c18cf37c3fc7b9164d0a607eb411d777303");
const reactfolio = snapshot("Select-Topic-ReactJS-Portfolio", "c249131ecb0441fa6469858afb877bef957a55bd");

export const projects: Project[] = [
  {
    slug: "playwright",
    repo: playwright.repo,
    title: "Playwright Test Suite",
    category: "Automation",
    summary: "Browser and API tests for sign-in, product search and cart quantities on Automation Exercise.",
    stack: ["Playwright", "TypeScript", "GitHub Actions"],
    overview:
      "I built a regression suite for Automation Exercise, a practice storefront. It follows shoppers through the site and checks the product API directly.",
    problem:
      "A cart with three products can hold nine items. A test that only counts rows can miss a broken quantity calculation.",
    architecture:
      "A shared fixture supplies four page objects: home, login, products and cart. Each object owns its selectors and actions. API tests use Playwright’s request fixture without opening a browser.",
    contributions:
      "I wrote the page objects, fixtures and tests, then configured GitHub Actions to run the suite on pushes and pull requests and save the HTML report.",
    testing:
      "In Chromium, I check valid and invalid sign-in, search results and cart totals. At the API level, I check response fields, unsupported methods and a search with a missing parameter.",
    challenge:
      "I separated three cart behaviors: adding distinct products, adding the same product repeatedly and adding several units of each product. Each test checks a different count.",
    result:
      "The suite defines 11 browser tests and 5 API tests. It captures a trace on the first retry so I can inspect the steps leading up to a failure.",
    evidence: [
      playwright.file("Page object fixtures", "fixtures/fixture_hw.ts"),
      playwright.file("API tests", "tests/TestCase_API/assignment_API_hw.spec.ts"),
      playwright.file("CI workflow", ".github/workflows/playwright.yml"),
    ],
  },
  {
    slug: "postman",
    repo: postman.repo,
    title: "Postman API Collection",
    category: "API testing",
    summary: "A collection of account and product requests for exploring valid inputs and error responses.",
    stack: ["Postman", "JavaScript", "REST"],
    overview:
      "I organized the Automation Exercise API into two workflows: managing a shopper’s account and exploring the product catalog.",
    problem:
      "Creating, looking up, updating and deleting an account requires the same test identity. Retyping it makes it easy to check the wrong account.",
    architecture:
      "Two Postman folders share a base URL and collection variables. A script on the registration request reads the submitted form fields for later requests.",
    contributions:
      "I built the request sequence, connected the account variables and paired common requests with invalid variants.",
    testing:
      "These are manual checks. I compare a product search with one missing its search term, then compare a supported catalog request with an unsupported HTTP method.",
    challenge:
      "To keep each comparison focused, I saved the valid and invalid requests separately. I can inspect both responses without editing the working example.",
    result:
      "The importable collection contains 14 requests: 8 for account management and 6 for products and brands.",
    evidence: [
      postman.file("Postman collection", "automationexercise-api.postman_collection.json"),
    ],
  },
  {
    slug: "robot",
    repo: robot.repo,
    title: "Robot Framework Lab",
    category: "Automation",
    summary: "One search journey tested with Selenium keywords, CSV data, and Given/When/Then scenarios.",
    stack: ["Robot Framework", "SeleniumLibrary", "CSVLibrary"],
    overview: "In this CloudNC practice lab, I used Google Search to compare ways of writing and maintaining browser tests in Robot Framework.",
    problem: "A search test mixes two concerns: how to drive the browser and which result to expect. Repeating both in every test makes a change to the expected links harder to review.",
    architecture: "SeleniumLibrary drives Chrome. The suites use setup and teardown hooks, and a separate browser example imports a reusable keyword and its variables from resource files.",
    contributions: "I practiced four versions of the search checks: direct browser commands, named variables, CSV-backed expectations, and Given/When/Then keywords.",
    testing: "The CSV suite searches for \u201crobot\u201d and checks for links to Thai Wikipedia and Longdo Dictionary. It checks that each link exists without assuming a particular ranking.",
    challenge: "The CSV version moves expected URLs out of the test steps, but its second test depends on the first loading the data. I'd move that read into suite setup so either test could run alone.",
    result: "The saved Robot Framework report from May 20, 2023 records two passes and no failures for the CSV suite. It covers that run only, not all five suites or today's search results.",
    evidence: [
      robot.file("CSV search checks", robotRoot + "/tests/browser/findingRobotCSV.robot"),
      robot.file("Given/When/Then scenarios", robotRoot + "/tests/browser/findingRobotGherkin.robot"),
      robot.file("Browser keywords", robotRoot + "/resources/browser/keywords.resource"),
      robot.file("Archived run results (XML)", robotRoot + "/output.xml"),
    ],
  },
  {
    slug: "keptang",
    repo: keptang.repo,
    title: "Keptang",
    category: "Development",
    summary: "An income and expense tracker with a Rust API, daily transactions and a running balance.",
    stack: ["Rust", "Actix Web", "MySQL", "JavaScript", "Postman"],
    overview:
      "I worked on Keptang with three teammates. The app lets people record income and expenses, review today’s entries and correct past transactions.",
    problem:
      "Correcting an entry needs to change both the transaction and the balance. Switching an expense to income is particularly easy to get wrong.",
    architecture:
      "HTML pages use JavaScript to call a Rust API. Actix Web routes requests to handlers, and a separate data layer reads and writes MySQL records.",
    contributions:
      "I contributed to the team project and committed the integrated frontend, backend, database schema and API examples together in the public repository.",
    testing:
      "The team’s Postman collection provides six manual requests. My proposed regression check is to add an expense, change it to income, delete it and verify that the balance returns to its starting value.",
    challenge:
      "The edit handler reads the original amount and category, reverses their effect on the balance, then applies the new entry. That handles changes to both the amount and the category.",
    result:
      "The integrated app supports adding, editing and deleting entries. An API Blueprint documents the requests and responses alongside the implementation.",
    evidence: [
      keptang.file("Transaction edit handler", "keptang_backend/src/handlers/editmoney_handler.rs"),
      keptang.file("API Blueprint", "keptang_presentation/Keptang_APIARY.apib"),
      keptang.file("Request collection", "postman/keptang.postman_collection.json"),
    ],
  },
  {
    slug: "postair",
    repo: postair.repo,
    title: "PostAir Weather API",
    category: "API testing",
    summary: "A contract testing demo that connects an OpenAPI weather specification to a Postman CI workflow.",
    stack: ["OpenAPI 3.1", "Postman CLI", "GitHub Actions"],
    overview:
      "I used Postman’s PostAir learning project to explore how a weather API can describe its behavior and run a collection during code review.",
    problem:
      "A successful forecast and a failed forecast return different kinds of data. Clients need a clear description of both before they can handle them reliably.",
    architecture:
      "The OpenAPI contract defines four GET endpoints: airport codes, turbulence, forecasts and aviation weather reports. A GitHub Actions workflow invokes the Postman CLI with a collection and environment.",
    contributions:
      "I added JSON and YAML versions of the demo contract to the repository and configured the workflow to authenticate with a GitHub Actions secret.",
    testing:
      "The workflow runs the Postman collection on pushes and pull requests to main. For a forecast contract check, I’d compare a successful response with the forecast schema and an unauthorized response with the shared error schema.",
    challenge:
      "Weather reports vary by endpoint, but error handling can stay consistent. The contract gives each report its own structure and uses the same problem details format for errors.",
    result:
      "All four endpoints document a successful response and four error responses. The workflow gives reviewers a repeatable way to run the connected collection.",
    evidence: [
      postair.file("OpenAPI contract", "api-docs/postair-openapi-3_1.yaml"),
      postair.file("Postman CLI workflow", ".github/workflows/main.yml"),
    ],
  },
  {
    slug: "buddybot",
    repo: buddybot.repo,
    title: "BuddyBot",
    category: "Development",
    summary: "A Flutter chatbot with Thai conversation starters, interactive replies and linked cards.",
    stack: ["Flutter", "Dart", "Dialogflow"],
    overview:
      "I built an Android chat interface where people can start with a Thai suggestion, type their own question or follow a link in a reply.",
    problem:
      "A chatbot can return more than a line of text. Some replies invite another question, while others need to open a resource outside the conversation.",
    architecture:
      "A Flutter screen sends each query to Dialogflow, then maps the response into chat bubbles, suggestion chips or cards in the message list.",
    contributions:
      "I connected the chat screen to Dialogflow, added starter prompts and wrote the interaction logic for text replies, choices and links.",
    testing:
      "My proposed widget tests would supply sample replies without calling Dialogflow. I’d check that a plain choice sends a new query, a linked choice opens its destination and an empty message stays unsent.",
    challenge:
      "Two suggestions can look alike but require different actions. The tap handler checks for a link before deciding whether to open it or send the suggestion as a message.",
    result:
      "The chat screen handles four reply formats: plain text, suggestion chips, linked chips and cards.",
    evidence: [
      buddybot.file("Chat screen", "lib/dialogflow.dart"),
      buddybot.file("Project documentation", "README.md"),
    ],
  },
  {
    slug: "reactfolio",
    repo: reactfolio.repo,
    title: "React Portfolio",
    category: "Development",
    summary: "My earlier portfolio, built with React Router, reusable project cards and shared content.",
    stack: ["React", "JavaScript", "React Router", "CSS"],
    overview:
      "I built this earlier version of my portfolio to give projects, background information and contact details their own pages.",
    problem:
      "A project appears both on the homepage and in the full project list. Maintaining separate descriptions would make it easy for them to drift apart.",
    architecture:
      "React Router maps URLs to page components. The homepage and project listing read from a common JavaScript data file and render reusable cards.",
    contributions:
      "I built the navigation, updated the homepage, added a certificate page and organized profile and project content in one place.",
    testing:
      "My proposed browser checks would compare a homepage project with its listing, follow its link, navigate back and confirm that an unknown URL shows the fallback page.",
    challenge:
      "The homepage uses compact cards with technology logos, while the projects page shows screenshots. Each card reads its own image from the same project record.",
    result:
      "The Vercel site includes five content routes and a custom fallback for unknown paths.",
    demo: "https://mostvivat.vercel.app/",
    evidence: [
      reactfolio.file("Route definitions", "src/App.js"),
      reactfolio.file("Homepage cards", "src/components/homepage/allProjectshome.js"),
      reactfolio.file("Project listing", "src/components/projects/allProjects.js"),
    ],
  },
];
