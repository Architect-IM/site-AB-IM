import { NextProject } from "@/components/next-project";
import { ProjectMotionVideo } from "@/components/project-motion-video";
import type { projects } from "@/lib/projects";
import { sitePath } from "@/lib/site-path";
import styles from "./pozdnyakovo-project.module.css";

type Project = (typeof projects)[number];

const image = (name: string) => sitePath(`/assets/portfolio/pozdnyakovo/${name}.jpg`);
const video = "https://www.youtube.com/watch?v=X7I8UtJviHY";

export function PozdnyakovoProject({ project, next }: { project: Project; next: Project }) {
  return (
    <main id="content" className={`inner-page pp ${styles.project}`}>
      <section className={`pp-hero ${styles.hero}`}>
        <ProjectMotionVideo
          source="/assets/portfolio/pozdnyakovo/hero-approach.mp4"
          poster="/assets/portfolio/pozdnyakovo/hero-approach-poster.jpg"
          label="Плавный пролёт по фасаду дома в Поздняково"
          controls={false}
        />
        <div className="pp-hero-copy">
          <p className="section-label">Частный дом · Новая Рига</p>
          <h1>Классический дом с ризалитами</h1>
          <p className="pp-hero-quote">Классический кирпичный дом с ризалитами</p>
        </div>
      </section>

      <section className={`pp-open ${styles.intro}`}>
        <p className="pp-kicker">Поздняково · Московская область</p>
        <h2>Симметрия с четырёх сторон</h2>
        <div className="pp-open-grid">
          <p>В основе дома для постоянного проживания — прямоугольный объём 16 × 18 метров. На центральной оси каждого фасада выступает ризалит, увенчанный треугольным фронтоном. Этот приём связывает четыре фасада в единую композицию.</p>
          <p>Над двумя полноценными этажами устроена мансарда под вальмовой кровлей. Широкие каменные ступени подчёркивают оба входа в дом, парадный и со стороны сада.</p>
          <p>Парадная лестница и квадратный холл образуют центр каждого этажа. Комнаты расположены вокруг холла. Так в доме меньше коридоров и больше места для жилых помещений.</p>
          <p>Высота потолков на первом и втором этажах — 3,5 метра. Планировка связывает парадный вход, жилые комнаты и выход на террасу.</p>
        </div>
      </section>

      <section className={`pp-path ${styles.facades}`}>
        <figure>
          <img src={image("facade-porch-photo-v4")} alt="Кирпичный фасад дома в Поздняково с парадным крыльцом и светлым декором" loading="lazy" />
        </figure>
        <div>
          <p className="pp-kicker">Фасады</p>
          <h2>Красный кирпич и светлый декор</h2>
          <p>Глубокий красный оттенок задаёт кирпич ручной формовки. Светлый декор выделяет цоколь, карнизы и наличники, а графитовая фальцевая кровля завершает силуэт.</p>
          <p>Под кирпичной облицовкой — железобетонный каркас с монолитными перекрытиями и стены из керамических блоков.</p>
        </div>
      </section>

      <div className={`pp-pair ${styles.details}`}>
        <figure>
          <img src={image("risalit")} alt="Кирпичный ризалит с треугольным фронтоном и круглым медальоном" loading="lazy" />
        </figure>
        <figure>
          <img src={image("entrance-terrace-detail-v3")} alt="Вход и окна в светлом обрамлении на кирпичном фасаде, каменные ступени и ветви берёзы" loading="lazy" />
        </figure>
      </div>

      <section className={`pp-path ${styles.video}`}>
        <figure className={styles.videoFrame}>
          <ProjectMotionVideo
            source="/assets/portfolio/pozdnyakovo/walkthrough-silent-from-5s.mp4"
            poster="/assets/portfolio/pozdnyakovo/walkthrough-silent-poster.jpg"
            label="Видеообзор дома в Поздняково без звука"
          />
        </figure>
        <div>
          <p className="pp-kicker">Рассказ архитектора</p>
          <h2>Дом в деталях</h2>
          <p>В видеообзоре Ирина Михейкина показывает фасады, кирпичную кладку, гостиную и террасу, а затем разбирает планировку дома.</p>
          <a className={`hero-action ${styles.videoLink}`} href={video} target="_blank" rel="noreferrer">
            <span className="hero-action-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" focusable="false">
                <path d="M4 12h16m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>Смотреть видеообзор <span className={styles.videoDuration}>9:41</span></span>
          </a>
        </div>
      </section>

      <section className="pp-two">
        <div>
          <p className="pp-kicker">Архитектор</p>
          <p>Архитектурное решение частного дома.</p>
        </div>
        <div>
          <p className="pp-kicker">Сейчас</p>
          <p>Дом построен.</p>
        </div>
      </section>

      <section className={`pp-products ${styles.products}`}>
        <p className="pp-kicker">Из чего собрана эта работа</p>
        <div>
          <a href={sitePath("/napravleniya/houses/estate-concept")}>
            <span>Архитектор</span>
            <strong>Идеологическое и концептуальное проектирование частных владений</strong>
          </a>
          <a href={sitePath("/bureau/uslugi/stage-r")}>
            <span>Бюро</span>
            <strong>Рабочая документация — стадия Р</strong>
          </a>
        </div>
      </section>

      <NextProject next={next} />
    </main>
  );
}
