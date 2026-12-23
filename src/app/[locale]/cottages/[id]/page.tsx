import Link from "next/link";
import { notFound } from "next/navigation";

import { BookButton } from "@/components/booking/BookButton";
import { OtherCottages } from "@/components/cottage/OtherCottages";
import { RoomTabs } from "@/components/cottage/RoomTabs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Lines } from "@/components/ui/Lines";
import { Slides } from "@/components/ui/Slides";
import { findCottage, getContent } from "@/content";
import { roomPhotos } from "@/content/roomPhotos";
import { COTTAGE_SPECS, cottageHref, HOLIDAY_UNTIL, pad } from "@/content/site";
import { dayMonthLabel } from "@/lib/dates";
import { breadcrumbSchema } from "@/lib/schema";
import { alternates } from "@/lib/seo";
import { formatPrice, LOCALES, localePath } from "@/locales/config";
import { getI18n, initLocale } from "@/locales/server";

import type { CottagePhoto as CottagePhotoData } from "@/content/site";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import styles from "./page.module.css";
import ui from "@/components/ui/ui.module.css";

export function generateStaticParams(): { locale: string; id: string }[] {
  return LOCALES.flatMap((locale) => COTTAGE_SPECS.map((c) => ({ locale, id: String(c.n) })));
}

export async function generateMetadata(
  props: PageProps<"/[locale]/cottages/[id]">,
): Promise<Metadata> {
  const locale = await initLocale(props.params);
  const { id } = await props.params;
  const t = await getI18n();
  const c = findCottage(getContent(locale), Number(id));
  return c === undefined
    ? {}
    : {
        title: t("meta.cottageTitle", { guests: c.guests, n: pad(c.n) }),
        description: t("meta.cottageDescription", {
          area: c.area,
          guests: c.guests,
          beds: c.beds,
          desc: c.desc,
        }),
        alternates: alternates(locale, cottageHref(c)),
      };
}

const ICONS = {
  area: "https://unpkg.com/lucide-static@0.460.0/icons/ruler.svg",
  guests: "https://unpkg.com/lucide-static@0.460.0/icons/users.svg",
  beds: "https://unpkg.com/lucide-static@0.460.0/icons/bed-double.svg",
  price: "https://unpkg.com/lucide-static@0.460.0/icons/wallet.svg",
} as const;

function Spec({
  icon,
  label,
  children,
}: {
  readonly icon: string;
  readonly label: string;
  readonly children: ReactNode;
}): ReactNode {
  return (
    <div className={ui.row}>
      <span className={styles.specLabel}>
        <span aria-hidden="true" className={styles.icon} style={{ "--icon": `url('${icon}')` }} />
        {label}
      </span>
      {children}
    </div>
  );
}

