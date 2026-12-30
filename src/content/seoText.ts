import type { FaqItem } from "@/content/site";
import type { Locale } from "@/locales/config";

/**
 * Descriptive text and questions for the cottage and spa pages. They answer what people
 * search for ("оренда котеджів Мигове", "SPA з сауною") with facts from the rest of the site.
 * `{price}` is replaced with today's lowest price per night.
 */
export type SeoSection = {
  readonly h: string;
  readonly p: readonly string[];
};

export type SeoText = {
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly sections: readonly SeoSection[];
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
        "Котеджі стоять на одній лісовій території разом зі SPA-зоною: два криті басейни, відкритий басейн, сауна, джакузі та чан на дровах. Тож навіть узимку чи в дощ є чим зайнятися, не виїжджаючи з хутора. Ціна — від {price} за добу за весь будинок.",
      ],
      sections: [
        {
          h: "Будиночки для родини та великої компанії",
          p: [
            "Для родини чи невеликої компанії підійдуть котеджі 01, 02 і 03 на 8–10 гостей, для великої компанії — котеджі 05, 06 і 07 на 12–14 гостей. Найпросторіший — котедж 06 на 200 м² з п’ятьма спальнями, найбільше гостей вміщує котедж 07 — до 14.",
            "Кожна компанія живе у власному будинку, без сусідів за стіною: готуєте на своїй кухні, вечеряєте за великим столом, смажите м’ясо на мангалі біля тераси. Якщо їдете великою групою на день народження, корпоратив чи з кількома родинами, можна забронювати кілька котеджів поруч — разом вони вміщують 66 гостей.",
          ],
        },
        {
          h: "Що є в котеджі",
          p: [
            "Обладнана кухня з плитою, холодильником, мікрохвильовою піччю, чайником і посудом, вітальня з обіднім столом, окремі спальні, тераса з видом на ліс або гори та мангал. Постільна білизна, рушники та паркінг біля котеджу входять у вартість.",
            "Котеджі мають автономне живлення, тож світло й тепло не залежать від графіків відключень — це важливо і для відпочинку з дітьми, і для тих, хто поєднує поїздку з роботою.",
          ],
        },
        {
          h: "Відпочинок у Мигове взимку і влітку",
          p: [
            "Мигове — гірськолижний курорт біля підніжжя гір Мала Кічера і Стіжок; схили мають освітлення для вечірнього катання. Тож котедж у Мигове взимку — це лижі чи сноуборд удень, а ввечері сауна, басейн і чан на хуторі.",
            "Влітку в Мигове працюють мотузковий парк, скеледром, квадроцикли й кінний клуб, а стежка на Стіжок підходить для короткого походу. За 13–17 км — водоспади Сіручок і Смугарські водоспади в Розтоках, поруч — зубри Вижницького нацпарку в Берегометі, а до Вижниці з її ремеслами близько 26 км.",
          ],
        },
        {
          h: "Як забронювати котедж у Мигове",
          p: [
            "Залиште заявку на сайті або зателефонуйте — ми підберемо котедж під кількість гостей і дати. Бронювання підтверджується передоплатою 2000 грн за кожну добу проживання. Заїзд — з 14:00, виїзд — до 11:00.",
            "Можна приїхати з невеликою домашньою твариною вагою до 5 кг (доплата 300 грн). Умови скасування й перенесення дат — на сторінці «Умови бронювання».",
          ],
        },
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
          q: "Чи можна забронювати кілька котеджів для великої компанії?",
          a: "Так. Шість котеджів стоять на одній території й разом вміщують 66 гостей — зручно для корпоративу, дня народження чи кількох родин.",
        },
        {
          q: "Чи буде світло під час відключень?",
          a: "Так, котеджі мають автономне живлення, тож світло й тепло не залежать від графіків відключень.",
        },
        {
          q: "Як забронювати котедж?",
          a: "Залиште заявку на сайті або зателефонуйте. Бронювання підтверджується передоплатою 2000 грн за кожну добу проживання.",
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
        "Криті басейни теплі й працюють щодня з 08:00 до 22:00 у будь-яку погоду, тож відпочинок зі SPA в Карпатах вдається і взимку, і в дощ. Ви живете в окремому котеджі, а басейни й сауна — на тій самій території, без поїздок.",
      ],
      sections: [
        {
          h: "Критий басейн у Мигове",
          p: [
            "Два криті басейни з панорамними вікнами дивляться на ліс: можна плавати й дивитися, як падає сніг чи листя. Біля води — шезлонги й плетені крісла, а в одному з басейнів є гідромасаж із підсвіткою, який особливо люблять діти.",
            "Басейни відкриті для гостей щодня з 08:00 до 22:00. Це добрий план на ранок перед прогулянкою чи на вечір після лиж на схилах Мигового.",
          ],
        },
        {
          h: "Фінська сауна",
          p: [
            "Сухий жар, дерев’яні полиці, кам’яна стіна з піччю і тиша. Сауна розташована поруч із критим басейном, тож після парної можна одразу пірнути у воду або вийти на свіже гірське повітря, а потім знову повернутися в тепло.",
          ],
        },
        {
          h: "Чан на дровах і джакузі",
          p: [
            "Чан — гаряча вода просто неба, пара над поверхнею і темний ліс навколо. Особливо гарно ввечері та в перший сніг. Про чан домовляйтеся заздалегідь, щоб його встигли розтопити саме до вашого часу.",
            "Джакузі з теплою водою й гідромасажем — для відпочинку після прогулянки лісом, найкраще ввечері, коли навколо стає тихо.",
          ],
        },
        {
          h: "Відкритий басейн улітку",
          p: [
            "Улітку відкритий басейн на дерев’яній терасі стає головним місцем дня: шезлонги, сонце і запах смерек довкола, а поруч — котеджі й ліс.",
          ],
        },
        {
          h: "SPA для родини та компанії",
          p: [
            "SPA зручне для відпочинку з дітьми та компанією: басейни поруч із котеджем, а діти плавають під наглядом дорослих. Друзі, які не живуть у котеджі, можуть приєднатися за попереднім погодженням: денне перебування коштує 800 грн за людину й включає басейни.",
          ],
        },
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
          q: "Чи є в Мигове сауна з басейном?",
          a: "Так, у «Хуторі Солонець» фінська сауна розташована поруч із критим басейном, а на території є ще джакузі та чан на дровах.",
        },
        {
          q: "Як замовити чан?",
          a: "Домовтеся з адміністрацією заздалегідь, щоб чан встигли розтопити саме до вашого часу.",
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
        "The cottages share a forest site with the spa: two indoor pools, an outdoor pool, a sauna, a jacuzzi and a wood-fired hot tub. Even in winter or rain there is plenty to do without leaving the farmstead. Prices start at {price} per night for the whole house.",
      ],
      sections: [
        {
          h: "Houses for families and large groups",
          p: [
            "Cottages 01, 02 and 03 sleep 8–10 guests and suit a family or a small group; cottages 05, 06 and 07 sleep 12–14 guests. Cottage 06 is the most spacious at 200 m² with five bedrooms, and cottage 07 sleeps the most, up to 14.",
            "Every group has its own house with no neighbours behind the wall: you cook in your own kitchen, eat at a big table and grill by the terrace. For a birthday, a company trip or several families, you can book neighbouring cottages — together they sleep 66 guests.",
          ],
        },
        {
          h: "What is in a cottage",
          p: [
            "A kitchen with a stove, fridge, microwave, kettle and dishes, a living room with a dining table, separate bedrooms, a terrace with a forest or mountain view and a barbecue. Bed linen, towels and parking by the cottage are included.",
            "The cottages have backup power, so light and heat do not depend on outage schedules — useful with children and for anyone working remotely.",
          ],
        },
        {
          h: "Myhove in winter and summer",
          p: [
            "Myhove is a ski resort at the foot of Mala Kichera and Stizhok, with lit slopes for evening skiing. A cottage in Myhove in winter means skiing by day and the sauna, pool and hot tub at the farmstead in the evening.",
            "In summer Myhove has a rope park, a climbing wall, quad bikes and a riding club, and the trail up Stizhok makes a short hike. The Siruchok and Smuhar waterfalls are 13–17 km away, the bison of Vyzhnytsia National Park are nearby in Berehomet, and Vyzhnytsia with its crafts is about 26 km away.",
          ],
        },
        {
          h: "How to book a cottage in Myhove",
          p: [
            "Send a request on the website or call us, and we will match a cottage to your group and dates. A booking is confirmed with a prepayment of UAH 2,000 per night. Check-in is from 14:00, check-out by 11:00.",
            "Small pets up to 5 kg are welcome for an extra UAH 300. Cancellation and date changes are explained on the Booking terms page.",
          ],
        },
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
          q: "Can a large group book several cottages?",
          a: "Yes. The six cottages share one site and together sleep 66 guests — handy for a company trip, a birthday or several families.",
        },
        {
          q: "Is there power during outages?",
          a: "Yes, the cottages have backup power, so light and heat do not depend on outage schedules.",
        },
        {
          q: "How do I book a cottage?",
          a: "Send a request on the website or call us. A booking is confirmed with a prepayment of UAH 2,000 per night.",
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
        "The indoor pools are warm and open daily from 08:00 to 22:00 in any weather, so a Carpathian spa break works in winter and in the rain. You stay in your own cottage, and the pools and sauna are on the same site, with no driving.",
      ],
      sections: [
        {
          h: "Indoor pools in Myhove",
          p: [
            "The two indoor pools have panoramic windows onto the forest, so you can swim while snow or leaves fall outside. There are loungers and wicker chairs by the water, and one pool has lit hydromassage that children love.",
            "The pools are open to guests daily from 08:00 to 22:00 — a good plan for the morning before a walk or the evening after skiing on the Myhove slopes.",
          ],
        },
        {
          h: "Finnish sauna",
          p: [
            "Dry heat, wooden benches, a stone wall with the stove and quiet. The sauna is next to the indoor pool, so after the steam you can dive straight into the water or step out into the mountain air, then go back into the warmth.",
          ],
        },
        {
          h: "Wood-fired hot tub and jacuzzi",
          p: [
            "The hot tub is hot water under the open sky, steam over the surface and a dark forest around, best in the evening and in the first snow. Arrange it in advance so it is heated for your time.",
            "The jacuzzi with warm water and hydromassage is for unwinding after a forest walk, best in the evening when everything goes quiet.",
          ],
        },
        {
          h: "Outdoor pool in summer",
          p: [
            "In summer the outdoor pool on its wooden deck is the centre of the day: loungers, sunshine and the scent of spruce, with the cottages and the forest close by.",
          ],
        },
        {
          h: "A spa for families and groups",
          p: [
            "The spa suits families and groups: the pools are a short walk from your cottage, and children swim under adult supervision. Friends who do not stay with you can join if agreed in advance: a day visit costs UAH 800 per person and includes the pools.",
          ],
        },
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
          q: "Is there a sauna with a pool in Myhove?",
          a: "Yes. At Hutir Solonets the Finnish sauna is next to the indoor pool, and there is also a jacuzzi and a wood-fired hot tub on site.",
        },
        {
          q: "How do I book the hot tub?",
          a: "Arrange it with the administration in advance so it is heated for your time.",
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
