import type { FaqItem } from "@/content/site";
import type { Locale } from "@/locales/config";

/**
 * Descriptive text and questions for the cottage and spa pages. They answer what people
 * search for ("оренда котеджів Мигове", "SPA з сауною") with facts from the rest of the site.
 * `{price}` is replaced with today's lowest price per night.
 */
export type SeoText = {
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly faqTitle: string;
  readonly faq: readonly FaqItem[];
};

export type SeoPage = "cottages" | "spa";

export const SEO_TEXT: Readonly<Record<Locale, Readonly<Record<SeoPage, SeoText>>>> = {
  uk: {
    cottages: {
      title: "Оренда котеджів у Мигове",
      paragraphs: [
        "«Хутір Солонець» — шість окремих котеджів в оренду в селі Мигове (його часто називають Мигово) у Буковинських Карпатах, приблизно за 60 км від Чернівців. Кожен будиночок орендується повністю: від 140 до 200 м², від 8 до 14 гостей, власна кухня, вітальня з обіднім столом, тераса та мангал.",
        "Котеджі стоять на одній лісовій території разом зі SPA-зоною: два криті басейни, відкритий басейн, сауна, джакузі та чан на дровах. Тож навіть узимку чи в дощ є чим зайнятися, не виїжджаючи з хутора.",
        "Для родини чи невеликої компанії підійдуть котеджі 01, 02 і 03 на 8–10 гостей, для великої компанії — котеджі 05, 06 і 07 на 12–14 гостей. Ціна — від {price} за добу за весь будинок. Узимку поруч гірськолижні схили Мигового, влітку — ліс, походи та водоспади Буковини.",
      ],
      faqTitle: "Питання про оренду котеджів",
      faq: [
        {
          q: "Скільки коштує оренда котеджу в Мигове?",
          a: "Котедж орендується повністю, ціна вказана за добу за весь будинок — від {price}, залежно від котеджу. Постільна білизна, рушники та паркінг входять у вартість.",
        },
        {
          q: "На скільки гостей розраховані котеджі?",
          a: "Від 8 до 14 гостей. Котедж 03 — до 8 гостей, котеджі 01 і 02 — до 10, котеджі 05 і 06 — до 12, котедж 07 — до 14 гостей.",
        },
        {
          q: "Що є в котеджі?",
          a: "Обладнана кухня з плитою, холодильником і посудом, вітальня з обіднім столом, окремі спальні, тераса та мангал. Басейни, сауна й чан — на території комплексу.",
        },
        {
          q: "Де знаходяться котеджі?",
          a: "У селі Мигове Вижницького району Чернівецької області, близько 60 км від Чернівців. Маршрут і контакти — на сторінці «Контакти».",
        },
      ],
    },
    spa: {
      title: "SPA та сауна в Мигове",
      paragraphs: [
        "SPA-зона «Хутора Солонець» розташована на території комплексу, поруч із котеджами в Мигове (Мигово). Тут два криті басейни з великими вікнами на ліс, відкритий басейн для літа, фінська сауна, джакузі та чан на дровах.",
        "Криті басейни теплі й працюють щодня з 08:00 до 22:00 у будь-яку погоду, тож відпочинок зі SPA в Карпатах вдається і взимку, і в дощ. Після сауни можна пірнути в басейн або вийти на свіже гірське повітря.",
        "Це зручно для родин і компаній: ви живете в окремому котеджі, а басейни й сауна — на тій самій території, без поїздок.",
      ],
      faqTitle: "Питання про SPA",
      faq: [
        {
          q: "Що є в SPA-зоні?",
          a: "Два криті басейни, відкритий басейн, фінська сауна, джакузі та чан на дровах — усе на одній території з котеджами.",
        },
        {
          q: "Коли працюють басейни?",
          a: "Криті басейни відкриті щодня з 08:00 до 22:00. Відкритий басейн працює в теплий сезон.",
        },
        {
          q: "Чи можна в басейн із дітьми?",
          a: "Так. Діти можуть плавати й перебувати біля басейну лише під наглядом дорослих.",
        },
        {
          q: "Чи можуть друзі прийти в басейн, якщо не живуть у котеджі?",
          a: "Так, за попереднім погодженням з адміністрацією. Денне перебування відвідувача коштує 800 грн за людину й включає басейни; відвідувачі залишають територію до 21:00.",
        },
      ],
    },
  },
  en: {
    cottages: {
      title: "Cottage rentals in Myhove",
      paragraphs: [
        "Hutir Solonets has six separate cottages for rent in the village of Myhove (also spelled Myhovo) in the Bukovynian Carpathians, about 60 km from Chernivtsi. Each house is rented as a whole: 140 to 200 m², 8 to 14 guests, its own kitchen, a living room with a dining table, a terrace and a barbecue.",
        "The cottages share a forest site with the spa: two indoor pools, an outdoor pool, a sauna, a jacuzzi and a wood-fired hot tub. Even in winter or rain there is plenty to do without leaving the farmstead.",
        "Cottages 01, 02 and 03 sleep 8–10 guests and suit a family or a small group; cottages 05, 06 and 07 sleep 12–14 guests. Prices start at {price} per night for the whole house. In winter the Myhove ski slopes are nearby; in summer there are forest walks, hikes and Bukovyna's waterfalls.",
      ],
      faqTitle: "Questions about renting a cottage",
      faq: [
        {
          q: "How much does a cottage in Myhove cost?",
          a: "Each cottage is rented as a whole and priced per night for the entire house, from {price} depending on the cottage. Bed linen, towels and parking are included.",
        },
        {
          q: "How many guests do the cottages sleep?",
          a: "From 8 to 14. Cottage 03 sleeps up to 8, cottages 01 and 02 up to 10, cottages 05 and 06 up to 12 and cottage 07 up to 14 guests.",
        },
        {
          q: "What is in a cottage?",
          a: "A kitchen with a stove, fridge and dishes, a living room with a dining table, separate bedrooms, a terrace and a barbecue. The pools, sauna and hot tub are on site.",
        },
        {
          q: "Where are the cottages?",
          a: "In the village of Myhove, Vyzhnytsia district, Chernivtsi region, about 60 km from Chernivtsi. Directions are on the Contacts page.",
        },
      ],
    },
    spa: {
      title: "Spa and sauna in Myhove",
      paragraphs: [
        "The Hutir Solonets spa is on site, next to the cottages in Myhove (Myhovo). It has two indoor pools with large windows onto the forest, an outdoor pool for summer, a Finnish sauna, a jacuzzi and a wood-fired hot tub.",
        "The indoor pools are warm and open daily from 08:00 to 22:00 in any weather, so a Carpathian spa break works in winter and in the rain. After the sauna you can dive into the pool or step out into the fresh mountain air.",
        "It suits families and groups: you stay in your own cottage, and the pools and sauna are on the same site, with no driving.",
      ],
      faqTitle: "Questions about the spa",
      faq: [
        {
          q: "What does the spa include?",
          a: "Two indoor pools, an outdoor pool, a Finnish sauna, a jacuzzi and a wood-fired hot tub, all on the same site as the cottages.",
        },
        {
          q: "When are the pools open?",
          a: "The indoor pools are open daily from 08:00 to 22:00. The outdoor pool is open in the warm season.",
        },
        {
          q: "Can children use the pools?",
          a: "Yes. Children may swim and stay near the pools only under adult supervision.",
        },
        {
          q: "Can friends who do not stay with us use the pools?",
          a: "Yes, if agreed with the administration in advance. A day visit costs UAH 800 per person and includes the pools; visitors leave by 21:00.",
        },
      ],
    },
  },
};
