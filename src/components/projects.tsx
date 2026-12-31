import Link from "next/link";
import Image from "next/image";
import { CloudSun, CreditCard, MessageCircleMore, Star, Wallet } from "lucide-react";
import { siPostman, siReact, siRobotframework } from "simple-icons";
import { projects, type Project } from "@/data/projects";
import { getRepo } from "@/lib/github";
import { profile } from "@/data/profile";
import { GitHub } from "./marks";
import { ProjectFilter } from "./project-filter";

function Screen({ slug }: { slug: string }) {
  switch (slug) {
    case "playwright":
      return <>
        <span className="mock-title">cart.spec.ts</span>
        <code><b>test</b>(<i>&quot;cart totals&quot;</i>, <b>async</b> () =&gt; {"{"}</code>
        <code>  <b>await</b> cart.add(product);</code>
        <code>  <b>await</b> expect(quantity)</code>
        <code>    .toHaveText(<i>&quot;1&quot;</i>);</code>
        <code>{"}"});</code>
      </>;
    case "robot":
      return <>
        <span className="mock-title">findingRobot.robot</span>
        <code><b>*** Test Cases ***</b></code>
        <code>Search for robot</code>
        <code>  <i>Input Text</i>    id=APjFqb    robot</code>
        <code>  <i>Press Keys</i>    id=APjFqb    ENTER</code>
        <code>  <i>Page Should Contain Link</i></code>
      </>;
    case "postman":
      return <>
        <span className="mock-title"><strong>POST</strong> /api/searchProduct</span>
        <code>{"{"}</code>
        <code>  <i>&quot;responseCode&quot;</i>: <b>200</b>,</code>
        <code>  <i>&quot;products&quot;</i>: [</code>
        <code>    {"{"} <i>&quot;id&quot;</i>: <b>1</b> {"}"}</code>
        <code>  ]</code>
        <code>{"}"}</code>
      </>;
    case "keptang":
      return <>
        <span className="mock-title"><Wallet size={15} /> Keptang</span>
        <div className="mini-wallet"><CreditCard size={22} /><span>Balance</span></div>
        <span className="mini-bar" /><span className="mini-bar" />
      </>;
    case "postair":
      return <>
        <span className="mock-title">OpenAPI 3.1</span>
        {["/airports", "/forecast", "/metars", "/turbulence"].map(path => <code key={path}><b>GET</b> {path}</code>)}
      </>;
    case "buddybot":
      return <><span className="mock-title">BuddyBot</span><span className="bubble" /><span className="bubble" /><span className="bubble" /></>;
    default:
      return <><span className="mock-title">React Portfolio</span><span className="mini-bar" /><span className="mini-bar" /><span className="mini-bar" /></>;
  }
}

export function ProjectArt({ slug }: { slug: string }) {
  return (
    <div className={"project-art " + slug} aria-hidden="true">
      <div className="art-grid" />
      <div className="art-logo">
        {slug === "playwright" && <Image src="/images/playwright.svg" alt="" width={122} height={122} />}
        {(slug === "postman" || slug === "reactfolio") && <svg viewBox="0 0 24 24"><path fill="currentColor" d={slug === "postman" ? siPostman.path : siReact.path} /></svg>}
        {slug === "robot" && <svg viewBox="0 0 24 24"><path fill="currentColor" d={siRobotframework.path} /></svg>}
        {slug === "keptang" && <Wallet strokeWidth={1.65} />}
        {slug === "postair" && <CloudSun strokeWidth={1.5} />}
        {slug === "buddybot" && <MessageCircleMore strokeWidth={1.55} />}
      </div>
      <div className="mock-screen"><Screen slug={slug} /></div>
    </div>
  );
}

export function RepoMeta({ project }: { project: Project }) {
  const repo = getRepo(project.repo);
  const url = repo?.url ?? profile.social.github + "/" + project.repo;
  const date = repo && new Date(repo.updatedAt).toLocaleDateString("en-US", {
    month: "short", year: "numeric", day: "numeric", timeZone: "UTC",
  });
  return (
    <div className="repo-meta">
      <a href={url} aria-label={project.title + " repository on GitHub"} title="View repository"><GitHub size={17} /></a>
      {repo && <>
        <span className="inline-flex items-center gap-1" title="GitHub stars"><Star size={14} />{repo.stars}<span className="sr-only"> stars</span></span>
        <span title={repo.language ? "Primary language on GitHub" : "File format (no GitHub language)"}>{repo.language || (project.slug === "postman" ? "JSON" : "OpenAPI")}</span>
        <time dateTime={repo.updatedAt}>Updated {date}</time>
      </>}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <ProjectArt slug={project.slug} />
      <div className="card-body">
        <h3><Link href={"/projects/" + project.slug + "/"}>{project.title}</Link></h3>
        <p>{project.summary}</p>
        <div className="tags">
          {project.stack.slice(0, 3).map(label => <span key={label}>{label}</span>)}
        </div>
        <RepoMeta project={project} />
      </div>
    </article>
  );
}

export function Projects() {
  return <ProjectFilter items={projects.map(project => ({
    slug: project.slug, category: project.category, card: <ProjectCard project={project} />,
  }))} />;
}
