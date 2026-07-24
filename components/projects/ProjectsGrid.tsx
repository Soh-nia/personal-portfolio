"use client";

import { Fragment, useState } from "react";
import { projects, projectCategories, type ProjectCategory } from "@/lib/projects";
import ProjectCard from "./ProjectCard";
import CaseStudyPanel from "./CaseStudyPanel";

type TabId = "all" | ProjectCategory;

export default function ProjectsGrid() {
  const [category, setCategory] = useState<TabId>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [fading, setFading] = useState(false);

  const selectCategory = (id: TabId) => {
    if (id === category) return;
    setFading(true);
    setTimeout(() => {
      setCategory(id);
      setOpenId(null);
      setFading(false);
    }, 200);
  };

  const toggle = (id: string) => setOpenId((cur) => (cur === id ? null : id));

  const items = projects.filter((p) => category === "all" || p.category === category);

  return (
    <>
      <div
        className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0"
        role="tablist"
        aria-label="Filter projects"
      >
        {projectCategories.map((tab) => {
          const selected = category === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={selected}
              onClick={() => selectCategory(tab.id)}
              className={`whitespace-nowrap px-4 py-2 font-mono text-[10.5px] tracking-[.1em] transition-colors ${
                selected ? "bg-accent text-white" : "border border-ink/15 text-ink/65 hover:border-accent hover:text-accent"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        className={`mt-8 grid gap-5 transition-all duration-300 md:grid-cols-2 lg:grid-cols-3 ${
          fading ? "translate-y-2 opacity-0" : "opacity-100"
        }`}
      >
        {items.map((project) => (
          <Fragment key={project.id}>
            <ProjectCard project={project} open={openId === project.id} onToggle={() => toggle(project.id)} />
            {openId === project.id && <CaseStudyPanel project={project} onClose={() => setOpenId(null)} />}
          </Fragment>
        ))}
      </div>
    </>
  );
}
