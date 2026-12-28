"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Maximize2, X } from "lucide-react";
import { sitePath } from "@/lib/site-path";
import styles from "./znamenka-case.module.css";

// Фрагменты отчёта 1-08-26 ОЗС. Приложения 4, 3 и 6 соответственно.
const drawings = [
  {
    id: "facade",
    title: "Карта дефектов",
    alt: "Карта дефектов фасада в осях 5–1. На кладке отмечены трещины, утраты и сколы кирпича.",
    caption: (
      <span className={styles.legend}>
        <span><i className={styles.red} />Утрата кладки</span>
        <span><i className={styles.violet} />Сколы кирпича</span>
        <span>
          <svg width="17" height="10" viewBox="0 0 17 10" aria-hidden="true">
            <path d="M0 7l5-4 4 3 5-4 3 1" stroke="currentColor" strokeWidth="1.3" fill="none" />
          </svg>
          Трещины до 20 мм
        </span>
        <span><i className={styles.yellow} />Выветривание швов, утрата штукатурки</span>
      </span>
    ),
  },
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

function Drawings() {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const current = drawings[index];

  function expand() {
    dialog.current?.showModal();
    const area = viewport.current;
    if (area) area.scrollTo((area.scrollWidth - area.clientWidth) / 2, 0);
  }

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
      <div className={styles.bar}>
        <div role="tablist" aria-label="Материалы обследования" onKeyDown={navigate}>
          {drawings.map(({ id, title }, i) => (
            <button type="button" role="tab" key={id} id={`zn-tab-${id}`} aria-controls={`zn-${id}`}
              aria-selected={i === index} tabIndex={i === index ? 0 : -1} onClick={() => setIndex(i)}>
              {title}
            </button>
          ))}
        </div>
        <button className={styles.icon} type="button" aria-label="Увеличить чертёж" aria-haspopup="dialog" onClick={expand}>
          <Maximize2 size={18} aria-hidden="true" />
        </button>
      </div>
      {drawings.map(({ id, src, alt, caption }, i) => (
        <figure key={id} role="tabpanel" id={`zn-${id}`} aria-labelledby={`zn-tab-${id}`} hidden={i !== index}>
          <button type="button" className={styles.sheet} aria-haspopup="dialog" onClick={expand}>
            <img src={src} alt={alt} loading="lazy" />
          </button>
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
      <dialog ref={dialog} className={styles.modal} aria-label={current.title}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <form method="dialog">
          <button className={styles.icon} aria-label="Закрыть чертёж"><X size={22} aria-hidden="true" /></button>
        </form>
        <div ref={viewport} className={styles.pan} role="region" aria-label="Чертёж крупным планом" tabIndex={0}>
          <button type="button" onClick={() => dialog.current?.close()}>
            <img src={current.src} alt={current.alt} loading="lazy" />
          </button>
        </div>
      </dialog>
    </div>
  );
}

export function ZnamenkaCase() {
  return (
    <article id="znamenka" className={styles.case} aria-labelledby="zn-title">
      <header className={styles.lead}>
        <p className={styles.place}>Село Знаменка <span>·</span> Забайкальский край</p>
        <h3 id="zn-title">Храм «Знамение»</h3>
        <p>Кирпичный храм построили в 1804 году. В августе 2026 года над одним из окон обнаружили трещину шириной 20 мм. Можно ли вернуть храму купол и колокольню без усиления фундамента?</p>
      </header>
      <Drawings />
      <div className={styles.study}>
        <p>Инженеры обследовали бутовый фундамент в трёх шурфах, испытали кирпич и раствор, проверили расчётом свод, стены и основание. Даже на самом нагруженном участке давление на грунт оказалось ниже его расчётного сопротивления.</p>
        <dl className={styles.values}>
          <div><dt>Среднее давление на грунт</dt><dd>261,6 <span>кПа</span></dd></div>
          <div><dt>Расчётное сопротивление грунта</dt><dd>601,9 <span>кПа</span></dd></div>
        </dl>
        <p>Фундамент сохранил несущую способность. Чтобы снизить риск осадки, инженеры рекомендовали облегчённые конструкции для купола с барабаном и колокольни. На трещины предложили установить маяки. Если трещины станут шире, фундамент потребуется усилить.</p>
      </div>
    </article>
  );
}
