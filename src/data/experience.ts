export type Position = {
  company: string;
  title: string;
  period: string;
  clientSite?: string;
  focus: string;
  contributions: { area: string; detail: string }[];
  methods: string[];
  technologies: string[];
};

// Public summary of the December 2026 CV. No internal system names.
export const positions: Position[] = [
  {
    company: "Apar Technologies Co., Ltd.",
    title: "Software QA Engineer (Outsourced)",
    period: "Aug 2025 – Present",
    clientSite: "TTB",
    focus: "Web and mobile banking payments",
    contributions: [
      { area: "Payment verification", detail: "I test payments manually on web and mobile, then compare the result on screen with the API response and the transaction stored in the database." },
      { area: "Web automation", detail: "I migrated Robot Framework scenarios to Playwright and TypeScript. I used page objects for screen interactions and fixtures for test setup, and I maintain shared helpers across scenarios." },
      { area: "Android automation", detail: "I built Maestro tests that follow payment journeys through the Android app." },
      { area: "Regression and release testing", detail: "I run regression suites in Jenkins and support system integration testing (SIT) and user acceptance testing (UAT). I log defects in Jira and investigate them with analysts and developers." },
    ],
    methods: ["End-to-end", "Regression", "SIT", "UAT"],
    technologies: ["Robot Framework", "Playwright", "TypeScript", "Maestro", "Postman", "Jenkins", "GitLab", "Jira"],
  },
  {
    company: "Entronica Co., Ltd.",
    title: "Software Tester (Outsourced)",
    period: "Jun 2024 – Aug 2025",
    clientSite: "AIS",
    focus: "Telecom orders and service activation",
    contributions: [
      { area: "Order processing", detail: "I followed telecom orders from submission to service activation, using Postman to inspect API requests and responses along the way." },
      { area: "Data consistency", detail: "I used DBeaver and PL/SQL Developer to compare order and service records across Oracle, SQL Server and PostgreSQL." },
      { area: "Defect follow-up", detail: "I documented test cases, tracked defects in Jira and Zephyr, and worked with developers and system analysts to retest fixes and support user acceptance testing." },
    ],
    methods: ["API testing", "Integration", "Database validation", "UAT"],
    technologies: ["Postman", "DBeaver", "PL/SQL Developer", "Oracle", "SQL Server", "PostgreSQL", "Jira", "Zephyr"],
  },
  {
    company: "Bangkok Payment Solutions Co., Ltd.",
    title: "Quality Assurance Intern",
    period: "Dec 2023 – Apr 2024",
    focus: "Payment terminals and point-of-sale systems",
    contributions: [
      { area: "Device setup and testing", detail: "I configured payment terminals and ran manual functional tests to check how each terminal worked with the connected point-of-sale system." },
      { area: "Test reporting", detail: "I logged defects found during terminal testing and kept the QA team’s test reports up to date." },
    ],
    methods: ["Manual testing", "Functional testing"],
    technologies: ["Payment terminals", "Point-of-sale integration"],
  },
];
