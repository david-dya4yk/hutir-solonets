import Link from "next/link";
import { notFound } from "next/navigation";

import { BookButton } from "@/components/booking/BookButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { LazyImage } from "@/components/ui/LazyImage";
import {
  BLOG_POSTS,
  blogPath,
  findPost,
  relatedPosts,
  SITE_LINK_PATH,
  siteLinksFor,
} from "@/content/blog";
import { breadcrumbSchema, postSchema } from "@/lib/schema";
import { alternates } from "@/lib/seo";
import { intlLocale, LOCALES, localePath } from "@/locales/config";
import { getI18n, initLocale } from "@/locales/server";

import type { SiteLink } from "@/content/blog";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import styles from "@/components/blog/Blog.module.css";
import ui from "@/components/ui/ui.module.css";

const TITLE_MAX = 65;

const LINK_LABEL = {
  cottages: "blog.linkCottages",
  spa: "blog.linkSpa",
  newYear: "blog.linkNewYear",
  contacts: "blog.linkContacts",
} as const satisfies Record<SiteLink, string>;

export function generateStaticParams(): { locale: string; slug: string }[] {
  return LOCALES.flatMap((locale) => BLOG_POSTS.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata(
  props: PageProps<"/[locale]/blog/[slug]">,
): Promise<Metadata> {
  const locale = await initLocale(props.params);
  const { slug } = await props.params;
  const post = findPost(slug);
  if (post === undefined) {
    return {};
  }
  const t = await getI18n();
  const { title, excerpt } = post[locale];
  const full = t("meta.template").replace("%s", title);
  return {
    title: full.length > TITLE_MAX ? { absolute: title } : title,
    description: excerpt,
    alternates: alternates(locale, blogPath(slug)),
    openGraph: {
      type: "article",
      title,
      description: excerpt,
      publishedTime: post.date,
      images: [{ url: post.cover, alt: title }],
    },
  };
}

export default async function BlogPostPage(
  props: PageProps<"/[locale]/blog/[slug]">,
): Promise<ReactNode> {
  const locale = await initLocale(props.params);
  const { slug } = await props.params;
  const t = await getI18n();
  const post = findPost(slug);
  if (post === undefined) {
    notFound();
  }
  const text = post[locale];
  const date = new Intl.DateTimeFormat(intlLocale(locale), { dateStyle: "long" });
  const path = localePath(locale, blogPath(slug));
  return (
    <article className={styles.article}>
      <JsonLd data={postSchema(locale, post, path)} />
      <JsonLd
        data={breadcrumbSchema([
          [t("nav.home"), localePath(locale, "/")],
          [t("blog.title"), localePath(locale, blogPath())],
          [text.title, path],
        ])}
      />
      <Link href={localePath(locale, blogPath())} className={styles.back}>
        ← {t("blog.back")}
      </Link>
      <header className={styles.head}>
        <time className={styles.date} dateTime={post.date}>
          {date.format(new Date(post.date))}
        </time>
        <h1 className={styles.title}>{text.title}</h1>
        <p className={styles.lead}>{text.excerpt}</p>
      </header>
      <div className={styles.hero}>
        <LazyImage
          src={post.cover}
          sizes="(max-width: 899px) 100vw, 860px"
          alt={text.title}
          eager
        />
      </div>
      <div className={styles.body}>
        {text.body.map((s, i) => (
          <section key={s.h ?? i} className={styles.body}>
            {s.h !== undefined && <h2 className={styles.h2}>{s.h}</h2>}
            {s.p.map((p) => (
              <p key={p} className={styles.p}>
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
      <nav className={styles.links} aria-label={t("blog.seeAlso")}>
        <div className={styles.linkGroup}>
          <h2 className={styles.linksTitle}>{t("blog.seeAlso")}</h2>
          <ul className={styles.linkList}>
            {siteLinksFor(slug).map((key) => (
              <li key={key}>
                <Link href={localePath(locale, SITE_LINK_PATH[key])} className={styles.link}>
                  {t(LINK_LABEL[key])}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.linkGroup}>
          <h2 className={styles.linksTitle}>{t("blog.readMore")}</h2>
          <ul className={styles.linkList}>
            {relatedPosts(slug).map((p) => (
              <li key={p.slug}>
                <Link href={localePath(locale, blogPath(p.slug))} className={styles.link}>
                  {p[locale].title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <BookButton className={`${ui.btn} ${styles.cta}`}>{t("blog.cta")}</BookButton>
    </article>
  );
}
