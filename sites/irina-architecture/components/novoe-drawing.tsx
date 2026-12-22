"use client";

import { useState } from "react";
import { sitePath } from "@/lib/site-path";
import styles from "./novoe-drawing.module.css";

const frames = [
  { file: "drawing-section", alt: "Разрез по главной оси: лестница, этажи и фронтон" },
  { file: "drawing-eave", alt: "Узел карниза: стропило опирается на обрез стены" },
  { file: "drawing-slope", alt: "Скат кровли в разрезе" },
  { file: "drawing-roof", alt: "План кровли: четыре ската и выступы ризалитов" },
  { file: "drawing-facade", alt: "Фасады: тот же фронтон снаружи" },
];

export function NovoeDrawing() {
  const [index, setIndex] = useState(0);
  const frame = frames[index];
  const go = (step: number) => setIndex((index + step + frames.length) % frames.length);

  return (
    <section className={styles.block} aria-label="Разрез по главной оси">
      <div>
        <blockquote className={styles.quote}>
          Разрез взят по главной оси: через крыльцо, лестницу и фронтон. Треугольник на фасаде — не накладка. Это торец кровли, и в нём настоящее окно. Оба этажа здесь по 3,5 метра: мансарда не подменяет второй этаж, а стоит над ним. Стропила деревянные и опираются на обрез стены, поэтому карниз остаётся таким, каким он нарисован снаружи, и не толстеет ради конструкции.
        </blockquote>
        <p className={styles.sign}>Андрей Стрельцов<span>главный конструктор</span></p>
      </div>
      <figure className={styles.frame}>
        <img src={sitePath(`/assets/portfolio/novoe/${frame.file}.jpg`)} alt={frame.alt} />
        <figcaption>
          <span>{frame.alt}</span>
          <span className={styles.nav}>
            <button type="button" onClick={() => go(-1)} aria-label="Предыдущий чертёж">←</button>
            <span>{String(index + 1).padStart(2, "0")} / {String(frames.length).padStart(2, "0")}</span>
            <button type="button" onClick={() => go(1)} aria-label="Следующий чертёж">→</button>
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
