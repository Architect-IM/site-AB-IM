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

const lead =
  "Во второй очереди застройки на участке № 59 внутренний проезд огибает пруд, и посадка должна держать эту дугу. В основе две готовые секции: двухэтажные 117,83 м² и трёхэтажные 137,83 м², по десять домов. Прямоугольные блоки нужно собрать в ряды со смежными стенами, не ломая планировки.";

export function AgoPlanting({ place = "ago" }: { place?: "ago" | "case" }) {
  const [id, setId] = useState("rows");
  const [open, setOpen] = useState(false);
  const [street, setStreet] = useState(false);
  const current = schemes.find((scheme) => scheme.id === id) ?? schemes[0];
  const headingId = place === "case" ? "dobrograd-planting" : "ago-dobrograd";

  return (
    <section className={`ago-plant${place === "case" ? " ago-plant-case" : ""}`} aria-labelledby={headingId}>
      <header className="ago-plant-head">
        <div>
          <p className="ago-kicker">{place === "case" ? "Участок 59" : "Доброград / участок 59"}</p>
          <h2 id={headingId}>
            {place === "case" ? (
              "Посадка таунхаусов"
            ) : (
              <>
                Фрагмент нашей работы по АГО для проекта{" "}
                <a href={sitePath("/portfolio/dobrograd")}>Доброград</a>
              </>
            )}
          </h2>
        </div>
        <p className="ago-lead">{lead}</p>
        <div className="ago-types" aria-label="Исходные секции">
          <figure>
            <img src={sitePath("/assets/portfolio/dobrograd/planting-type-1.jpg")} alt="Тип 1: план первого этажа, 117,83 квадратных метра, два этажа, десять секций" />
          </figure>
          <figure>
            <img src={sitePath("/assets/portfolio/dobrograd/planting-type-2.jpg")} alt="Тип 2: план первого этажа, 137,83 квадратных метра, три этажа, десять секций" />
          </figure>
        </div>
      </header>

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

      {!open ? (
        <button type="button" className="ago-fold" aria-expanded={false} onClick={() => setOpen(true)}>
          Подробнее
        </button>
      ) : (
        <div className="ago-more">
          <p>
            Во второй очереди застройки на участке № 59 в Доброграде внутренний проезд плавно огибает пруд, и архитектура должна была деликатно поддержать эту природную геометрию. В основу проекта легли две готовые типовые планировки — двухэтажные секции площадью 117,83 м² и трехэтажные площадью 137,83 м², по десять домов каждого вида. Главная задача состояла в том, чтобы органично вписать прямоугольные в плане блоки вдоль дугообразного проезда и собрать их в единые ряды с общими смежными стенами без потери конструктивной логики.
          </p>
          <p>
            Поиск оптимального градостроительного решения шел через сравнение нескольких сценариев. Если бы секции выстроили в строгие прямые линии, на изгибе дороги расстояние от входных групп до проезда постоянно бы менялось, нарушая ритм улицы.
          </p>
          <figure>
            <img src={sitePath(schemes[0].image)} alt={schemes[0].alt} />
            <figcaption>Прямые ряды</figcaption>
          </figure>
          <p>
            Попытка развернуть дома веером вслед за поворотом решала проблему красной линии, но неизбежно дробила застройку: между прямоугольными объемами раскрывались бы неудобные клиновидные промежутки.
          </p>
          <figure>
            <img src={sitePath(schemes[1].image)} alt={schemes[1].alt} />
            <figcaption>Веерный разворот</figcaption>
          </figure>
          <p>
            В итоговом эскизе оптимальной оказалась ступенчатая посадка. Каждую следующую секцию деликатно сдвинули относительно соседней вдоль общей параллельной стены. Такое смещение позволило сохранить обе типовые планировки в неизменном виде, избавиться от клиньев и одновременно выстроить фасады и входы точно по дуге улицы. В результате двадцать таунхаусов собрались в три выразительные группы — по шесть секций вдоль внешнего радиуса проезда и восемь на внутреннем. Все парадные входы остались обращены к дороге, приватные дворики укрылись с тыльной стороны домов, а между внутренним рядом и водой сохранилась спокойная зеленая прогулочная полоса.
          </p>
          <figure>
            <img src={sitePath(schemes[2].image)} alt={schemes[2].alt} />
            <figcaption>Ступенчатая посадка</figcaption>
          </figure>
          <figure className="ago-shot">
            <button type="button" onClick={() => setStreet(true)} aria-label="Открыть вид с проезда">
              <img src={sitePath("/assets/portfolio/dobrograd/planting-street.jpg")} alt="" />
            </button>
            <figcaption>Вид с проезда</figcaption>
          </figure>
          {street ? (
            <div className="ago-light" role="dialog" aria-modal="true" aria-label="Вид с проезда" onClick={(event) => { if (event.target === event.currentTarget) setStreet(false); }}>
              <button type="button" className="ago-light-x" aria-label="Закрыть фотографию" onClick={() => setStreet(false)}>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" /></svg>
              </button>
              <img src={sitePath("/assets/portfolio/dobrograd/planting-street.jpg")} alt="Вид таунхаусов с проезда" />
            </div>
          ) : null}
          <button type="button" className="ago-fold" aria-expanded onClick={() => setOpen(false)}>
            Закрыть
          </button>
        </div>
      )}
    </section>
  );
}
