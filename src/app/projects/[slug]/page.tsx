import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, Globe } from "lucide-react";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { ProjectArt, RepoMeta } from "@/components/projects";
import { GitHub } from "@/components/marks";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function loadProject(params: Props["params"]) {
  const { slug } = await params;
  return projects.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, summary, slug } = await loadProject(params);
  const canonical = "/projects/" + slug + "/";
  const images = ["/images/" + slug + ".png"];
  return {
    title, description: summary, alternates: { canonical },
    openGraph: { title, description: summary, url: canonical, images, type: "article" },
    twitter: { card: "summary_large_image", title, description: summary, images },
  };
}

export default async function CaseStudy({ params }: Props) {
  const project = await loadProject(params);
  const { title, stack, category, overview, slug, demo, evidence, repo } = project;
  const parts = [
    ["The problem", project.problem],
    ["Architecture", project.architecture],
    ["My contribution", project.contributions],
    ["Testing strategy", project.testing],
    ["Challenge and solution", project.challenge],
    ["Results", project.result],
  ];
  return (
    <main className="wrap case" id="main" tabIndex={-1}>
      <Link className="back" href="/#projects">Back to projects</Link>
      <div className="case-top">
        <div>
          <span>{category}</span>
          <h1>{title}</h1>
          <p>{overview}</p>
          <div className="tags">{stack.map(item => <span key={item}>{item}</span>)}</div>
          <div className="flex flex-wrap gap-3">
            <a className="button primary" href={profile.social.github + "/" + repo}><GitHub size={18} />View repository</a>
            {demo && <a className="button secondary" href={demo}><Globe size={18} />Live demo</a>}
          </div>
        </div>
        <div className="case-image"><ProjectArt slug={slug} /><RepoMeta project={project} /></div>
      </div>
      <div className="case-grid">
        <article>
          {parts.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
        </article>
        <aside>
          <h2><BookOpen size={20} />Source files</h2>
          {evidence.map(({ url, label }) => <a key={url} href={url}>{label}</a>)}
        </aside>
      </div>
      <Link className="back" href="/#projects">All projects</Link>
    </main>
  );
}
