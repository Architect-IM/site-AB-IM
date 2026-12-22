"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { sitePath } from "@/lib/site-path";
import { PlesDrawing } from "./ples-drawing";
import styles from "./ples-plan.module.css";

// Контуры и маршруты заданы в плоскости этажа, выноски — на листе аксонометрии.
const projection = "matrix(1 -.397 .615 .648 130 184)";
const rooms = [
  {
    name: "Переговорная",
    text: "С крыльца со стороны усадьбы можно пройти на встречу в обход гостевых комнат.",
    color: "#996017",
    area: "M0 0H36V-45H42V-93H124V-45H132V0H179V185H0Z",
    route: "M84 -111V17H135V83",
    marker: [480, 65], leader: "M480 65H400L315 156",
  },
  {
    name: "Четыре спальни",
    text: "Из холла гости попадают в тихое крыло. У каждой спальни свой санузел.",
    color: "#3f7357",
    area: "M-92 185H256V495H111V620V748H-74V727H-118L-192 767V685L-118 642H-74V620H39V495H-92Z",
    route: "M-211 782L-118 683H79V220M-1 220H164M-1 459H164",
    marker: [125, 622], leader: "M125 622H190L332 470",
  },
  {
    name: "Гостиная и столовая",
    text: "К камину и общему столу ведут два пути — из холла и со двора через террасу.",
    color: "#ae4a2f",
    area: "M111 620H440V776H385V858H311L285 949H203L229 858H162V776H111Z",
    route: "M237 967L270 858V755H312V699",
    marker: [1240, 661], leader: "M1240 661H1155L961 485",
  },
  {
    name: "Служебное крыло",
    text: "У персонала свой вход. Из кухни блюда подают прямо в столовую, минуя гостиную.",
    color: "#416781",
    area: "M440 493H485V445H492V397H574V445H582V493H699V590H755V597H803V679H755V687H699V748H440Z",
    route: "M824 646H551V686H428",
    marker: [1236, 111], leader: "M1236 111H1166L1006 312",
  },
] as const;

export function PlesPlan() {
  const [active, setActive] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const selected = active === null ? null : rooms[active];
  const toggle = (index: number) => setActive(active === index ? null : index);

  return (
    <section id="plan" className={styles.plan} aria-labelledby="plan-title">
      <div className={styles.heading}>
        <p className="pp-kicker">Планировка дома</p>
        <h2 id="plan-title">У каждого свой вход</h2>
        <PlesDrawing />
      </div>

      <div className={styles.spread}>
        <div className={styles.figure}>
          <div className={styles.drawing}>
            <img
              src={sitePath("/assets/portfolio/ples/layout.svg")}
              width="1400" height="840"
              alt="План дома в Плёсе. Слева переговорная и спальни, в центре холл и гостиная с террасой, справа служебные помещения."
            />
            <svg viewBox="0 0 1400 840" aria-hidden="true">
              {selected && (
                <g key={active} transform={projection} color={selected.color} pointerEvents="none">
                  <path d={`M-1400 -1400H2000V2000H-1400Z ${selected.area}`} fillRule="evenodd" className={styles.veil} />
                  <path d={selected.route} className={styles.halo} />
                  <path d={selected.route} className={styles.route} />
                </g>
              )}
              {rooms.map((room, i) => (
                <g
                  key={room.name}
                  color={room.color}
                  className={styles.zone}
                  data-dim={selected !== null && active !== i}
                  data-hot={hover === i || active === i}
                  onClick={() => toggle(i)}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                >
                  <path transform={projection} d={room.area} fill="transparent" />
                  <path d={room.leader} className={styles.leader} />
                  <circle cx={room.marker[0]} cy={room.marker[1]} r="60" fill="transparent" />
                </g>
              ))}
            </svg>
            {rooms.map((room, i) => (
              <span
                key={room.name}
                className={styles.pin}
                data-hot={hover === i || active === i}
                data-dim={selected !== null && active !== i}
                style={{ backgroundColor: room.color, left: `${room.marker[0] / 14}%`, top: `${room.marker[1] / 8.4}%` }}
                aria-hidden="true"
              >0{i + 1}</span>
            ))}
          </div>
          <div className={styles.caption}>
            {selected ? (
              <button type="button" onClick={() => setActive(null)}>
                <RotateCcw size={16} strokeWidth={1.5} aria-hidden="true" />Весь дом
              </button>
            ) : (
              <span>Выберите зону, чтобы увидеть путь от входа</span>
            )}
          </div>
        </div>
        <div className={styles.key} role="group" aria-label="Пути от входов в дом">
          {rooms.map((room, i) => (
            <button
              key={room.name}
              type="button"
              aria-pressed={i === active}
              data-hot={hover === i || active === i}
              style={{ color: room.color }}
              onClick={() => toggle(i)}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              <span className={styles.index} aria-hidden="true"><span>0{i + 1}</span></span>
              <span className={styles.name}>{room.name}</span>
              <span className={styles.text}>{room.text}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
