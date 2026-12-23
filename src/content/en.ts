import type { Room } from "./site";
import type { LocalContent } from "./types";

const ROOMS_1: readonly Room[] = [
  {
    kind: "living",
    title: "Living room",
    shot: "living room",
    text: "A spacious studio living room with a kitchen, 32.3 m² in total: an electric fireplace, a sofa and a set dining table.",
    items: ["Sofa bed", "Electric fireplace", "TV", "Set dining table"],
  },
  {
    kind: "kitchen",
    title: "Kitchen",
    shot: "kitchen",
    text: "A kitchen next to the living room, with everything to cook breakfast or dinner for the group.",
    items: [
      "Gas hob",
      "Fridge",
      "Microwave",
      "Electric kettle",
      "Sink",
      "Extra dishes",
      "Bottled drinking water",
    ],
  },
  {
    kind: "bedroom",
    title: "Bedroom",
    shot: "bedroom",
    text: "Four bedrooms: two of 15 m² and two of 16.1 m². The two larger ones have their own bathrooms.",
    items: ["Double bed", "Two chairs and a table", "Wardrobe"],
  },
  {
    kind: "bathroom",
    title: "Bathroom",
    shot: "bathroom",
    text: "Bathrooms from 5 m²: two bedrooms have their own, and another is entered from the hallway.",
    items: ["Shower", "Toilet", "Washbasin", "Heated towel rail", "Hair dryer"],
  },
  {
    kind: "terrace",
    title: "Terrace",
    shot: "terrace",
    text: "A spot for morning coffee and evening talks in the fresh air.",
    items: ["Table", "Sofa"],
  },
];

const ROOMS_3: readonly Room[] = [
  {
    kind: "living",
    title: "Living room",
    shot: "living room",
    text: "A studio living room with a kitchen and a set dining table.",
    items: ["Sofa bed", "Coffee table", "TV", "Set dining table"],
  },
  {
    kind: "kitchen",
    title: "Kitchen",
    shot: "kitchen",
    text: "A kitchen sharing one space with the living room and dining table.",
    items: ["Electric hob", "Fridge", "Microwave", "Electric kettle", "Sink", "Extra dishes"],
  },
  {
    kind: "bedroom",
    title: "Bedroom",
    shot: "bedroom",
    text: "Three bedrooms: one with an extra sofa and two with their own bathrooms.",
    items: ["Double bed", "Bedside bench", "Clothes rack"],
  },
  {
    kind: "bathroom",
    title: "Bathroom",
    shot: "bathroom",
    text: "A bathroom with a shower and a water heater, plus en-suite bathrooms in two bedrooms.",
    items: ["Shower", "Toilet", "Washbasin", "Water heater", "Hair dryer"],
  },
  {
    kind: "terrace",
    title: "Terrace",
    shot: "terrace",
    text: "A covered terrace with a forest view.",
    items: ["Roof cover", "Forest view"],
  },
];

const ROOMS_5: readonly Room[] = [
  {
    kind: "living",
    title: "Living room",
    shot: "living room",
    text: "A large living room with a kitchen, 51 m² in total, and a set dining table for 12 guests.",
    items: ["Sofa bed", "TV", "Set dining table", "12 chairs"],
  },
  {
    kind: "kitchen",
    title: "Kitchen",
    shot: "kitchen",
    text: "A kitchen open to the living room, so whoever cooks stays with the company.",
    items: [
      "Gas hob",
      "Fridge",
      "Microwave",
      "Electric kettle",
      "Extra dishes",
      "Bottled drinking water",
    ],
  },
  {
    kind: "bedroom",
    title: "Bedroom",
    shot: "bedroom",
    text: "Five bedrooms from 10.6 to 17 m², one of them on the ground floor. Each has its own bathroom.",
    items: ["Double bed", "Wardrobe", "Bedside bench", "Bedside tables", "Armchair", "Lamp"],
  },
  {
    kind: "bathroom",
    title: "Bathroom",
    shot: "bathroom",
    text: "An en-suite bathroom in every bedroom and a separate toilet by the living room.",
    items: ["Shower", "Toilet", "Washbasin", "Heated towel rail", "Hair dryer"],
  },
  {
    kind: "terrace",
    title: "Terrace",
    shot: "terrace",
    text: "A private terrace overlooking the forest.",
    items: ["Table", "Sofas", "Forest view"],
  },
];

