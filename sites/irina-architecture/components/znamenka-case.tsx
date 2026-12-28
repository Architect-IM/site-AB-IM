"use client";

import { useState, type KeyboardEvent } from "react";
import { sitePath } from "@/lib/site-path";
import styles from "./znamenka-case.module.css";

const cracks = (
  <span>
    <svg width="17" height="10" viewBox="0 0 17 10" aria-hidden="true">
      <path d="M0 7l5-4 4 3 5-4 3 1" stroke="currentColor" strokeWidth="1.3" fill="none" />
    </svg>
    Трещины до 20 мм
  </span>
);

// В услуге показаны виды дефектов, в портфолио — глубина утрат кладки.
const surveyMap = {
  src: sitePath("/assets/bureau/znamenka/facade-defects.png"),
  alt: "Карта дефектов фасада в осях 5–1. На кладке отмечены трещины, утраты и сколы кирпича.",
  caption: (
    <span className={styles.legend}>
      <span><i className={styles.red} />Утрата кладки</span>
      <span><i className={styles.violet} />Сколы кирпича</span>
      {cracks}
      <span><i className={styles.yellow} />Выветривание швов, утрата штукатурки</span>
    </span>
  ),
};

const portfolioMap = {
  src: sitePath("/assets/bureau/znamenka/facade.png"),
  alt: "Карта дефектов фасада в осях 5–1. Наибольшие утраты кирпичной кладки отмечены в нижней части стены.",
  caption: (
    <span className={styles.legend}>
      <span><i className={styles.green} />Утраты кладки до 100 мм</span>
      <span><i className={styles.blue} />Утраты кладки до 200 мм</span>
      {cracks}
    </span>
  ),
};

// Фрагменты отчёта 1-08-26 ОЗС, приложения 3 и 6.
const sharedDrawings = [
  {
    id: "section",
    title: "Разрез",
    alt: "Разрез 1–1. Кирпичный свод, несущие стены и ленточный бутовый фундамент храма.",
    caption: "Разрез 1–1. Толщина кирпичного свода — 680 мм. Подошва бутового фундамента находится на 2,3 м ниже нулевой отметки.",
  },
  {
    id: "vault",
    title: "Расчёт свода",
    alt: "Распределение изгибающих моментов в кирпичном своде и его опорах по расчётной модели из отчёта.",
    caption: "В расчёте свода учли собственный вес кладки, вес барабана и снеговую нагрузку. Цветом показано распределение изгибающих моментов.",
  },
].map((drawing) => ({ ...drawing, src: sitePath(`/assets/bureau/znamenka/${drawing.id}.png`) }));

function Drawings({ portfolio }: { portfolio: boolean }) {
  const drawings = [
    { id: "facade", title: "Карта дефектов", ...(portfolio ? portfolioMap : surveyMap) },
    ...sharedDrawings,
  ];
  const [index, setIndex] = useState(0);

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    const count = drawings.length;
    let next: number;
    switch (event.key) {
      case "ArrowLeft": next = (index + count - 1) % count; break;
      case "ArrowRight": next = (index + 1) % count; break;
      case "Home": next = 0; break;
      case "End": next = count - 1; break;
      default: return;
    }
    event.preventDefault();
    setIndex(next);
    event.currentTarget.querySelectorAll("button")[next].focus();
  }

  return (
    <div className={styles.drawings}>
      <div role="tablist" aria-label="Материалы обследования" onKeyDown={navigate}>
        {drawings.map(({ id, title }, i) => (
          <button type="button" role="tab" key={id} id={`zn-tab-${id}`} aria-controls={`zn-${id}`}
            aria-selected={i === index} tabIndex={i === index ? 0 : -1} onClick={() => setIndex(i)}>
            {title}
          </button>
        ))}
      </div>
      {drawings.map(({ id, src, alt, caption }, i) => (
        <figure key={id} role="tabpanel" id={`zn-${id}`} aria-labelledby={`zn-tab-${id}`} hidden={i !== index}>
          <img className={styles.sheet} src={src} alt={alt} loading="lazy" />
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function ZnamenkaCase({ portfolio = false }: { portfolio?: boolean }) {
  return (
    <article id="znamenka" className={styles.case} aria-labelledby="zn-title">
      <header className={styles.lead}>
        {portfolio ? (
          <>
            <h2 id="zn-title">Обследование и расчёт</h2>
            <p>От оконных проёмов по кладке идут вертикальные трещины. Самая широкая раскрылась на 20 мм. Прежде чем вернуть храму купол и колокольню, нам нужно было проверить и бутовый фундамент, и грунт под ним.</p>
          </>
        ) : (
          <>
            <p className={styles.kicker}>Забайкальский храм</p>
            <h3 id="zn-title">Храм «Знамение»</h3>
            <p>Кирпичный храм построили в 1804 году. В августе 2026 года над одним из окон обнаружили трещину шириной 20 мм. Нашему бюро предстояло выяснить, можно ли вернуть храму купол и колокольню без усиления фундамента.</p>
          </>
        )}
      </header>
      <Drawings portfolio={portfolio} />
      <div className={styles.study}>
        <p>Мы изучили обмеры фундамента в трёх шурфах и результаты испытаний кирпича и раствора. Под самым нагруженным простенком сравнили давление на грунт с его расчётным сопротивлением.</p>
        <dl className={styles.values}>
          <div><dt>Среднее давление на грунт</dt><dd>261,6 <span>кПа</span></dd></div>
          <div><dt>Расчётное сопротивление грунта</dt><dd>601,9 <span>кПа</span></dd></div>
        </dl>
        <p>Грунт выдерживает расчётную нагрузку. Сам бутовый фундамент по результатам обследования признан ограниченно работоспособным. Поэтому перед восстановлением купола и колокольни мы предусмотрели усиление фундамента железобетонной обоймой и заполнение пустот в кладке раствором.</p>
      </div>
    </article>
  );
}
