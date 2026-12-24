"use client";

import { useState } from "react";
import { sitePath } from "@/lib/site-path";

const schemes = [
  {
    id: "rows",
    group: "compare" as const,
    name: "Прямые ряды",
    note: "Секции стоят на одной линии внутри ряда. На изгибе расстояние от входов до проезда меняется.",
    image: "/assets/portfolio/dobrograd/planting-rows.jpg",
    alt: "Прямые ряды: три прямые группы секций между проездом и прудом",
  },
  {
    id: "fan",
    group: "compare" as const,
    name: "Веерный разворот",
    note: "Секции поворачиваются вслед за проездом. Между прямоугольными блоками возникают клинья.",
    image: "/assets/portfolio/dobrograd/planting-fan.jpg",
    alt: "Веерный разворот: секции повёрнуты по дуге, между ними клиновидные промежутки",
  },
  {
    id: "step",
    group: "result" as const,
    name: "Ступенчатая посадка",
    note: "Секции сдвинуты друг относительно друга. Параллельные стены сохраняются, входы следуют дуге.",
    image: "/assets/portfolio/dobrograd/planting-step.jpg",
    alt: "Ступенчатая посадка: шесть секций по внешнему радиусу и восемь по внутреннему",
  },
];

export function AgoPlanting() {
  const [id, setId] = useState("rows");
  const current = schemes.find((scheme) => scheme.id === id) ?? schemes[0];

  return (
    <section className="ago-plant" aria-labelledby="ago-dobrograd">
      <header className="ago-plant-head">
        <div>
          <p className="ago-kicker">Доброград / участок 59</p>
          <h2 id="ago-dobrograd">
            <a href={sitePath("/portfolio/dobrograd")}>Фрагмент нашей работы по АГО для проекта Доброград</a>
          </h2>
        </div>
        <p>
          Во второй очереди застройки на участке № 59 внутренний проезд огибает пруд, и посадка должна держать эту дугу. В основе две готовые секции: двухэтажные 117,83 м² и трёхэтажные 137,83 м², по десять домов. Прямоугольные блоки нужно собрать в ряды со смежными стенами, не ломая планировки.
        </p>
      </header>

      <div className="ago-sources">
        <p className="ago-label">Исходные секции</p>
        <div className="ago-types">
          <figure>
            <img src={sitePath("/assets/portfolio/dobrograd/planting-type-1.jpg")} alt="Тип 1: план первого этажа, 117,83 квадратных метра, два этажа, десять секций" />
          </figure>
          <figure>
            <img src={sitePath("/assets/portfolio/dobrograd/planting-type-2.jpg")} alt="Тип 2: план первого этажа, 137,83 квадратных метра, три этажа, десять секций" />
          </figure>
        </div>
      </div>

      <div className="ago-switch">
        <div className="ago-switch-copy">
          <div role="radiogroup" aria-label="Схемы посадки">
            <p className="ago-label">Схемы для сравнения</p>
            {schemes.filter((scheme) => scheme.group === "compare").map((scheme) => (
              <button key={scheme.id} type="button" role="radio" aria-checked={scheme.id === id} onClick={() => setId(scheme.id)}>
                <i aria-hidden="true" />
                <span>{scheme.name}<small>{scheme.note}</small></span>
              </button>
            ))}
            <p className="ago-label">Итоговое решение</p>
            {schemes.filter((scheme) => scheme.group === "result").map((scheme) => (
              <button key={scheme.id} type="button" role="radio" aria-checked={scheme.id === id} onClick={() => setId(scheme.id)}>
                <i aria-hidden="true" />
                <span>{scheme.name}<small>{scheme.note}</small></span>
              </button>
            ))}
          </div>
          <p className="ago-count"><b>20</b><span>секций<small>в трёх группах</small></span></p>
        </div>
        <figure>
          <img src={sitePath(current.image)} alt={current.alt} />
          <figcaption>
            <span><i className="is-1" aria-hidden="true" />Тип 1</span>
            <span><i className="is-2" aria-hidden="true" />Тип 2</span>
          </figcaption>
        </figure>
      </div>

      <div className="ago-close">
        <p>
          Ступенчатый сдвиг оставил обе планировки как есть, убрал клинья и собрал двадцать домов в три группы: шесть по внешнему радиусу и восемь по внутреннему. Входы обращены к дороге, дворы укрыты с тыла, между внутренним рядом и водой осталась зелёная полоса.
        </p>
        <figure>
          <img src={sitePath("/assets/portfolio/dobrograd/planting-street.jpg")} alt="Вид таунхаусов с проезда" />
        </figure>
      </div>
    </section>
  );
}
