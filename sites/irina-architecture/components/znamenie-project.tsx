import { NextProject } from "@/components/next-project";
import { FigureTabs } from "@/components/figure-tabs";
import { ProjectMotionVideo } from "@/components/project-motion-video";
import { ZnamenkaCase } from "@/components/znamenka-case";
import { znamenieScan } from "@/lib/product-takes";
import type { projects } from "@/lib/projects";
import { sitePath } from "@/lib/site-path";
import styles from "./znamenie-project.module.css";

type Project = (typeof projects)[number];
const photos = "/assets/portfolio/znamenie";
const facadeImageHeight = 2160;
// Вершина шпиля или креста совпадает на всех исходниках. Масштабируем вокруг неё до общей кромки цоколя.
const towerTop = 142;
const facadeViews = [
  { id: "south", title: "Южный фасад", alt: "Южный фасад храма с колокольней слева", plinthTop: 1966 },
  { id: "north", title: "Северный фасад", alt: "Северный фасад храма с боковым входом и колокольней справа", plinthTop: 1959 },
  { id: "west", title: "Западный фасад", alt: "Западный фасад храма с главным входом под колокольней", plinthTop: 1959 },
  { id: "east", title: "Восточный фасад", alt: "Восточный фасад храма с алтарными выступами и двумя главами по центру", plinthTop: 1983 },
];
const alignedPlinth = Math.max(...facadeViews.map(({ plinthTop }) => plinthTop));
const facades = facadeViews.map(({ plinthTop, ...facade }) => ({
  ...facade,
  src: sitePath(`${photos}/facade-${facade.id}.png`),
  caption: `${facade.title}, стадия П. Цвет кровли — небесно-синий, RAL 5015.`,
  width: 3840,
  height: facadeImageHeight,
  imageStyle: {
    transformOrigin: `50% ${towerTop / facadeImageHeight * 100}%`,
    transform: `scale(${(alignedPlinth - towerTop) / (plinthTop - towerTop)})`,
  },
}));
const groundsPlan = `${photos}/masterplan-close.webp?v=parking-connection`;
const groundsTabs = [
  {
    id: "plan",
    title: "Генплан",
    src: sitePath(groundsPlan),
    alt: "Церковь «Знамение» в окружении села. Вокруг здания проходит дорожка крестного хода, за северной оградой показана стоянка",
    caption: "Генплан с благоустройством и прилегающими дворами села Знаменка.",
    width: 3840,
    height: 3614,
  },
  {
    id: "circulation",
    title: "Движение потоков",
    media: (
      <ProjectMotionVideo
        source={`${photos}/masterplan-flows.mp4?v=parking-connection`}
        poster={groundsPlan}
        label="Анимация крестного хода, пожарного проезда и маршрутов посетителей, в том числе на колясках"
        width={2176}
        height={2048}
      />
    ),
    caption: "Крестный ход, пожарный проезд, пути посетителей и маршруты для посетителей на колясках.",
  },
];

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
          <p className={styles.lead}>От колокольни храма 1804 года сохранился первый ярус, от барабана под куполом — основание. Наше бюро разработало проект реконструкции, чтобы вернуть храму исторический силуэт.</p>
          <p className={styles.place}>{project.place} · Стадия П · Декабрь {project.year}</p>
        </div>
        <img
          src={sitePath(`/assets/${project.image}.jpg`)}
          alt="Вход в храм иконы Божией Матери «Знамение» и крест над сохранившимся сводом"
          width={1862}
          height={1411}
          fetchPriority="high"
        />
      </header>

      <section className={styles.spread} aria-labelledby="archive-title">
        <div className={styles.summary}>
          <h2 id="archive-title">Пропорции по фотографии</h2>
          <p>На старом снимке видны и глава храма, и колокольня со шпилем. Мы сопоставили их с частями здания, которые можно измерить сегодня.</p>
          <p>По соотношению размеров на снимке определили высоту восьмигранного барабана. Для колокольни учли перспективу фотографии и восстановили на чертеже пропорции двух утраченных ярусов.</p>
        </div>
        <figure className={styles.plate}>
          <img src={sitePath(`${photos}/archive.jpg`)} alt="Храм с двумя главами и людьми у ограды на старинной фотографии" width={960} height={583} loading="lazy" />
          <figcaption>Знаменская церковь в конце XIX — начале XX века. Снимок из материалов эскизного проекта.</figcaption>
        </figure>
      </section>

      <section className={styles.reversed} aria-labelledby="scan-title">
        <div className={styles.summary}>
          <h2 id="scan-title">Лазерное сканирование</h2>
          <p>По облаку из 220 млн точек мы восстановили геометрию стен и оконных проёмов. Подготовили обмерный план храма, вычертили четыре фасада и три сечения.</p>
          <p>Размеры храма в осях до реконструкции — 19 × 12,8 м.</p>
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

      <section className={styles.spread} id="reconstruction" aria-labelledby="design-title">
        <div className={styles.summary}>
          <h2 id="design-title">Проект реконструкции</h2>
          <p>В проекте мы предусмотрели ремонт сводов и восстановление кладки кирпичом исторического размера. Над сводом храма запроектировали восьмигранный барабан с главой, над первым ярусом колокольни — полуярус и открытый ярус звона.</p>
          <p>На эскизах мы сравнили два варианта кровли — зелёную и медную. В декабрьском проекте остановились на сочетании белых стен и небесно-синей фальцевой кровли.</p>
          <div className={styles.variants}>
            <figure>
              <img src={sitePath(`${photos}/sketch-green.jpg`)} alt="Эскиз храма с зелёными крышами и главами" width={1254} height={1254} loading="lazy" />
              <figcaption>Эскиз с зелёной кровлей</figcaption>
            </figure>
            <figure>
              <img src={sitePath(`${photos}/sketch-copper.jpg`)} alt="Вариант храма с медной кровлей с той же точки" width={1254} height={1254} loading="lazy" />
              <figcaption>Эскиз с медной кровлей</figcaption>
            </figure>
          </div>
        </div>
        <FigureTabs tabs={facades} idPrefix="zn-facades" label="Фасады храма"
          className={styles.facadeGallery} frameClassName={styles.facadeFrame} />
      </section>

      <section className={styles.spread} aria-labelledby="plan-title">
        <div className={styles.summary}>
          <h2 id="plan-title">Два придела в одном зале</h2>
          <p>В храме нет внутренних столбов. Из общего зала две широкие арки ведут к алтарям. Южный придел посвящён иконе Божией Матери «Знамение», северный — святителю Николаю.</p>
          <p>С запада мы вернули в план утраченный притвор. Через него и нижний ярус колокольни проходит главный вход в храм.</p>
          <dl className={styles.facts}>
            <div><dt>Общая площадь</dt><dd>197,4 м²</dd></div>
            <div><dt>Вместимость</dt><dd>120 человек</dd></div>
          </dl>
        </div>
        <figure className={styles.plate}>
          <div className={styles.floorPlan}>
            <img
              className={styles.floorPlanDrawing}
              src={sitePath(`${photos}/plan-first-floor-white.jpg`)}
              alt="План первого этажа. Слева западный притвор, справа два алтаря, сверху дополнительный вход с севера"
              width={3840}
              height={2491}
              loading="lazy"
            />
            <img
              className={styles.northMarker}
              src={sitePath(`${photos}/north-marker.png`)}
              alt="Север — вверху плана"
              width={156}
              height={215}
              loading="lazy"
            />
          </div>
          <figcaption>План первого этажа. С притвором размеры храма в осях составят 22 × 12,8 м.</figcaption>
        </figure>
      </section>

      <section className={styles.spread} id="grounds" aria-labelledby="grounds-title">
        <div className={styles.summary}>
          <h2 id="grounds-title">Вокруг храма</h2>
          <p>Путь от парадных ворот ведёт к главному входу через западный притвор. Вокруг храма проходит мощёная дорожка крестного хода шириной не менее 3 м. У северного входа и со стороны алтарей она расширяется до 6 м.</p>
          <p>За оградой предусмотрена стоянка на 13 мест. Два места для посетителей на колясках связаны с санблоком и маршрутом через калитку к северному входу. У входа можно вызвать сотрудника, который установит переносной пандус.</p>
          <small className={styles.groundsCredit}>Эскизы и проект реконструкции — архитектурное бюро Ирины Михейкиной, 2026 год. Фотографии обследования и расчёты — из технического отчёта ООО «Экспертпроект».</small>
        </div>
        <FigureTabs tabs={groundsTabs} idPrefix="zn-grounds" label="Территория храма"
          className={styles.groundsGallery} frameClassName={styles.groundsFrame} />
      </section>

      <NextProject next={next} />
    </main>
  );
}
