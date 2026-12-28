"use client";

import { useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { sitePath } from "@/lib/site-path";
import styles from "./aleksandrov-case.module.css";

const scheme = {
  id: "scheme",
  title: "Цех в Александрове",
  alt: "Кран на кирпичной колонне, опоры под перекрытием и два станка за границей подвала.",
  caption: "Перепланировка цеха в Александрове. Условная схема участка в осях 3–7.",
};

// 01/23-АС.1, лист 27. 01/23-АС.2, листы 3, 6, 9 и 20.
const drawings = [
  {
    id: "plan",
    title: "План цеха",
    alt: "Над подвалом в осях 2–6 показана зона работы крана. Оба станка с ЧПУ стоят за осью 6.",
    caption: (
      <span className={styles.legend}>
        <span><i className={styles.basement} />Перекрытие над подвалом</span>
        <span><i className={styles.crane} />Зона работы крана</span>
        <span><i className={styles.machines} />Станки с ЧПУ</span>
      </span>
    ),
  },
  {
    id: "floor",
    title: "Перекрытие",
    alt: "Продольный и поперечный разрезы усиления перекрытия подвала на стальных опорах.",
    caption: "Продольный и поперечный разрезы подвала. Зелёным выделены стальные балки и стойки. Под каждой стойкой предусмотрен отдельный фундамент.",
  },
  {
    id: "column",
    title: "Колонна",
    alt: "Вид и поперечное сечение обоймы кирпичной колонны в осях 4/Б под консольный кран.",
    caption: "Колонна на пересечении осей 4 и Б. Четыре стальных уголка по углам кирпичной кладки соединены поперечными планками.",
  },
];

type Drawing = (typeof drawings)[number];

function source(drawing: Drawing) {
  return sitePath(`/assets/bureau/aleksandrov/${drawing.id}.webp`);
}

function Picture({ drawing }: { drawing: Drawing }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const label = `aleksandrov-view-${drawing.id}`;

  function zoom(event?: MouseEvent<HTMLButtonElement>) {
    const bounds = event?.currentTarget.getBoundingClientRect();
    const x = event?.detail && bounds ? (event.clientX - bounds.left) / bounds.width : .5;
    const y = event?.detail && bounds ? (event.clientY - bounds.top) / bounds.height : .5;
    setZoomed(!zoomed);
    requestAnimationFrame(() => {
      const area = viewport.current;
      if (!area) return;
      area.scrollLeft = zoomed ? 0 : area.scrollWidth * x - area.clientWidth / 2;
      area.scrollTop = zoomed ? 0 : area.scrollHeight * y - area.clientHeight / 2;
    });
  }

  return (
    <>
      <button
        type="button"
        className={styles.picture}
        aria-label={`Увеличить. ${drawing.title}`}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <img src={source(drawing)} alt={drawing.alt} loading="lazy" />
      </button>
      <figcaption>{drawing.caption}</figcaption>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby={label} onClose={() => setZoomed(false)}>
        <div className={styles.toolbar}>
          <h3 id={label}>{drawing.title}</h3>
          <button type="button" onClick={() => zoom()}>{zoomed ? "Уместить" : "Увеличить"}</button>
          <button type="button" aria-label="Закрыть" onClick={() => dialog.current?.close()}>×</button>
        </div>
        <div className={styles.viewport} ref={viewport}>
          <button
            type="button"
            className={styles.detail}
            aria-label={zoomed ? "Уместить чертёж" : "Увеличить фрагмент"}
            aria-pressed={zoomed}
            onClick={zoom}
          >
            <img src={source(drawing)} alt={drawing.alt} loading="lazy" />
          </button>
        </div>
        <div className={styles.caption}>{drawing.caption}</div>
      </dialog>
    </>
  );
}

function Drawings() {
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
    event.currentTarget.querySelectorAll("button")[next]?.focus();
  }

  return (
    <div className={styles.drawings}>
      <div role="tablist" aria-label="Рабочие чертежи цеха" onKeyDown={navigate}>
        {drawings.map(({ id, title }, i) => (
          <button
            type="button" role="tab" key={id} id={`aleksandrov-tab-${id}`}
            aria-controls={`aleksandrov-${id}`} aria-selected={i === index}
            tabIndex={i === index ? 0 : -1} onClick={() => setIndex(i)}
          >
            {title}
          </button>
        ))}
      </div>
      {drawings.map((drawing, i) => (
        <figure
          key={drawing.id} role="tabpanel" id={`aleksandrov-${drawing.id}`}
          aria-labelledby={`aleksandrov-tab-${drawing.id}`} hidden={i !== index}
        >
          <Picture drawing={drawing} />
        </figure>
      ))}
    </div>
  );
}

export function AleksandrovCase({ title, text }: { title: string; text: string }) {
  return (
    <section id="aleksandrov" className={styles.block} aria-labelledby="aleksandrov-heading">
      <div className={styles.intro}>
        <div>
          <h2 id="aleksandrov-heading">{title}</h2>
          <p>{text}</p>
        </div>
        <figure className={styles.model}><Picture drawing={scheme} /></figure>
      </div>
      <article className={styles.case} aria-labelledby="aleksandrov-title">
        <header className={styles.lead}>
          <p className={styles.kicker}>Владимирская область · 2023</p>
          <h3 id="aleksandrov-title">Цех в Александрове</h3>
          <p>По результатам обследования кирпичные колонны цеха признали работоспособными. Зачем же мы заложили в проект усиление одной из них?</p>
        </header>
        <Drawings />
        <div className={styles.study}>
          <p>В заключении со ссылкой на ГОСТ 31937-2011 есть важная оговорка — «в конкретных условиях эксплуатации». А заказчик хотел закрепить на колонне консольный кран. Это уже другая нагрузка. По сборочному чертежу крана мы спроектировали для колонны стальную обойму.</p>
          <dl className={styles.values}>
            <div><dt>Грузоподъёмность крана</dt><dd>1 <span>т</span></dd></div>
            <div><dt>Масса фрезерного центра</dt><dd>5,8 <span>т</span></dd></div>
          </dl>
          <p>А где поставить станки? Сверили расстановку заказчика с обмерами. Подвал заканчивается по оси 6, и оба станка с ЧПУ по проекту стоят сразу за ней. Само перекрытие над подвалом признали аварийным. Вместо временных подпорок мы запроектировали под ним стальные балки на 16 стойках.</p>
        </div>
      </article>
    </section>
  );
}
