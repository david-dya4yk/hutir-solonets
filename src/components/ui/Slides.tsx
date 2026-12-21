"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { prefersReducedMotion } from "@/lib/ready";
import { useI18n } from "@/locales/client";

import type { SlideImage } from "@/content/site";
import type { PointerEvent, ReactNode } from "react";

import styles from "./Slides.module.css";

const INTERVAL = 6000;

const SWIPE_PX = 40;

/** Short sets are repeated, so a slide leaving the view is never the one coming in. */
const MIN_CELLS = 5;

type SlidesProps = {
  readonly labels: readonly string[];
  readonly captionClass: string;
  readonly shade?: boolean;
  readonly segments?: "edge" | "inset";
  /** Previous/next buttons with a counter, for sets too long for segments. */
  readonly arrows?: boolean;
  readonly images?: readonly (SlideImage | undefined)[];
  readonly sizes?: string;
  readonly offset?: number;
};

export function Slides({
  labels,
  captionClass,
  shade = false,
  segments,
  arrows = false,
  images = [],
  sizes = "(max-width: 900px) 100vw, 60vw",
  offset = 0,
}: SlidesProps): ReactNode {
  // Grows without wrapping: the track only ever moves on, and slides are re-placed ahead of it.
  const [pos, setPos] = useState(0);
  const t = useI18n();
  const n = labels.length;
  const index = n === 0 ? 0 : ((pos % n) + n) % n;
  const cells = n < 2 ? n : n * Math.ceil(MIN_CELLS / n);

  const started = useRef(false);
  const swipe = useRef<{ x: number; y: number } | null>(null);

  const go = (delta: number): void => {
    setPos((p) => p + delta);
  };

  /** Takes the shorter way round to slide `j`. */
  const goTo = (j: number): void => {
    const ahead = (j - index + n) % n;
    go(ahead > n / 2 ? ahead - n : ahead);
  };

  /** Nearest place to the current position where cell `c` repeats. */
  const placeOf = (c: number): number => c + cells * Math.ceil((pos - c) / cells - 0.5);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>): void => {
    swipe.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>): void => {
    const start = swipe.current;
    swipe.current = null;
    if (start === null || n < 2) {
      return;
    }
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) >= SWIPE_PX && Math.abs(dx) > Math.abs(dy)) {
      started.current = true;
      go(dx < 0 ? 1 : -1);
    }
  };

  useEffect(() => {
    if (prefersReducedMotion() || n < 2) {
      return undefined;
    }
    const t = window.setTimeout(
      () => {
        started.current = true;
        setPos((p) => p + 1);
      },
      INTERVAL + (started.current ? 0 : offset),
    );
    return () => {
      window.clearTimeout(t);
    };
  }, [pos, n, offset]);

  return (
    <>
      <div
        className={n > 1 ? styles.trackSwipe : styles.track}
        style={{ transform: `translateX(-${String(pos * 100)}%)` }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          swipe.current = null;
        }}
      >
        {Array.from({ length: cells }, (_, c) => {
          const j = c % n;
          const label = labels[j];
          const image = images[j];
          return (
            <div
              key={c}
              className={styles.slide}
              style={{ transform: `translateX(${String(placeOf(c) * 100)}%)` }}
              aria-hidden={j !== index}
            >
              {image === undefined ? null : (
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  draggable={false}
                  sizes={sizes}
                  className={styles.image}
                  style={{ objectPosition: image.position ?? "center" }}
                />
              )}
              {shade && <div className={styles.shade} />}
              {image === undefined && <span className={captionClass}>{label}</span>}
            </div>
          );
        })}
      </div>
      {segments !== undefined && n > 1 && (
        <div className={segments === "inset" ? styles.segsInset : styles.segs}>
          {labels.map((label, j) => (
            <button
              key={images[j]?.src ?? label}
              type="button"
              className={styles.seg}
              aria-label={t("slides.photo", { n: j + 1 })}
              aria-current={j === index}
              onClick={() => {
                goTo(j);
              }}
            >
              <span className={j === index ? styles.barOn : styles.bar} />
            </button>
          ))}
        </div>
      )}
      {arrows && n > 1 && (
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.arrow}
            aria-label={t("reviews.prev")}
            onClick={() => {
              go(-1);
            }}
          >
            ‹
          </button>
          <span className={styles.count}>
            {index + 1} / {n}
          </span>
          <button
            type="button"
            className={styles.arrow}
            aria-label={t("reviews.next")}
            onClick={() => {
              go(1);
            }}
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
