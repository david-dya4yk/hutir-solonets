"use client";

import { useEffect, useState } from "react";

import type { ReactNode } from "react";

import styles from "./Rules.module.css";

/** How far below the top of the window a section counts as the current one. */
const OFFSET = 160;

/** Table of contents that marks the section being read. */
export function RulesToc({
  title,
  items,
}: {
  readonly title: string;
  readonly items: readonly { readonly id: string; readonly title: string }[];
}): ReactNode {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    let frame = 0;
    const update = (): void => {
      frame = 0;
      let current = items[0]?.id ?? "";
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el !== null && el.getBoundingClientRect().top <= OFFSET) current = it.id;
      }
      setActive(current);
    };
    const onScroll = (): void => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav className={styles.toc} aria-label={title}>
      <span className={styles.tocTitle}>{title}</span>
      <ol>
        {items.map((it) => (
          <li key={it.id} className={it.id === active ? styles.tocActive : undefined}>
            <a href={`#${it.id}`} aria-current={it.id === active ? "location" : undefined}>
              {it.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
