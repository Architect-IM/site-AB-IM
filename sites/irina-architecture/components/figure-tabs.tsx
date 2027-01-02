"use client";

import { useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import styles from "./figure-tabs.module.css";

type FigureTab = {
  id: string;
  title: string;
  caption: ReactNode;
} & ({
  src: string;
  alt: string;
  width?: number;
  height?: number;
  imageStyle?: CSSProperties;
} | {
  media: ReactNode;
});

export function FigureTabs({ tabs, idPrefix, label, className, frameClassName }: {
  tabs: readonly FigureTab[];
  idPrefix: string;
  label: string;
  className: string;
  frameClassName?: string;
}) {
  const [index, setIndex] = useState(0);

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    let next: number;
    switch (event.key) {
      case "ArrowLeft": next = (index + tabs.length - 1) % tabs.length; break;
      case "ArrowRight": next = (index + 1) % tabs.length; break;
      case "Home": next = 0; break;
      case "End": next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setIndex(next);
    event.currentTarget.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  }

  return (
    <div className={className}>
      <div className={styles.tabs} role="tablist" aria-label={label} onKeyDown={navigate}>
        {tabs.map(({ id, title }, i) => (
          <button type="button" role="tab" key={id} id={`${idPrefix}-tab-${id}`} aria-controls={`${idPrefix}-${id}`}
            aria-selected={i === index} tabIndex={i === index ? 0 : -1} onClick={() => setIndex(i)}>
            {title}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => {
        const { id, caption } = tab;
        const active = i === index;
        let figureMedia: ReactNode;
        if ("media" in tab) {
          figureMedia = active ? tab.media : null;
        } else {
          figureMedia = <img src={tab.src} alt={tab.alt} width={tab.width} height={tab.height} style={tab.imageStyle} loading="lazy" />;
        }
        return (
          <div key={id} role="tabpanel" id={`${idPrefix}-${id}`} aria-labelledby={`${idPrefix}-tab-${id}`}
            tabIndex={0} hidden={!active}>
            <figure className={styles.figure}>
              {frameClassName ? <div className={frameClassName}>{figureMedia}</div> : figureMedia}
              <figcaption>{caption}</figcaption>
            </figure>
          </div>
        );
      })}
    </div>
  );
}
