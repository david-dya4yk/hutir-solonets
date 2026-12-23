import {
  CANCEL_FINES,
  FINES,
  FINES_NOTES,
  KEY_FACTS,
  PLAIN,
  REQUISITES,
  RULES,
  RULES_TITLE,
} from "@/content/rules";
import { getI18n } from "@/locales/server";

import { RulesToc } from "./RulesToc";

import type { PlainItem, RuleBody, RulePoint } from "@/content/rules";
import type { ReactNode } from "react";

import styles from "./Rules.module.css";

const anchor = (n: string): string => `p-${n.replace(/\./g, "-")}`;

function Body({ body }: { readonly body: RuleBody }): ReactNode {
  return body.map((b) =>
    typeof b === "string" ? (
      <p key={b} className={styles.text}>
        {b}
      </p>
    ) : (
      <ul key={b.join("|")} className={styles.list}>
        {b.map((li) => (
          <li key={li}>{li}</li>
        ))}
      </ul>
    ),
  );
}

function Point({ point }: { readonly point: RulePoint }): ReactNode {
  return (
    <div className={styles.point}>
      {point.n !== "" && <span className={styles.num}>{point.n}</span>}
      <div className={styles.pointBody}>
        <Body body={point.body} />
        {point.terms !== undefined && (
          <ol className={styles.terms}>
            {point.terms.map(([term, meaning]) => (
              <li key={term}>
                <b>{term}</b> — {meaning}
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

function Plain({ item }: { readonly item: PlainItem }): ReactNode {
  return (
    <li className={styles.plainItem}>
      {item.b !== undefined && <b>{item.b}</b>}
      {item.b !== undefined && item.t !== undefined && " "}
      {item.t}
      {item.list !== undefined && (
        <ul className={styles.list}>
          {item.list.map((li) => (
            <li key={li}>{li}</li>
          ))}
        </ul>
      )}
    </li>
  );
}

/** The full house rules with a table of contents and the fines from Appendix 4. */
export async function Rules(): Promise<ReactNode> {
  const t = await getI18n();
  return (
    <div className={styles.rules}>
      <RulesToc
        title={t("legal.contents")}
        items={[
          ...PLAIN.map((p) => ({ id: p.id, title: p.title })),
          { id: "fines", title: t("legal.fines") },
          { id: "official", title: t("legal.official") },
        ]}
      />
      <div className={styles.sections}>
        <section className={styles.facts} aria-label={t("legal.keyFacts")}>
          {KEY_FACTS.map(([value, label]) => (
            <div key={label} className={styles.fact}>
              <span className={styles.factValue}>{value}</span>
              <span className={styles.factLabel}>{label}</span>
            </div>
          ))}
        </section>
        {PLAIN.map((p, i) => (
          <section key={p.id} id={p.id} className={styles.section}>
            <h2 className={styles.sectionTitle}>
              {i + 1}. {p.title}
            </h2>
            <ul className={styles.plain}>
              {p.items.map((it) => (
                <Plain key={(it.b ?? "") + (it.t ?? "")} item={it} />
              ))}
            </ul>
          </section>
        ))}
        <section id="fines" className={styles.section}>
          <h2 className={styles.sectionTitle}>{t("legal.fines")}</h2>
          <h3 className={styles.groupTitle}>{t("legal.finesStay")}</h3>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{t("legal.finesViolation")}</th>
                  <th>{t("legal.finesClause")}</th>
                  <th>{t("legal.finesAmount")}</th>
                </tr>
              </thead>
              <tbody>
                {FINES.map(([what, clause, amount]) => (
                  <tr key={what}>
                    <td>{what}</td>
                    <td className={styles.nowrap}>{clause}</td>
                    <td className={styles.amount}>{amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className={styles.groupTitle}>{t("legal.finesCancel")}</h3>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{t("legal.finesBase")}</th>
                  <th>{t("legal.finesShare")}</th>
                </tr>
              </thead>
              <tbody>
                {CANCEL_FINES.map(([what, share]) => (
                  <tr key={what}>
                    <td>{what}</td>
                    <td className={styles.amount}>{share}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Body body={FINES_NOTES} />
        </section>
        <details id="official" className={styles.official}>
          <summary className={styles.officialSummary}>
            <span className={styles.sectionTitle}>{t("legal.official")}</span>
            <span className={styles.officialHint}>{RULES_TITLE}</span>
          </summary>
          <div className={styles.officialBody}>
            {RULES.map((s) => (
              <section key={s.n} id={anchor(s.n)} className={styles.section}>
                <h2 className={styles.sectionTitle}>
                  {s.n}. {s.title}
                </h2>
                {s.points?.map((p) => (
                  <Point key={p.n} point={p} />
                ))}
                {s.groups?.map((g) => (
                  <div key={g.n} id={anchor(g.n)} className={styles.group}>
                    <h3 className={styles.groupTitle}>
                      {g.n}. {g.title}
                    </h3>
                    {g.points.map((p) => (
                      <Point key={p.n === "" ? g.n : p.n} point={p} />
                    ))}
                  </div>
                ))}
              </section>
            ))}
          </div>
        </details>
        <section className={styles.requisites}>
          <h2 className={styles.groupTitle}>{t("legal.requisites")}</h2>
          {REQUISITES.map((r) => (
            <span key={r}>{r}</span>
          ))}
        </section>
      </div>
    </div>
  );
}
