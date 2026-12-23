import { LegalPage } from "@/components/legal/LegalPage";
import { Rules } from "@/components/legal/Rules";
import { getContent } from "@/content";
import { RULE_FILES } from "@/content/rules";
import { alternates } from "@/lib/seo";
import { initLocale } from "@/locales/server";

import type { Metadata } from "next";
import type { ReactNode } from "react";

export async function generateMetadata(props: PageProps<"/[locale]/terms">): Promise<Metadata> {
  const locale = await initLocale(props.params);
  return { title: getContent(locale).legal.terms.title, alternates: alternates(locale, "/terms") };
}

export default async function TermsPage(props: PageProps<"/[locale]/terms">): Promise<ReactNode> {
  const locale = await initLocale(props.params);
  const files = RULE_FILES.map((f) => ({ href: f.href, title: f.title[locale] }));
  // The full rules are Ukrainian only; the English page keeps its summary.
  return locale === "uk" ? (
    <LegalPage locale={locale} doc="terms" revision={null} files={files}>
      <Rules />
    </LegalPage>
  ) : (
    <LegalPage locale={locale} doc="terms" files={files} />
  );
}