export default async function CottagePage(
  props: PageProps<"/[locale]/cottages/[id]">,
): Promise<ReactNode> {
  const locale = await initLocale(props.params);
  const { id } = await props.params;
  const t = await getI18n();
  const content = getContent(locale);
  const { cottages } = content;
  const cur = findCottage(content, Number(id));
  if (cur === undefined) {
    notFound();
  }
  const idx = cottages.indexOf(cur);
  const others = [...cottages.slice(idx + 1), ...cottages.slice(0, idx)];
  const titleOf = (n: number): string => t("common.cottage", { n: pad(n) });
  const metaOf = (c: { readonly area: number; readonly guests: number }): string =>
    `${t("common.area", { n: c.area })} · ${t("common.upToGuests", { n: c.guests })}`;
  const title = titleOf(cur.n);
  const price = formatPrice(locale, cur.price.holiday);
  const priceAfter = t("common.priceAfter", {
    date: dayMonthLabel(locale, HOLIDAY_UNTIL),
    price: formatPrice(locale, cur.price.regular),
  });
  const positionOf = (p: { readonly position?: string }): { position?: string } =>
    p.position === undefined ? {} : { position: p.position };
  const altOf = (n: number, p: CottagePhotoData): string =>
    p.room === undefined
      ? t("cottages.photoAlt")
      : t("cottage.photoAlt", { cottage: titleOf(n), room: t(`cottage.rooms.${p.room}`) });
  const tabPhotos = Object.fromEntries(
    (cur.rooms ?? []).flatMap(({ kind }) =>
      kind === undefined
        ? []
        : [
            [
              kind,
              roomPhotos(cur.n, kind).map((src) => ({
                src,
                alt: altOf(cur.n, { src, room: kind }),
              })),
            ],
          ],
    ),
  );
  const slides = cur.gallery ?? (cur.photo === undefined ? [] : [cur.photo]);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          [t("nav.home"), localePath(locale, "/")],
          [t("nav.cottages"), localePath(locale, "/cottages")],
          [t("common.cottage", { n: pad(cur.n) }), localePath(locale, cottageHref(cur))],
        ])}
      />
      <section className={styles.hero}>
        <Slides
          key={cur.n}
          shade
          segments="edge"
          captionClass={ui.captionTopRight}
          sizes="100vw"
          images={slides.map((p) => ({
            src: p.src,
            alt: altOf(cur.n, p),
            ...positionOf(p),
          }))}
          labels={
            cur.gallery === undefined
              ? [
                  t("common.photo", { label: t("cottages.shot", { n: cur.n, shot: cur.shot }) }),
                  t("common.photo", { label: t("cottage.shotLiving") }),
                  t("common.photo", { label: t("cottage.shotTerrace") }),
                  t("common.photo", { label: t("cottage.shotBedroom") }),
                ]
              : cur.gallery.map((p) => altOf(cur.n, p))
          }
        />
        <div className={styles.heroText}>
          <h1 className={styles.heroTitle}>{title}</h1>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.about}>
          <div className={styles.aboutText}>
            <Lines className={ui.displayMd} lines={[`${title}.`, cur.tagline]} />
            <p className={`${ui.body} ${styles.desc}`} data-reveal="">
              {cur.desc} {t("cottage.included")}
            </p>
          </div>
          <div className={ui.rowList} data-reveal="">
            <Spec icon={ICONS.area} label={t("cottage.area")}>
              <span className={ui.strong}>{t("common.area", { n: cur.area })}</span>
            </Spec>
            <Spec icon={ICONS.guests} label={t("cottage.guests")}>
              <span className={ui.strong}>{t("common.upTo", { n: cur.guests })}</span>
            </Spec>
            <Spec icon={ICONS.beds} label={t("cottage.bedrooms")}>
              <span className={ui.strong}>{cur.beds}</span>
            </Spec>
            <Spec icon={ICONS.price} label={t("cottage.price")}>
              <span className={styles.price}>
                {price} <span className={styles.per}>{t("common.perNight")}</span>
              </span>
              <span className={styles.after}>{priceAfter}</span>
            </Spec>
            <BookButton className={`${ui.btnLg} ${styles.book}`} cottage={cur.n} magnet>
              {t("cottage.book", { n: pad(cur.n) })}
            </BookButton>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <Lines
          className={styles.amenTitle}
          lines={[t("cottage.amenities1"), t("cottage.amenities2")]}
        />
        <RoomTabs key={cur.n} rooms={cur.rooms} photos={tabPhotos} />
      </section>

      <section className={styles.othersSection}>
        <div className={ui.container}>
          <div className={styles.othersHead}>
            <Lines className={ui.displayMd} lines={[t("cottage.others1"), t("cottage.others2")]} />
            <Link
              href={localePath(locale, "/cottages")}
              className={`${ui.btn} ${styles.all}`}
              data-reveal=""
            >
              {t("cottage.all")}
            </Link>
          </div>
        </div>
        <OtherCottages
          items={others.map((c) => ({
            n: c.n,
            href: localePath(locale, cottageHref(c)),
            title: titleOf(c.n),
            meta: metaOf(c),
            photo: c.photo,
            alt: c.photo === undefined ? "" : altOf(c.n, c.photo),
          }))}
        />
      </section>
    </>
  );
}
