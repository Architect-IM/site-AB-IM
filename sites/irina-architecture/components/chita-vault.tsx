"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { sitePath } from "@/lib/site-path";

// Рис. 50–55 расчёта каркаса. В каждой паре показаны направления R и S.
const frames = [
  { name: "moment", label: "Изгибающие моменты" },
  { name: "upper", label: "Верхнее армирование" },
  { name: "lower", label: "Нижнее армирование" },
].flatMap(({ name, label }) => ["R", "S"].map((axis) => ({
  src: sitePath(`/assets/bureau/stage-r/vault-${name}-${axis.toLowerCase()}.webp`),
  caption: `${label} · направление ${axis}`,
})));

export function ChitaVault() {
  const figure = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!playing || !figure.current) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry.isIntersecting) {
        timer = window.setInterval(() => setIndex((i) => (i + 1) % frames.length), 2200);
      }
    });
    observer.observe(figure.current);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, [playing]);

  function step(delta: number) {
    setPlaying(false);
    setIndex((i) => (i + delta + frames.length) % frames.length);
  }

  return (
    <figure ref={figure} className="chita-vault" aria-label="Расчётная модель центрального свода">
      <div className="p-take-calculation">
        {frames.map((frame, i) => (
          <img key={frame.src} src={frame.src} width={1200} height={900} hidden={i !== index}
            alt={`Центральный свод. ${frame.caption}`} />
        ))}
      </div>
      <figcaption>
        <div>
          <span>Центральный свод · Stark ES 2018</span>
          <div aria-live={playing ? "off" : "polite"}>{frames[index].caption}</div>
        </div>
        <div className="vault-controls" role="group" aria-label="Управление анимацией"
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }}>
          <small>{String(index + 1).padStart(2, "0")}/{String(frames.length).padStart(2, "0")}</small>
          <button type="button" aria-label="Предыдущий кадр" onClick={() => step(-1)}><ChevronLeft /></button>
          <button type="button" aria-label={playing ? "Пауза" : "Воспроизвести"} onClick={() => setPlaying(!playing)}>
            {playing ? <Pause /> : <Play />}
          </button>
          <button type="button" aria-label="Следующий кадр" onClick={() => step(1)}><ChevronRight /></button>
        </div>
      </figcaption>
      <dl className="chita-notes">
        <div><dt>8</dt><dd>железобетонных арок</dd></div>
        <div><dt>200 мм</dt><dd>толщина свода</dd></div>
      </dl>
    </figure>
  );
}
