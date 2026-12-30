import { BookButton } from "@/components/booking/BookButton";
import { SeoText } from "@/components/seo/SeoText";
import { LazyImage } from "@/components/ui/LazyImage";
import { Lines } from "@/components/ui/Lines";
import { Slides } from "@/components/ui/Slides";
import { getContent } from "@/content";
import { SEO_TEXT } from "@/content/seoText";
import { alternates } from "@/lib/seo";
import { getI18n, initLocale } from "@/locales/server";

import type { Metadata } from "next";
import type { ReactNode } from "react";

import styles from "./page.module.css";
import ui from "@/components/ui/ui.module.css";

export async function generateMetadata(props: PageProps<"/[locale]/spa">): Promise<Metadata> {
  const locale = await initLocale(props.params);
  const t = await getI18n();
  return {
    title: t("meta.spaTitle"),
    description: t("meta.spaDescription"),
    alternates: alternates(locale, "/spa"),
  };
}

export default async function SpaPage(props: PageProps<"/[locale]/spa">): Promise<ReactNode> {
  const locale = await initLocale(props.params);
  const t = await getI18n();
  const { spa } = getContent(locale);
  return (
    <>
      <section className={styles.hero}>
        <div className={ui.parallax} data-parallax="0.25">
          <div className={ui.parallaxDeep}>
            <LazyImage src="/assets/spa-hero.jpg" pos="center 55%" sizes="100vw" eager />
          </div>
        </div>
        <div className={styles.heroShade} />
        <span className={styles.eyebrow} data-reveal="">
          {t("spa.eyebrow")}
        </span>
        <Lines as="h1" className={styles.heroTitle} lines={[t("spa.title1"), t("spa.title2")]} />
        <p className={styles.heroLead} data-reveal="">
          {t("spa.lead")}
        </p>
      </section>
      <div className={styles.blocks}>
        {spa.map((s, i) => (
          <section
            key={s.title}
            className={
              s.images === undefined
                ? styles.blockText
                : `${styles.block} ${i % 2 === 1 ? styles.blockAlt : ""}`
            }
          >
            {/* Blocks without photos yet show only their text. */}
            {s.images !== undefined && (
              <div className={`${ui.frame} ${styles.media}`} data-reveal="">
                <Slides
                  segments="inset"
                  offset={(i * 6000) / spa.length}
                  labels={s.slides.map((l) => t("common.photo", { label: l }))}
                  images={s.images}
                  captionClass={styles.slideCaption}
                />
              </div>
            )}
            <div className={styles.text} data-reveal="">
              <h2 className={styles.blockTitle}>{s.title}</h2>
              <p className={ui.body}>{s.text}</p>
            </div>
          </section>
        ))}
      </div>
      <SeoText text={SEO_TEXT[locale].spa} />
      <section className={`${ui.section} ${styles.cta}`}>
        <Lines className={ui.displayMd} lines={[t("spa.cta1"), t("spa.cta2")]} />
        <BookButton className={ui.btnLg} magnet reveal />
      </section>
    </>
  );
}
