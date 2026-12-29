"use client";

import { useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import styles from "./figure-tabs.module.css";

type FigureTab = {
  id: string;
  title: string;
  src: string;
  alt: string;
  caption: ReactNode;
  width?: number;
  height?: number;
  imageStyle?: CSSProperties;
};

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
      {tabs.map(({ id, src, alt, caption, width, height, imageStyle }, i) => {
        const image = <img src={src} alt={alt} width={width} height={height} style={imageStyle} loading="lazy" />;
        return (
          <div key={id} role="tabpanel" id={`${idPrefix}-${id}`} aria-labelledby={`${idPrefix}-tab-${id}`}
            tabIndex={0} hidden={i !== index}>
            <figure className={styles.figure}>
              {frameClassName ? <div className={frameClassName}>{image}</div> : image}
              <figcaption>{caption}</figcaption>
            </figure>
          </div>
        );
      })}
    </div>
  );
}
