"use client";

import { useState } from "react";
import type { Essay } from "@/lib/essays";
import { sitePath } from "@/lib/site-path";
import { MmzCover } from "./mmz-cover";
import { productTags, projects, type ProductTagId } from "@/lib/projects";

const sides = [
  ["all", "Все"],
  ["architect", "Архитектор"],
  ["bureau", "Бюро"],
] as const;

function tagOf(id: string) {
  return productTags.find((tag) => tag.id === id);
}

type CardIntro = Pick<Essay, "label" | "heroTitle" | "quote" | "showQuoteDash">;

export function PortfolioGrid({ intros }: { intros: Partial<Record<string, CardIntro>> }) {
  const [side, setSide] = useState<(typeof sides)[number][0]>("all");
  const [tag, setTag] = useState<ProductTagId | "">("");

  const visible = projects.filter((project) => {
    const ids = project.tags;
    if (side !== "all" && !ids.some((id) => tagOf(id)?.side === side)) return false;
    if (tag && !ids.includes(tag)) return false;
    return true;
  });

  function count(next: (typeof sides)[number][0]) {
    return projects.filter((project) => next === "all" || project.tags.some((id) => tagOf(id)?.side === next)).length;
  }

  return (
    <div className="portfolio-tabs">
      <div className="filter-list" role="group" aria-label="Чьи работы">
        {sides.map(([id, label]) => (
          <button key={id} type="button" className="filter" aria-pressed={side === id} onClick={() => setSide(id)}>
            {label}<sup>{String(count(id)).padStart(2, "0")}</sup>
          </button>
        ))}
      </div>
      <div className="portfolio-tags" role="group" aria-label="Продукты">
        {productTags.map((item) => (
          <button key={item.id} type="button" aria-pressed={tag === item.id} onClick={() => setTag(tag === item.id ? "" : item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      {visible.length === 0 ? <p className="portfolio-empty">Таких работ пока нет.</p> : null}
      <div className="portfolio-grid">
        {visible.map((project, index) => (
          <article key={project.slug} id={`project-${project.slug}`} className="work-card">
            <a href={sitePath(`/portfolio/${project.slug}`)}>
              <div className={`work-image media-frame${project.slug === "dobrograd" ? " work-image-dobrograd" : ""}`}>
                {project.slug === "mmz" ? <MmzCover layout="card" /> : (
                  <img
                    src={sitePath(`/assets/${"portfolioImage" in project ? project.portfolioImage : project.image}.jpg`)}
                    alt={project.name}
                    loading={index === 0 ? "eager" : "lazy"}
                    style={{ objectPosition: "portfolioImagePosition" in project ? project.portfolioImagePosition : "imagePosition" in project ? project.imagePosition : undefined }}
                  />
                )}
                <span className="image-tag">{project.year ? `${project.status} · ${project.year}` : project.status}</span>
                <span className="work-view">Смотреть</span>
              </div>
            </a>
            <div className="work-meta">
              <div>
                {project.tags.length === 0 ? <span className="project-kicker">{intros[project.slug]?.label ?? <>{project.category} · {project.place}</>}</span> : null}
                <h2><a href={sitePath(`/portfolio/${project.slug}`)}>{intros[project.slug]?.heroTitle ?? project.name}</a></h2>
                <p className="work-quote">{intros[project.slug]?.showQuoteDash !== false && "— "}{intros[project.slug]?.quote ?? project.caption}</p>
                {project.tags.length ? (
                  <ul className="work-tags">
                    {project.tags.map((id) => {
                      const tag = tagOf(id);
                      return <li key={id}>{tag ? <a href={sitePath(tag.href)}>{tag.label}</a> : null}</li>;
                    })}
                  </ul>
                ) : null}
              </div>
              <span className="work-number">{String(projects.indexOf(project) + 1).padStart(2, "0")}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
