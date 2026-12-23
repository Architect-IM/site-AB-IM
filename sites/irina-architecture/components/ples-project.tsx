import { sitePath } from "@/lib/site-path";
import type { projects } from "@/lib/projects";
import { ProjectTalk } from "@/components/project-talk";
import { NextProject } from "@/components/next-project";
import { PlesPlan } from "@/components/ples-plan";

type Project = (typeof projects)[number];

const shot = (name: string) => sitePath(`/assets/portfolio/ples/${name}.jpg`);

const products = [
  ["Идеологическое и концептуальное проектирование частных владений", "Архитектор", "/napravleniya/houses/estate-concept"],
] as const;

export function PlesProject({ project, next }: { project: Project; next: Project }) {
  return (
    <main id="content" className="inner-page pp pp-ples">
      <section className="pp-hero">
        <img src={shot("01")} alt="Приёмный дом в Плёсе зимой: несколько деревянных объёмов под резными скатами" style={{ objectPosition: "center 42%" }} />
        <div className="pp-hero-copy">
          <p className="section-label">Плёс · 2021</p>
          <h1>{project.name}</h1>
          <p className="pp-hero-quote">— Традиционный фасад, современный дом.</p>
        </div>
      </section>

      <ProjectTalk project={project} />

      <section className="pp-path">
        <img src={shot("court")} alt="Приёмный дом летом: несколько скатов, крыльца и пруд перед фасадом" />
        <div>
          <h2>Фасады в ажурной резьбе</h2>
          <p>Скаты, наличники, орнамент и крыльца взяты из русского деревянного зодчества. Фасады — натуральная лиственница. Это дом с очевидным характером, в духе своего места.</p>
        </div>
      </section>

      <div className="pp-pair">
        <figure>
          <img src={shot("porch")} alt="Крыльцо приёмного дома зимой: резной навес и каменный цоколь" />
          <figcaption>Зима. Крыльцо гостиной</figcaption>
        </figure>
        <figure>
          <img src={shot("gable")} alt="Резная кровля приёмного дома ранней осенью" style={{ objectPosition: "center 42%" }} />
          <figcaption>Ранняя осень. Резная кровля</figcaption>
        </figure>
      </div>

      <PlesPlan />

      <section className="pp-two">
        <div>
          <p className="pp-kicker">Архитектор</p>
          <p>Концепция приёмного дома. Фасад держит деревянную традицию Плёса, план разводит приёмы, гостей и персонал.</p>
        </div>
        <div>
          <p className="pp-kicker">Сейчас</p>
          <p>Концепция, 2021. В стройку не ушла. Пока)</p>
        </div>
      </section>

      <section className="pp-products">
        <p className="pp-kicker">Из чего собрана эта работа</p>
        <div>
          {products.map(([title, side, href]) => (
            <a key={title} href={sitePath(href)}>
              <span>{side}</span>
              <strong>{title}</strong>
            </a>
          ))}
        </div>
      </section>

      <NextProject next={next} />
    </main>
  );
}
