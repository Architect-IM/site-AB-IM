import { NextProject } from "@/components/next-project";
import { ProjectMotionVideo } from "@/components/project-motion-video";
import { ZnamenkaCase } from "@/components/znamenka-case";
import { znamenieScan } from "@/lib/product-takes";
import type { projects } from "@/lib/projects";
import { sitePath } from "@/lib/site-path";
import styles from "./znamenie-project.module.css";

type Project = (typeof projects)[number];
const photos = "/assets/portfolio/znamenie";

export function ZnamenieProject({ project, next }: { project: Project; next: Project }) {
  return (
    <main id="content" className={`inner-page ${styles.project}`}>
      <header className={styles.intro}>
        <div className={styles.copy}>
          <p className="section-label crumb-levels">
            <a href={sitePath("/portfolio")}>← Портфолио</a>
            <a href={sitePath("/bureau/uslugi/survey")}>← Обследование зданий</a>
          </p>
          <h1>{project.name}</h1>
          <p className={styles.lead}>Кирпичный храм построили в 1804 году. Нашему бюро предстояло выяснить, можно ли вернуть ему утраченные купол и колокольню без усиления фундамента.</p>
          <p className={styles.place}>{project.place} · Август {project.year}</p>
        </div>
        <img
          src={sitePath(`/assets/${project.image}.jpg`)}
          alt="Вход в храм иконы Божией Матери «Знамение» и крест над сохранившимся сводом"
          width={1862}
          height={1411}
          fetchPriority="high"
        />
      </header>

      <section className={styles.scan} aria-labelledby="scan-title">
        <div className={styles.summary}>
          <h2 id="scan-title">Лазерное сканирование</h2>
          <p>По облаку из 220 млн точек мы восстановили геометрию стен и оконных проёмов. Подготовили обмерный план храма, вычертили четыре фасада и три сечения.</p>
          <p>Размеры здания в осях — 19 × 12,8 м.</p>
        </div>
        <div className={styles.model}>
          <ProjectMotionVideo source={znamenieScan.image} poster={`${photos}/scan.jpg`} label={znamenieScan.caption} />
        </div>
      </section>

      <div className={styles.photos}>
        <figure>
          <img src={sitePath(`${photos}/facade.jpg`)} alt="Арочные окна и участки утраченной штукатурки на продольном фасаде" width={1270} height={951} loading="lazy" />
          <figcaption>Фасад в осях 5–1. Толщина несущих стен — от 1,1 до 1,3 м.</figcaption>
        </figure>
        <figure>
          <img src={sitePath(`${photos}/vault.jpg`)} alt="Вид изнутри на сводчатый проход и арку над дверным проёмом" width={1742} height={1319} loading="lazy" />
          <figcaption>Цилиндрический свод толщиной 680 мм сложен из полнотелого кирпича.</figcaption>
        </figure>
      </div>

      <ZnamenkaCase portfolio />

      <div className={styles.conclusion}>
        <h2>Что мы предложили восстановить</h2>
        <p>По результатам обследования храм в целом признан ограниченно работоспособным. Мы рекомендовали капитально отремонтировать крышу, несущие стены и полы, восстановить участок свода над проёмом и вернуть храму утраченную паперть.</p>
        <small>Фотографии и материалы обследования из технического отчёта ООО «Экспертпроект», 2026 год.</small>
      </div>

      <NextProject next={next} />
    </main>
  );
}
