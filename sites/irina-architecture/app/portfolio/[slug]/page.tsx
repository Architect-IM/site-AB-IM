import { sitePath } from "@/lib/site-path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClientProject } from "@/components/client-project";
import { DobrogradProject } from "@/components/dobrograd-project";
import { SaburovoProject } from "@/components/saburovo-project";
import { MmzProject } from "@/components/mmz-project";
import { GostecProject } from "@/components/gostec-project";
import { ZharProject } from "@/components/zhar-project";
import { RuzaProject } from "@/components/ruza-project";
import { KabardinkaProject } from "@/components/kabardinka-project";
import { PlesProject } from "@/components/ples-project";
import { NovoeProject } from "@/components/novoe-project";
import { IvanovoProject } from "@/components/ivanovo-project";
import { PozdnyakovoProject } from "@/components/pozdnyakovo-project";
import { ChitaProject } from "@/components/chita-project";
import { ZnamenieProject } from "@/components/znamenie-project";
import { ProjectEssay } from "@/components/project-essay";
import { projects } from "@/lib/projects";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return { title: project?.name ?? "Проект не найден", description: project?.description };
}

export default async function Project({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  if (project.slug === "pokrovskiy-pryanik") return <ClientProject project={project} next={next} />;
  if (project.slug === "saburovo") return <SaburovoProject project={project} next={next} />;
  if (project.slug === "mmz") return <MmzProject project={project} next={next} />;
  if (project.slug === "dobrograd") return <DobrogradProject project={project} next={next} />;
  if (project.slug === "gostec") return <GostecProject project={project} next={next} />;
  if (project.slug === "zhar-ptitsa") return <ZharProject project={project} next={next} />;
  if (project.slug === "ruza") return <RuzaProject project={project} next={next} />;
  if (project.slug === "kabardinka") return <KabardinkaProject project={project} next={next} />;
  if (project.slug === "ples") return <PlesProject project={project} next={next} />;
  if (project.slug === "novoe") return <NovoeProject project={project} next={next} />;
  if (project.slug === "ivanovo") return <IvanovoProject project={project} next={next} />;
  if (project.slug === "pozdnyakovo") return <PozdnyakovoProject project={project} next={next} />;
  if (project.slug === "uspenskiy-chita") return <ChitaProject project={project} next={next} />;
  if (project.slug === "znamenie") return <ZnamenieProject project={project} next={next} />;
  return <ProjectEssay project={project} next={next} />;
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
