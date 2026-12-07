"use client";

import { useEffect } from "react";

export function MarketingNavOffset() {
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>(".marketing-nav");
    if (!nav) return;
    const links = [...nav.querySelectorAll<HTMLAnchorElement>("a[href^='#']")];
    const chapters = links
      .map((link) => document.getElementById(link.getAttribute("href")!.slice(1)))
      .filter((node): node is HTMLElement => Boolean(node));
    const apply = () => {
      const header = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 77;
      const sticky = getComputedStyle(nav).position === "sticky";
      const offset = Math.round(header + (sticky ? nav.offsetHeight : 0));
      document.documentElement.style.setProperty("--marketing-scroll", `${offset}px`);
    };
    const mark = () => {
      const line = nav.getBoundingClientRect().bottom + 12;
      let current = chapters[0]?.id;
      for (const chapter of chapters) {
        if (chapter.getBoundingClientRect().top <= line) current = chapter.id;
      }
      links.forEach((link) => {
        if (link.getAttribute("href") === `#${current}`) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };
    apply();
    mark();
    if (window.location.hash) document.querySelector(window.location.hash)?.scrollIntoView();
    const observer = new ResizeObserver(apply);
    observer.observe(nav);
    window.addEventListener("resize", apply);
    window.addEventListener("scroll", mark, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", apply);
      window.removeEventListener("scroll", mark);
    };
  }, []);
  return null;
}
