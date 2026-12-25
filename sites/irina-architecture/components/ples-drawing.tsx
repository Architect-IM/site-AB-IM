"use client";

import { type ReactNode, useLayoutEffect, useRef, useState } from "react";
import { Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import styles from "./ples-drawing.module.css";

export function PlesDrawing({ src, children }: { src: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef({ x: 0, y: 0 });
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const ZoomIcon = zoom ? ZoomOut : ZoomIn;

  useLayoutEffect(() => {
    const pane = viewport.current;
    if (zoom && pane) {
      pane.scrollTo(
        pane.scrollWidth * zoom.x - pane.clientWidth / 2,
        pane.scrollHeight * zoom.y - pane.clientHeight / 2,
      );
    }
  }, [zoom]);

  return (
    <>
      <button type="button" className={styles.open} aria-haspopup="dialog" aria-label="Открыть полный чертёж с подписями" onClick={() => dialog.current?.showModal()}>
        {children}
        <span className={styles.caption}>
          <span>Аксонометрия плана</span>
          <span className={styles.expand}>Полный чертёж <Maximize2 size={16} strokeWidth={1.4} aria-hidden="true" /></span>
        </span>
      </button>
      <dialog
        ref={dialog}
        className={styles.viewer}
        aria-label="Чертёж приёмного дома в Плёсе"
        onClose={() => setZoom(null)}
      >
        <div className={styles.toolbar}>
          <span>План дома</span>
          <button type="button" onClick={() => setZoom(zoom ? null : { x: 0.5, y: 0.5 })}>
            <ZoomIcon size={19} strokeWidth={1.5} aria-hidden="true" />
            {zoom ? "План целиком" : "Увеличить"}
          </button>
          <button type="button" aria-label="Закрыть чертёж" onClick={() => dialog.current?.close()}>
            <X size={24} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <div
          ref={viewport}
          className={styles.viewport}
          tabIndex={zoom ? 0 : -1}
          role="region"
          aria-label="План с подписями помещений"
          onPointerDown={(event) => {
            if (!zoom || event.pointerType !== "mouse" || event.button !== 0) return;
            const pane = event.currentTarget;
            pane.setPointerCapture(event.pointerId);
            drag.current = { x: pane.scrollLeft + event.clientX, y: pane.scrollTop + event.clientY };
          }}
          onPointerMove={(event) => {
            const pane = event.currentTarget;
            if (event.pointerType === "mouse" && pane.hasPointerCapture(event.pointerId)) {
              pane.scrollTo(drag.current.x - event.clientX, drag.current.y - event.clientY);
            }
          }}
        >
          <img
            src={src}
            alt="Слева четыре спальни с санузлами и переговорная. Из холла можно пройти в гостиную и столовую с террасой. Справа кухня и помещения персонала."
            width={2000}
            height={1414}
            loading="lazy"
            draggable={false}
            className={zoom ? styles.enlarged : undefined}
            onClick={(event) => {
              if (zoom) return;
              const box = event.currentTarget.getBoundingClientRect();
              setZoom({ x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height });
            }}
          />
        </div>
      </dialog>
    </>
  );
}
