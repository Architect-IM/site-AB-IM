import { bureauProduct } from "@/lib/bureau-products";
import { sitePath } from "@/lib/site-path";
import type { projects } from "@/lib/projects";
import { NextProject } from "./next-project";
import { MmzPlan } from "./mmz-plan";
import styles from "./mmz-project.module.css";

type Project = (typeof projects)[number];

export function MmzProject({ project, next }: { project: Project; next: Project }) {
  return (
    <main id="content" className={`inner-page pp ${styles.project}`}>
      <header className={styles.header} data-project={project.slug}>
        <p className="section-label">{project.category} · {project.place}</p>
        <div className={styles.brand}>
          <span className={styles.logo}>
            <img
              src={sitePath("/assets/portfolio/mmz/logo-full.jpg")}
              width={836}
              height={326}
              alt="ММЗ — Мытищинский машиностроительный завод"
            />
          </span>
          <h1>{project.name}</h1>
        </div>
      </header>

      <section className={styles.about} id="about" aria-labelledby="about-project">
        <style>{`
          @font-face {
            font-family: "MMZ Onest";
            src: url("${sitePath("/assets/portfolio/mmz/fonts/onest-regular.ttf")}") format("truetype");
            font-weight: 400;
            font-display: swap;
          }
          @font-face {
            font-family: "MMZ Onest";
            src: url("${sitePath("/assets/portfolio/mmz/fonts/onest-medium.ttf")}") format("truetype");
            font-weight: 500;
            font-display: swap;
          }
        `}</style>
        <h2 id="about-project">О проекте</h2>
        <div className={styles.story}>
          <p className={styles.intro}>Для ОАО «ММЗ» мы спроектировали отдельно стоящий цех для очистки стоков гальванического производства.</p>
          <dl>
            <div><dt>Площадь цеха</dt><dd>182 м²</dd></div>
            <div><dt>Объём стоков</dt><dd>6 м³/ч</dd></div>
            <div><dt>Год проектирования</dt><dd>{project.year}</dd></div>
          </dl>
          <p>Мы подготовили проектную и рабочую документацию. Проект прошёл государственную экспертизу и получил положительное заключение ГАУ МО «Мособлгосэкспертиза».</p>
          <p>Бюро также взяло на себя функции технического заказчика. В нашу работу входили получение технических условий и согласование проектной документации с Министерством природных ресурсов и экологии РФ, ОАО «Водоканал», ОАО «Теплосеть» и Федеральным агентством воздушного транспорта.</p>
        </div>
      </section>

      <MmzPlan src={sitePath("/assets/portfolio/mmz/plan.png")} />

      <section className="pp-products">
        <p className="pp-kicker">Из чего состояла работа</p>
        <div>
          {project.tags.map((slug) => {
            const service = bureauProduct(slug);
            return service ? (
              <a key={slug} href={sitePath(`/bureau/uslugi/${slug}`)}>
                <span>Бюро</span>
                <strong>{service.title}</strong>
              </a>
            ) : null;
          })}
        </div>
      </section>
      <NextProject next={next} textOnly />
    </main>
  );
}
