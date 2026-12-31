export type Position = {
  company: string;
  title: string;
  period: string;
  responsibilities: string[];
  methods: string[];
  technologies: string[];
  achievements: string[];
};

// Public summary of the December 2026 CV. No client or internal system names.
export const positions: Position[] = [
  {
    company: "Apar Technologies Co., Ltd.",
    title: "Software QA Engineer (Outsourced)",
    period: "Aug 2025 – Present",
    responsibilities: [
      "I test web and mobile payment journeys, from the first screen to the API response and database record.",
      "I maintain regression suites, run them in Jenkins, and work with analysts and developers to investigate defects.",
    ],
    methods: ["End-to-end", "Regression", "SIT", "UAT"],
    technologies: ["Playwright", "TypeScript", "Maestro", "Postman", "Jenkins", "GitLab"],
    achievements: [
      "I migrated Robot Framework scenarios to Playwright using page objects, fixtures, and reusable helpers. I also built Android tests with Maestro.",
    ],
  },
  {
    company: "Entronica Co., Ltd.",
    title: "Software Tester (Outsourced)",
    period: "Jun 2024 – Aug 2025",
    responsibilities: [
      "I used Postman to check API payloads and followed telecom orders through service activation.",
      "I compared records across Oracle, SQL Server, and PostgreSQL, documented test cases, and retested fixes with developers and system analysts.",
    ],
    methods: ["API testing", "Integration", "Database validation", "UAT"],
    technologies: ["Postman", "DBeaver", "PL/SQL Developer", "Jira Zephyr"],
    achievements: [],
  },
  {
    company: "Bangkok Payment Solutions Co., Ltd.",
    title: "Quality Assurance Intern",
    period: "Dec 2023 – Apr 2024",
    responsibilities: [
      "I configured payment terminals and ran manual tests to check how the devices worked with point-of-sale systems.",
      "I logged defects and maintained test reports with the QA team.",
    ],
    methods: ["Manual testing", "Functional testing"],
    technologies: ["Payment terminals", "Point-of-sale integration"],
    achievements: [],
  },
];
