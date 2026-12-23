"use client";

import { useRef, useState } from "react";
import { Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import styles from "./mmz-project.module.css";

const alt = "План цеха. Вдоль стен зала расположены ёмкости и оборудование, справа — служебные помещения.";

export function MmzPlan({ src }: { src: string }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  const Icon = zoom ? ZoomOut : ZoomIn;

  return (
    <section className={styles.plan} id="plan" aria-label="План цеха">
      <button type="button" aria-haspopup="dialog" onClick={() => viewer.current?.showModal()}>
        <img width="1548" height="773" src={src} alt={alt} loading="lazy" />
        <span className={styles.caption}>
          <span>План цеха</span>
          <span>Полный чертёж <Maximize2 size={16} aria-hidden="true" /></span>
        </span>
      </button>
      <dialog ref={viewer} className={styles.viewer} aria-label="План цеха" onClose={() => setZoom(false)}>
        <div className={styles.toolbar}>
          <span>План цеха</span>
          <button type="button" onClick={() => setZoom(!zoom)}>
            <Icon size={18} aria-hidden="true" />{zoom ? "План целиком" : "Увеличить"}
          </button>
          <button type="button" aria-label="Закрыть чертёж" onClick={() => viewer.current?.close()}>
            <X aria-hidden="true" />
          </button>
        </div>
        <div className={styles.viewport} role="region" aria-label="Чертёж" tabIndex={zoom ? 0 : -1}>
          <img className={zoom ? styles.enlarged : undefined} src={src} width="1548" height="773" alt={alt} />
        </div>
      </dialog>
    </section>
  );
}
