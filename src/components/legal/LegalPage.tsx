import Link from "next/link";

import { getContent } from "@/content";
import { LEGAL_ORDER } from "@/content/site";
import { localePath } from "@/locales/config";
import { getI18n } from "@/locales/server";

import type { LegalKey } from "@/content/site";
import type { Locale } from "@/locales/config";
import type { ReactNode } from "react";

import styles from "./LegalPage.module.css";

type LegalPageProps = {
  readonly locale: Locale;
  readonly doc: LegalKey;
  /** Replaces the default revision line; null hides it. */
  readonly revision?: string | null;
  /** PDF copies of the document. */
  readonly files?: readonly { readonly href: string; readonly title: string }[];
  /** Replaces the short item list with the document's own layout. */
  readonly children?: ReactNode;
};

export async function LegalPage({
  locale,
  doc,
  revision,
  files,
  children,
}: LegalPageProps): Promise<ReactNode> {
  const t = await getI18n();
  const { legal } = getContent(locale);
  const cur = legal[doc];
  return (
    <section className={styles.page}>
      <nav className={styles.tabs} aria-label={t("legal.aria")}>
        {LEGAL_ORDER.map((k) => (
          <Link
            key={k}
            href={localePath(locale, `/${k}`)}
            className={k === doc ? styles.tabOn : styles.tab}
            aria-current={k === doc ? "page" : undefined}
          >
            {legal[k].tab}
          </Link>
        ))}
      </nav>
      <div className={styles.head}>
        <h1 className={styles.title}>{cur.title}</h1>
        {revision !== null && (
          <span className={styles.date}>{revision ?? t("legal.revision")}</span>
        )}
        {cur.lead.split("\n\n").map((para) => (
          <p key={para} className={styles.lead}>
            {para}
          </p>
        ))}
      </div>
      {children ?? (
        <div className={styles.items}>
          {cur.items.map(([h, t], i) => (
            <div key={h} className={styles.item}>
              <h2 className={styles.itemTitle}>
                {i + 1}. {h}
              </h2>
              <p className={styles.itemText}>{t}</p>
            </div>
          ))}
        </div>
      )}
      {files !== undefined && files.length > 0 && (
        <div className={styles.files}>
          <span className={styles.filesTitle}>{t("legal.files")}</span>
          <ul className={styles.fileList}>
            {files.map((f) => (
              <li key={f.href}>
                <a href={f.href} download className={styles.file}>
                  <span>{f.title}</span>
                  <span className={styles.fileType}>PDF ↓</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
