import { Activity, Braces, Database, ListChecks, PanelsTopLeft, Workflow } from "lucide-react";
import {
  siCss, siDart, siDbeaver, siElastic, siFlutter, siGooglesheets, siGraylog, siGitlab, siGithubactions, siJenkins,
  siHtml5, siJavascript, siJira, siPostgresql, siPostman, siReact,
  siRobotframework, siRust, siSelenium, siTypescript,
} from "simple-icons";

export const skills = [
  {
    category: "Quality assurance", icon: ListChecks,
    items: ["Manual testing", "Automated testing", "Regression testing", "Black-box testing", "Responsive UI testing", "API testing"],
  },
  {
    category: "Test automation", icon: Workflow,
    items: ["Playwright", "Selenium", "Robot Framework", "Maestro", "Page Object Model", "Jenkins", "GitLab", "GitHub Actions"],
  },
  {
    category: "API & database", icon: Database,
    items: ["Postman", "SQL", "PL/SQL", "Oracle", "PostgreSQL", "SQL Server", "DBeaver"],
  },
  {
    category: "Monitoring & debugging", icon: Activity,
    items: ["Elasticsearch", "Graylog", "WinSCP"],
  },
  {
    category: "Test management", icon: PanelsTopLeft,
    items: ["Jira", "Zephyr", "Google Sheets", "Microsoft Excel"],
  },
  {
    category: "Development", icon: Braces,
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Rust", "Flutter", "Dart"],
  },
];

export const technologyLogos: Record<string, { path: string }> = {
  "Robot Framework": siRobotframework, "GitHub Actions": siGithubactions, Jenkins: siJenkins, GitLab: siGitlab,
  CSS: siCss, HTML: siHtml5, Dart: siDart, DBeaver: siDbeaver, Elasticsearch: siElastic,
  Flutter: siFlutter, "Google Sheets": siGooglesheets, Graylog: siGraylog, JavaScript: siJavascript,
  Jira: siJira, PostgreSQL: siPostgresql, Postman: siPostman, React: siReact,
  Rust: siRust, Selenium: siSelenium, TypeScript: siTypescript,
};
