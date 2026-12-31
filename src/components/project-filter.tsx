"use client";

import { useState, type ReactNode } from "react";
import { LazyMotion, domAnimation, MotionConfig, m } from "motion/react";
import type { Project } from "@/data/projects";

type Category = "All" | Project["category"];
type Item = Pick<Project, "slug" | "category"> & { card: ReactNode };

export function ProjectFilter({ items }: { items: Item[] }) {
  const [active, setActive] = useState<Category>("All");
  const categories: Category[] = ["All", ...new Set(items.map(item => item.category))];
  const shown = items.filter(item => active === "All" || item.category === active);
  return (
    <section id="projects" aria-labelledby="featured-title" className="wrap block-section featured">
      <div className="section-head">
        <h2 id="featured-title">Featured projects</h2>
        <div className="filters" role="group" aria-label="Project categories">
          {categories.map(category => (
            <button key={category} aria-pressed={active === category} onClick={() => setActive(category)}>
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="sr-only" role="status">{shown.length} {shown.length === 1 ? "project" : "projects"}</div>
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">
          <div className="project-grid">
            {shown.map(({ slug, card }) => (
              <m.div key={slug} layout="position" initial={false} transition={{ duration: 0.25, ease: "easeOut" }}>
                {card}
              </m.div>
            ))}
          </div>
        </MotionConfig>
      </LazyMotion>
    </section>
  );
}