const ROOMS_7: readonly Room[] = [
  {
    kind: "kitchen",
    title: "Kitchen studio",
    shot: "kitchen studio",
    text: "A kitchen, a large dining table and a lounge area in one bright space.",
    items: ["Set dining table", "Kitchen island", "Fridge", "Microwave", "Dishes", "Sofa", "TV"],
  },
  {
    kind: "bedroom",
    title: "Bedroom",
    shot: "bedroom",
    text: "Four bright bedrooms with large windows.",
    items: ["Double bed", "Wardrobe", "Bedside tables", "Armchair"],
  },
  {
    kind: "bathroom",
    title: "Bathroom",
    shot: "bathroom",
    text: "A shower, soft light and fresh towels for every guest.",
    items: ["Shower", "Toilet", "Washbasin", "Heated towel rail", "Hair dryer"],
  },
  {
    kind: "terrace",
    title: "Terrace",
    shot: "terrace",
    text: "A spacious terrace with a mountain view.",
    items: ["Table", "Armchairs", "Mountain view"],
  },
];

/** Tabs follow the photo folders: cottage 2 has no bathroom shots, cottage 6 no terrace ones. */
const ROOMS_2 = ROOMS_1.filter((r) => r.kind !== "bathroom");
const ROOMS_6 = ROOMS_5.filter((r) => r.kind !== "terrace");

