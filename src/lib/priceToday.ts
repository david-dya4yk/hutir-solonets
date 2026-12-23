import { cacheLife } from "next/cache";

import { HOLIDAY_UNTIL } from "@/content/site";

import type { CottagePrice } from "@/content/site";

/** Today's date in Kyiv as YYYY-MM-DD. */
const kyivToday = (): string =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Kyiv" }).format(new Date());

/**
 * The price per night shown today: the holiday rate until `HOLIDAY_UNTIL`, the regular one after.
 * Cached for hours, so pages switch to the regular price on their own soon after that date.
 */
export async function priceToday(p: CottagePrice): Promise<number> {
  "use cache";
  cacheLife("hours");
  return Promise.resolve(kyivToday() < HOLIDAY_UNTIL ? p.holiday : p.regular);
}
