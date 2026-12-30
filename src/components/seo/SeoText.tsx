import { Faq } from "@/components/home/Faq";
import { faqSchema } from "@/lib/schema";

import { JsonLd } from "./JsonLd";

import type { SeoText as SeoTextData } from "@/content/seoText";
import type { ReactNode } from "react";

import styles from "./SeoText.module.css";
import ui from "@/components/ui/ui.module.css";

/** A descriptive block with questions and their FAQPage markup. `{price}` is filled in. */
export function SeoText({
  text,
  price,
}: {
  readonly text: SeoTextData;
  readonly price?: string;
}): ReactNode {
  const fill = (s: string): string => (price === undefined ? s : s.replaceAll("{price}", price));
  const faq = text.faq.map((it) => ({ q: it.q, a: fill(it.a) }));
  return (
    <section className={`${ui.section} ${styles.seo}`}>
      <JsonLd data={faqSchema(faq)} />
      <div className={styles.text} data-reveal="">
        <h2 className={ui.displayMd}>{text.title}</h2>
        {text.paragraphs.map((p) => (
          <p key={p} className={ui.body}>
            {fill(p)}
          </p>
        ))}
        {text.sections.map((s) => (
          <div key={s.h} className={styles.part}>
            <h3 className={styles.partTitle}>{s.h}</h3>
            {s.p.map((p) => (
              <p key={p} className={ui.body}>
                {fill(p)}
              </p>
            ))}
          </div>
        ))}
      </div>
      <div className={styles.faq}>
        <h2 className={styles.faqTitle}>{text.faqTitle}</h2>
        <Faq items={faq} />
      </div>
    </section>
  );
}
