"use client";

import { useEffect, useState } from "react";
import { sitePath } from "@/lib/site-path";

const cases = [
  {
    year: "2018",
    enterprise: "Мытищинский машиностроительный завод",
    title: "Очистные сооружения гальванического цеха",
    facts: [
      { value: "4 мес.", label: "ушли на согласования" },
      { value: "1 заход", label: "госэкспертиза, сразу положительно" },
      { value: "2 км", label: "городская точка тепла, от которой ушли" },
    ],
    lead: "На входе были ГПЗУ и документы о собственности. По ним собрали дорожную карту: какие согласования нужны, чтобы выйти на разрешение на строительство. У заказчика провели совещание — показали проект и график работ. Техническое задание на стадии П и Р дополнили. Инженерные изыскания провели наши субподрядчики.",
    points: [
      "Собрали нагрузки по инженерным сетям и запросили технические условия на подключение.",
      "Согласовали точку подключения и приём сточных вод в ОАО «Водоканал» г. Мытищи.",
      "Теплоснабжение завели от собственной котельной соседнего предприятия. По техническим условиям АО «Мытищинская теплосеть» городская точка была в двух километрах от здания.",
      "Электроснабжение оставили на собственных мощностях.",
      "Территория целиком попадала в охранную зону парка «Лосиный остров» — документацию согласовали в Министерстве природных ресурсов и экологии.",
      "Отдельно согласовали документацию в Федеральном агентстве воздушного транспорта.",
      "Стадию П вели параллельно согласованиям и передали в ГАУ МО «Мособлгосэкспертиза». Согласования уже были на руках, положительное заключение получили с первого раза.",
      "Пока готовилась рабочая документация, разрешение на строительство получили через личный кабинет Госуслуг.",
      "Заказчику предложили подрядчиков на реализацию очистных сооружений.",
    ],
  },
  {
    year: "2026",
    enterprise: "ООО «ЭЛКАТ»",
    title: "Дымовая труба плавильного цеха",
    facts: [
      { value: "< 3 мес.", label: "проект, экспертиза и монтаж" },
      { value: "40 м", label: "существующая кирпичная труба" },
      { value: "II класс", label: "опасный производственный объект" },
    ],
    image: "/assets/client/elkat-chimney.jpg",
    imageAlt: "Монтаж металлической трубы в существующую кирпичную дымовую трубу высотой 40 метров",
    lead: "Коллеги пришли повторно: раньше для них мы уже делали проект технического перевооружения плавильного цеха. Нужно было быстро обследовать место установки трубы и завести её в существующую кирпичную дымовую трубу высотой 40 метров. После анализа исходных собрали дорожную карту со сроком на каждый этап.",
    points: [
      "В короткий срок разработали проект технического перевооружения дымовой трубы.",
      "Сами прошли с проектом экспертизу промышленной безопасности.",
      "Зарегистрировали изменения в реестре Ростехнадзора.",
      "Предложили подрядчика на устройство трубы.",
      "Кроме общестроительных работ привлекли альпинистов: работали на высоте 40 метров.",
      "По результатам подготовили исполнительную документацию и передали её заказчику.",
    ],
  },
];

export function ClientCases() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [photoOpen, setPhotoOpen] = useState(false);
  const item = cases[index];

  useEffect(() => {
    if (paused || photoOpen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % cases.length);
    }, 10000);
    return () => window.clearInterval(id);
  }, [paused, photoOpen, index]);

  useEffect(() => {
    if (!photoOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPhotoOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [photoOpen]);

  const go = (step: number) => {
    setPhotoOpen(false);
    setIndex((current) => (current + step + cases.length) % cases.length);
  };

  return (
    <section
      className="p-cases"
      aria-roledescription="карусель"
      aria-label="Объекты, где бюро было техническим заказчиком"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="p-cases-bar">
        <p className="p-cases-kicker">Где бюро было техническим заказчиком<span>{String(index + 1).padStart(2, "0")} / {String(cases.length).padStart(2, "0")}</span></p>
        <div className="p-cases-nav">
          <button type="button" aria-label="Предыдущий объект" onClick={() => go(-1)}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" /></svg>
          </button>
          <button type="button" aria-label="Следующий объект" onClick={() => go(1)}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" /></svg>
          </button>
        </div>
      </div>
      <article className="p-cases-stage" key={item.year}>
        <div className="p-cases-side">
          <p className="p-cases-year">{item.year}</p>
          <h2>{item.enterprise}</h2>
          <p className="p-cases-place">{item.title}</p>
          <ul className="p-cases-facts">
            {item.facts.map((fact) => (
              <li key={fact.value}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </li>
            ))}
          </ul>
          {"image" in item && item.image ? (
            <button type="button" className="p-cases-shot" onClick={() => setPhotoOpen(true)}>
              <img src={sitePath(item.image)} alt={item.imageAlt} />
            </button>
          ) : null}
        </div>
        <div className="p-cases-copy">
          <p>{item.lead}</p>
          <ul>
            {item.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
      </article>
      {photoOpen && "image" in item && item.image ? (
        <div className="p-cases-light" role="dialog" aria-modal="true" aria-label={item.imageAlt}>
          <button type="button" className="p-cases-light-x" aria-label="Закрыть фотографию" onClick={() => setPhotoOpen(false)}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" /></svg>
          </button>
          <img src={sitePath(item.image)} alt={item.imageAlt} />
        </div>
      ) : null}
    </section>
  );
}