export const en: LocalContent = {
  cottages: [
    {
      shot: "balcony with a ridge view",
      tagline: "Next to the pool.",
      desc: "A two-storey cottage with distinctive Ukrainian mountain architecture, set near the outdoor pool, slightly aside from the main poolside area. The windows look out over the grounds and the surrounding forest.",
      rooms: ROOMS_1,
    },
    {
      shot: "terrace and meadow",
      tagline: "Closest to the pool.",
      desc: "A two-storey cottage in the traditional Ukrainian mountain style, set right next to the outdoor pool. The windows look out over the pool, the grounds and the forest. Parking is close by.",
      rooms: ROOMS_2,
    },
    {
      shot: "forest edge, morning mist",
      tagline: "Closest to the forest.",
      desc: "A two-storey cottage in the traditional mountain style, set at the highest point of the complex, almost in the forest. Being away from the main leisure area means more quiet and privacy, and the windows look out over the forest and the grounds.",
      rooms: ROOMS_3,
    },
    {
      shot: "terrace by the playground",
      tagline: "Closer to nature.",
      desc: "A two-storey cottage in Scandinavian minimalist style, set in the modern part of the complex, closest to the forest. It has its own terrace overlooking the forest and a barbecue area. The windows look out over the forest and the grounds.",
      rooms: ROOMS_5,
    },
    {
      shot: "panoramic windows, mountains",
      tagline: "Overlooking the meadow.",
      desc: "A two-storey cottage in Scandinavian minimalist style, set at the far left of the modern part of the complex. It has its own terrace overlooking a green meadow and a barbecue area. The windows look out over nature and the grounds.",
      rooms: ROOMS_6,
    },
    {
      shot: "path to the hot tub",
      tagline: "With a panoramic mountain view.",
      desc: "A special cottage in Scandinavian minimalist style, on the upper floor of the building with a separate entrance. The only single-level cottage in the complex. The windows open onto a picturesque view of the mountains and the grounds of Hutir Solonets. The ground floor of the building houses the indoor pool, open to all guests.",
      rooms: ROOMS_7,
    },
  ],
  features: [
    {
      num: "01",
      title: "Pet friendly",
      text: "Nobody has to stay at home. Our hospitality extends to small furry guests too.",
    },
    {
      num: "02",
      title: "SPA area",
      text: "Two indoor pools, an outdoor pool, a jacuzzi and a wood-fired hot tub — everything you need to unwind.",
    },
    {
      num: "03",
      title: "Free parking",
      text: "A parking spot right next to your cottage, at no extra cost.",
    },
    {
      num: "04",
      title: "Comfort in any conditions",
      text: "Your stay does not depend on power outage schedules. Thanks to backup power, the cottages are always cosy, bright and warm.",
    },
  ],
  rooms: [
    {
      title: "Bedroom",
      shot: "bedroom in warm natural tones",
      text: "Bright and spacious, in warm natural tones. In the morning — silence and the scent of the forest through the open window.",
      items: ["Double bed", "Bedside tables", "Wardrobe", "TV", "Air conditioning"],
    },
    {
      title: "Kitchen",
      shot: "kitchen, large wooden table",
      text: "A fully equipped kitchen with a big table that seats the whole group.",
      items: [
        "Electric kettle",
        "Large fridge",
        "Induction hob",
        "Microwave",
        "Dishes",
        "Coffee machine",
        "Large table",
      ],
    },
    {
      title: "Living room",
      shot: "living room in the evening light",
      text: "A place for long conversations, board games and a film after a walk.",
      items: ["Lounge area", "TV"],
    },
    {
      title: "Bathroom",
      shot: "bathroom, stone and wood",
      text: "Stone, wood and soft light. Fresh towels are waiting for every guest.",
      items: ["Shower", "Towels", "Hair dryer", "Toiletries"],
    },
    {
      title: "Terrace",
      shot: "terrace, forest and mountains in the evening",
      text: "This is where you have breakfast, dinner and watch the sun set over the mountains.",
      items: ["Dining table", "Armchairs", "Access to the barbecue", "Forest and mountain view"],
    },
    {
      title: "Grounds",
      shot: "terrace, barbecue and a mountain view",
      text: "Everything around the cottage: your own terrace, a barbecue, space for kids and free parking.",
      items: [
        "Balconies",
        "Terrace",
        "Barbecue access",
        "Lounge area",
        "Mountain view",
        "Playground",
        "Free parking",
      ],
    },
  ],
  spa: [
    {
      title: "Two indoor pools",
      text: "The warm pools are open in any weather. Large windows look out onto the forest — swim and watch the leaves fall.",
      slides: [
        "indoor pool and loungers",
        "the second indoor pool",
        "kids in the lit pool",
        "loungers by the water",
        "the second pool, stairs and armchairs",
      ],
      images: [
        {
          src: "/assets/pool-new-1.jpg",
          alt: "Indoor pool with panoramic windows, wooden armchairs and loungers",
          position: "center 60%",
        },
        {
          src: "/assets/pool-old-1.jpg",
          alt: "The second indoor pool with mosaic tiles and windows on both sides",
          position: "center 60%",
        },
        {
          src: "/assets/pool-indoor-3.jpg",
          alt: "A family in the indoor pool with violet hydromassage lights",
          position: "center 55%",
        },
        {
          src: "/assets/pool-new-2.jpg",
          alt: "Striped loungers under wicker lamps by the pool",
          position: "center 50%",
        },
        {
          src: "/assets/pool-old-2.jpg",
          alt: "The second indoor pool with stairs to a mezzanine and wicker armchairs",
          position: "center 55%",
        },
      ],
    },
    {
      title: "Outdoor pool",
      text: "In summer it is the heart of the day. Sun loungers, sunshine and the scent of spruce all around.",
      slides: [
        "outdoor pool and guests on sun loungers",
        "outdoor pool by the cottage",
        "by the pool in summer",
        "the pool from the terrace above",
        "water and cottages",
      ],
      images: [
        {
          src: "/assets/pool-outdoor-1.jpg",
          alt: "The outdoor pool and guests on sun loungers along the wooden deck",
          position: "center 58%",
        },
        {
          src: "/assets/pool-outdoor-2.jpg",
          alt: "The outdoor pool on a wooden deck by a cottage, forest behind",
          position: "center 62%",
        },
        {
          src: "/assets/pool-outdoor-3.jpg",
          alt: "Two guests sitting on the edge of the outdoor pool",
          position: "center 55%",
        },
        {
          src: "/assets/pool-outdoor-4.jpg",
          alt: "The outdoor pool and sun loungers seen from a cottage terrace above",
          position: "center 62%",
        },
        {
          src: "/assets/pool-outdoor-5.jpg",
          alt: "Blue water of the outdoor pool with the wooden cottages behind",
          position: "center 50%",
        },
      ],
    },
    {
      title: "Jacuzzi",
      text: "Warm water with hydromassage after a forest walk. Best in the evening, when everything around falls quiet.",
      slides: [
        "jacuzzi, evening light",
        "jacuzzi with a forest view",
        "towels and tea by the jacuzzi",
      ],
    },
    {
      title: "Wood-fired hot tub",
      text: "Hot water under the open sky, steam over the surface and the dark forest all around. Especially beautiful in the evening and at the first snow.",
      slides: [
        "steam over the hot tub, evening",
        "hot tub and golden leaves",
        "hot tub in the first snow",
      ],
    },
    {
      title: "Finnish sauna",
      text: "Dry heat, the scent of wood and silence. After the steam room — into the pool or out into the fresh air, then back into the warmth.",
      slides: ["sauna, wooden benches", "sauna, stone wall and stove", "bucket and ladle"],
      images: [
        {
          src: "/assets/sauna-1.jpg",
          alt: "Finnish sauna with wooden benches in warm light",
          position: "center 55%",
        },
        {
          src: "/assets/sauna-2.jpg",
          alt: "Sauna with a stone wall and stove, the indoor pool seen through the door",
          position: "center 55%",
        },
        {
          src: "/assets/sauna-3.jpg",
          alt: "Wooden bucket and ladle on a sauna bench",
          position: "center 60%",
        },
      ],
    },
  ],
  faq: [
    {
      q: "What are the check-in and check-out times?",
      a: "Check-in is from 14:00, check-out is until 11:00. If the cottage is free, we can arrange an early check-in or a late check-out.",
    },
    {
      q: "How do I book a cottage?",
      a: "A booking requires a prepayment of UAH 2,000 for each night of your stay. Once we receive the prepayment, the booking is confirmed.",
    },
    {
      q: "Can I invite guests who will not stay overnight?",
      a: "Yes, during your stay you can invite friends or family who will not stay overnight. Each additional guest is charged UAH 500, regardless of how long they stay.",
    },
    {
      q: "Can I bring pets?",
      a: "Yes, we are pet-friendly! Hutir Solonets welcomes guests with four-legged friends weighing up to 5 kg. The pet fee is UAH 300.\n\nPlease help keep the cottages and grounds clean. Pets are not allowed in the pools.",
    },
    {
      q: "Can I cancel a booking and get my prepayment back?",
      a: "Yes, the refund depends on when you cancel:\n\n• 14 or more days before check-in — we refund 90% of the prepayment.\n• 7–13 days before — 50% of the prepayment.\n• Less than 7 days before — the prepayment is non-refundable.\n\nBooking dates can be changed no later than 10 days before check-in. Separate terms apply to holidays and New Year.",
    },
  ],
  offers: [
    {
      title: "Deals",
      items: [
        {
          tag: "On now",
          title: "−UAH 1,000 for two nights or more",
          text: "Book a cottage for two nights or more and we will take UAH 1,000 off the price.",
          shot: "autumn forest by the cottage",
          cta: "Book now",
          cert: false,
        },
        {
          tag: "Sunday — Thursday",
          title: "Weekdays in the forest",
          text: "15% off weekday stays. Quieter pools, more forest for you.",
          shot: "empty pool in the morning",
          cta: "Book now",
          cert: false,
        },
      ],
    },
    {
      title: "Seasonal offers",
      items: [
        {
          tag: "October — November",
          title: "Autumn in the Carpathians",
          text: "Forest walks, mushrooms, the hot tub at sunset and long evenings on the terrace.",
          shot: "golden leaves, forest path",
          cta: "Book now",
          cert: false,
        },
        {
          tag: "30 December — 2 January",
          title: "New Year in the forest",
          text: "Ring in the new year in a warm cottage among snow-covered spruces. Bookings are already open.",
          shot: "cottage in the evening, fairy lights",
          cta: "Book now",
          cert: false,
        },
      ],
    },
    {
      title: "Gift certificates",
      items: [
        {
          tag: "UAH 14,000",
          title: "A night at the hutir",
          text: "A certificate for one night in a cottage for a group of up to 12 guests. Valid for one year from purchase.",
          shot: "certificate in a kraft envelope",
          cta: "Order a certificate",
          cert: true,
        },
        {
          tag: "From UAH 3,000",
          title: "Gift amount certificate",
          text: "You choose the amount, the recipient chooses the dates and the cottage. It can be used in parts.",
          shot: "card on a wooden table",
          cta: "Order a certificate",
          cert: true,
        },
      ],
    },
  ],
  planAmenities: [
    "Indoor pool",
    "Indoor pool · jacuzzi",
    "Outdoor pool",
    "Hot tub",
    "Playground",
    "Parking",
    "Restaurant · coming soon",
    "Parking",
    "Sports ground",
  ],
  homeCottageDots: ["Kitchen", "Terrace", "Barbecue", "Mountain view"],
  homeSpaDots: ["Indoor pools", "Outdoor pool", "Jacuzzi", "Hot tub"],
  legal: {
    privacy: {
      title: "Privacy Policy",
      tab: "Privacy",
      lead: "We take care of your data. Here we explain what data we collect, why, and how you can manage it.",
      items: [
        [
          "Who processes the data",
          "The data controller is sole proprietor Kristina Viktorivna Martyniuk (tax ID 3485602360), Hutir Solonets complex, Solonytska St., Myhove village. Contact for data questions: +38 050 743 77 72.",
        ],
        [
          "What data we collect",
          "The name, phone number, check-in and check-out dates, number of guests and comment you leave in our forms. Automatically — technical data: IP address, device and browser type, pages viewed.",
        ],
        [
          "Why",
          "To process your request and confirm the booking by phone, to improve the website and, with your consent, to show relevant ads on Facebook and Instagram.",
        ],
        [
          "Meta Pixel",
          "With your consent, the website uses Meta Pixel by Meta Platforms Ireland Ltd. It records page visits and request submissions so we can measure ad performance. Meta processes this data under its own privacy policy.",
        ],
        [
          "Legal basis",
          "Your consent (request forms, analytics and advertising cookies) and steps taken before entering into an accommodation contract — under the Law of Ukraine “On Personal Data Protection” and the GDPR.",
        ],
        [
          "Retention period",
          "We keep request data for up to 3 years after your last visit, and analytics and advertising cookies for up to 180 days.",
        ],
        [
          "Who we share it with",
          "We do not sell data to third parties. Only our administrators and the services that run the website and ads (hosting, Meta) have access.",
        ],
        [
          "Your rights",
          "You can find out what data we hold, correct or delete it, withdraw your consent at any time, or file a complaint with the Ukrainian Parliament Commissioner for Human Rights. Call us at +38 050 743 77 72.",
        ],
      ],
    },
    cookies: {
      title: "Cookie Policy",
      tab: "Cookies",
      lead: "Cookies are small files that a website stores in your browser. We use analytics and advertising cookies only with your consent.",
      items: [
        [
          "Necessary",
          "They remember your cookie choice and site language. The site will not work properly without them, so they are always active.",
        ],
        [
          "Analytics",
          "They help us understand which pages are most useful and make the site more convenient. The data is anonymised.",
        ],
        [
          "Advertising (Meta Pixel)",
          "_fbp and _fbc from Meta — to measure ads on Facebook and Instagram and show offers to people who have already shown interest in the hutir. They last up to 90 days.",
        ],
        [
          "How to change your choice",
          "Click “Cookie settings” at the bottom of the site or clear cookies in your browser settings.",
        ],
      ],
    },
    terms: {
      title: "House Rules and Booking Terms",
      tab: "Booking terms",
      lead: "A summary of the house rules of Hutir Solonets. The full rules are published in Ukrainian, and the Ukrainian version is the binding one — you can download it below.",
      items: [
        [
          "Booking and prepayment",
          "A request on the website is not a final booking. A booking is confirmed once we have confirmed it in writing and received the prepayment, which is due within two banking days of receiving the payment details. The full price is paid no later than the day of arrival.",
        ],
        [
          "Cancellation",
          "90% of the prepayment is refunded if you cancel 14 or more days before check-in, 50% if you cancel 7–13 days before. Less than 7 days before, or if you do not arrive, the prepayment is non-refundable.",
        ],
        [
          "Changing dates",
          "Dates can be moved on a written request made at least 10 days before check-in, if the cottage is free on the new dates. The prepayment is carried over for one year.",
        ],
        [
          "Check-in and check-out",
          "Check-in is from 14:00, check-out is until 11:00. Every guest needs an identity document. Early check-in and late check-out cost 50–100% of a night, depending on the time.",
        ],
        [
          "Children",
          "Children under 5 stay free when they share a bed with their parents. Guests under 18 stay only with an adult who is responsible for them.",
        ],
        [
          "Visitors",
          "Day visitors are agreed with the administration in advance and cost UAH 800 per person, pools included. They leave by 21:00.",
        ],
        [
          "Pets",
          "Pets are welcome only with prior written consent of the administration, for an extra fee. They are not allowed in the pool areas.",
        ],
        [
          "Quiet hours and safety",
          "Quiet hours are from 22:00 to 08:00. Smoking is allowed only in designated areas. Fireworks and drones need prior approval. Breaking the rules may lead to the penalties set out in Appendix 4.",
        ],
      ],
    },
  },
};
