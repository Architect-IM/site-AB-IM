import { sitePath } from "@/lib/site-path";
import type { projects } from "@/lib/projects";
import { MmzCover } from "./mmz-cover";

type Project = (typeof projects)[number];

export function NextProject({ next, textOnly = false }: { next: Project; textOnly?: boolean }) {
  return (
    <a className="next-project" href={sitePath(`/portfolio/${next.slug}`)}>
      <span className="section-label">Следующий проект</span>
      <span>
        {next.name}
        <small>— {next.caption}</small>
      </span>
      {!textOnly && (next.slug === "mmz" ? <MmzCover layout="wide" /> : (
        <img src={sitePath(`/assets/${next.image}.jpg`)} alt="" loading="lazy" />
      ))}
    </a>
  );
}
