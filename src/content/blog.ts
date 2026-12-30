import type { Locale } from "@/locales/config";

export type BlogSection = {
  readonly h?: string;
  readonly p: readonly string[];
};

export type BlogText = {
  readonly title: string;
  readonly excerpt: string;
  readonly body: readonly BlogSection[];
};

export type BlogPost = {
  readonly slug: string;
  readonly date: string;
  readonly cover: string;
} & Readonly<Record<Locale, BlogText>>;

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "carpathians-with-friends-cottage",
    date: "2026-12-28",
    cover: "/assets/cottage-5-dining-3.jpg",
    uk: {
      title: "Відпочинок у Карпатах компанією друзів: як усе організувати",
      excerpt:
        "Відпочинок у Карпатах компанією друзів: як обрати котедж, поділити витрати, спланувати їжу, розваги й вечори в SPA, щоб поїздка вдалася всім.",
      body: [
        {
          p: [
            "Відпочинок у Карпатах компанією друзів — це коли всі нарешті збираються разом: без робочих чатів, з довгими вечорами за одним столом і ранковою кавою на терасі. Але що більша компанія, то більше дрібниць, які варто домовити заздалегідь: хто де спить, хто що купує, як ділити гроші і що робити, коли половина хоче на схил, а половина — в басейн. Розповідаємо, як організувати поїздку в котедж у Мигове так, щоб організатор теж відпочив.",
          ],
        },
        {
          h: "Скільки вас і який котедж обрати",
          p: [
            "Почніть із точного списку гостей — не «десь десятеро», а поіменно. Від цього залежить, який будинок підійде. На «Хуторі Солонець» котеджі розраховані на 8–14 гостей: котедж 03 — до 8 осіб, котеджі 01 і 02 — до 10, котеджі 05 і 06 — до 12 із п’ятьма спальнями, а котедж 07 — до 14 гостей.",
            "Якщо в компанії кілька пар, рахуйте спальні, а не лише спальні місця: людям, які приїхали відпочити, важливо мати окрему кімнату. Якщо вас більше, ніж уміщає один будинок, можна взяти два котеджі поруч — на одній території їх кілька, тож удень ви разом, а ввечері кожен іде до себе. Детальніше про великі групи — у статті «Котедж у Карпатах для великої компанії на 10–12 осіб».",
          ],
        },
        {
          h: "Дати й бронювання",
          p: [
            "Найпопулярніші дати — новорічні свята, травневі та літні вихідні — розбирають першими, тож для великої компанії бронюйте за кілька тижнів, а на Новий рік — ще раніше. Якщо можете зібратися в будні, буде тихіше на схилах і стежках, а котедж простіше знайти навіть за тиждень.",
            "Оптимальна тривалість — дві-три ночі: перший вечір іде на заселення й знайомство з місцем, другий день — на повноцінний відпочинок, а третій — на неспішний сніданок і дорогу. Заїзд у котедж — з 14:00, виїзд — до 11:00. Заявку можна залишити на сайті без онлайн-оплати: ми перевіримо вільні дати й зателефонуємо, щоб усе підтвердити.",
          ],
        },
        {
          h: "Як поділити витрати без суперечок",
          p: [
            "Котедж орендується повністю, тож вартість будинку зручно ділити порівну на всіх дорослих. За даними сайту, звичайна ціна ночі — від 9 000 грн за котедж 03, 11 000 грн за котеджі 01 і 02 та 16 000 грн за котеджі 05, 06 і 07; на святкові дати діють вищі тарифи, тож актуальну ціну на свої дати уточнюйте під час бронювання. Постільна білизна, рушники й паркінг уже входять у вартість.",
            "Окремо домовтеся про спільний «котел»: продукти, напої, дрова для мангалу, бензин. Найпростіше — один застосунок для спільних витрат або таблиця, куди кожен вносить чеки, а розрахунок — в останній вечір. Розваги на кшталт скіпасу чи прокату кожен оплачує сам, бо не всі катаються однаково.",
          ],
        },
        {
          h: "Їжа: хто готує і що закупити",
          p: [
            "У кожному котеджі повністю обладнана кухня і великий обідній стіл на всю компанію, а біля будинку — тераса з мангалом. Тому найкраще працює простий графік: кожна пара чи двійка друзів відповідає за одну вечерю, а сніданки — спільні й прості.",
            "Складіть список закупів заздалегідь і розподіліть, хто що везе: м’ясо й овочі для мангалу, крупи, сир, хліб, каву, воду. Великі закупи зручніше зробити дорогою в місті, а місцеві смаколики — бринзу, банош, гриби — варто скуштувати на місці; що саме шукати, ми розповіли в статті «Буковинська кухня: що скуштувати в Карпатах». Для святкових дат є окремий план — «Новорічне меню для компанії в котеджі: план на 10–14 людей».",
          ],
        },
        {
          h: "Чим зайнятися разом удень",
          p: [
            "Узимку центр активностей — курорт Мигове. Ціни сезону 2026/27 в різних джерелах відрізняються, тож орієнтовно: за даними molbuk із посиланням на курорт, година катання — 300 грн у будні й 400 грн у вихідні, денний скіпас — 900 і 1100 грн, ковзанка — близько 300 грн на годину разом із ковзанами. Для тих, хто не катається, є тюбінг і прогулянки лісом.",
            "У теплий сезон, за даними karpaty.rocks, у Мигове працюють мотузковий парк, скеледром, квадроцикли, ролердром і кінний клуб. Цілий рік можна пройти коротку стежку на Стіжок, з’їздити до зубрів у Берегомет чи до водоспадів — ідеї зібрано в статтях «Маршрути біля Мигового: короткі походи, нацпарк і водоспади» та «Водоспади Буковини за один день: Сіручок, Сич і Гуки».",
            "Порада організатору: не плануйте все щогодини. Один спільний «великий» вихід на день і вільний час для решти — так ніхто не втомиться від програми.",
          ],
        },
        {
          h: "Вечори: SPA, музика і тиша",
          p: [
            "Вечір компанії найчастіше закінчується у воді. На хуторі два криті басейни працюють щодня з 08:00 до 22:00, є відкритий басейн, джакузі, сауна і чан на дровах. Про чан домовляйтеся заздалегідь — так його встигнуть розтопити саме до вашого часу. А котеджі мають автономне живлення, тож світло, тепло й музика не залежать від графіків відключень.",
            "На хуторі діє тиха година з 23:00 до 08:00. Це не означає, що вечір має закінчитися о 23:00: просто після цієї години гучну музику варто вимкнути, а розмови перенести всередину будинку, щоб не заважати сусідам в інших котеджах.",
            "Якщо приїжджаєте на свято, пам’ятайте про обмеження воєнного стану, який, за указом від 26 жовтня 2026 року, продовжено до 29 січня 2027 року. Феєрверки, салюти й петарди класів F2–F4 заборонені, а бенгальські вогні та хлопавки класу F1 — дозволені. Комендантська година на Буковині, за даними vikna.tv, діє з 01:00 до 04:00 і в новорічну ніч не скасовується — уточнюйте актуальний графік перед поїздкою.",
          ],
        },
        {
          h: "Дорога: одна колона і зручний час",
          p: [
            "Мигове розташоване приблизно за 60 км від Чернівців. Якщо їдете кількома авто, домовтеся про точку збору й одну зупинку на закупи, а виїжджайте так, щоб прибути завидна: гірська дорога взимку вимагає уваги. Паркінг біля котеджу безкоштовний. Маршрути з різних міст — у статті «Як дістатися до Мигового: з Чернівців, Києва, Львова та Івано-Франківська», а що покласти в багажник — у «Що взяти в Карпати взимку: чекліст для сім’ї».",
          ],
        },
        {
          h: "Короткий чекліст організатора",
          p: [
            "Список гостей і кімнат; дати й заявка на котедж; таблиця спільних витрат; графік вечерь і список закупів; один спільний план на кожен день; домовленість про чан; час виїзду й точка збору. Цього достатньо, щоб усе пройшло спокійно.",
            "Залиште заявку з датами й кількістю гостей — ми підберемо котедж для вашої компанії, перевіримо вільні дати й зателефонуємо, щоб підтвердити бронювання.",
          ],
        },
      ],
    },
    en: {
      title: "A Carpathian holiday with friends: how to organise it",
      excerpt:
        "A Carpathian holiday with friends: how to choose a cottage, split the costs, plan meals, activities and spa evenings so the trip works for everyone.",
      body: [
        {
          p: [
            "A Carpathian holiday with friends is when everyone finally gets together: no work chats, long evenings around one table and morning coffee on the terrace. But the bigger the group, the more small things need agreeing in advance: who sleeps where, who buys what, how to split the money and what to do when half the group wants the slopes and the other half the pool. Here is how to organise a cottage trip to Myhove so that the organiser gets a holiday too.",
          ],
        },
        {
          h: "How many of you, and which cottage",
          p: [
            "Start with an exact guest list — not “about ten”, but names. That decides which house will suit you. At Hutir Solonets the cottages sleep 8–14 guests: cottage 03 takes up to 8 people, cottages 01 and 02 up to 10, cottages 05 and 06 up to 12 with five bedrooms, and cottage 07 up to 14 guests.",
            "If the group includes several couples, count bedrooms, not just beds: people who came to rest value a room of their own. If there are more of you than one house holds, you can take two neighbouring cottages — there are several on the same grounds, so you spend the day together and each go home in the evening. More on large groups in “A Carpathian cottage for a large group of 10–12 people”.",
          ],
        },
        {
          h: "Dates and booking",
          p: [
            "The most popular dates — the New Year holidays, May and summer weekends — go first, so for a big group book a few weeks ahead, and even earlier for New Year. If you can get together on weekdays, the slopes and trails are quieter and a cottage is easier to find even a week before.",
            "Two or three nights is ideal: the first evening goes on settling in and getting to know the place, the second day on a proper rest and the third on a slow breakfast and the drive home. Check-in is from 14:00 and check-out by 11:00. You can leave a request on the website with no online payment: we will check the free dates and call you to confirm everything.",
          ],
        },
        {
          h: "Splitting the costs without arguments",
          p: [
            "The whole cottage is rented, so the price of the house is easy to split equally between all the adults. According to the website, the regular nightly rate starts at 9,000 UAH for cottage 03, 11,000 UAH for cottages 01 and 02 and 16,000 UAH for cottages 05, 06 and 07; holiday dates have higher rates, so check the current price for your dates when you book. Bed linen, towels and parking are included in the price.",
            "Agree separately on a shared kitty: groceries, drinks, wood for the barbecue, fuel. The simplest way is a shared-expenses app or a spreadsheet where everyone adds their receipts, settled on the last evening. Activities such as ski passes or rentals are best paid individually, since not everyone skis the same amount.",
          ],
        },
        {
          h: "Food: who cooks and what to buy",
          p: [
            "Every cottage has a fully equipped kitchen and a large dining table for the whole group, and outside there is a terrace with a barbecue. So a simple rota works best: each couple or pair of friends is in charge of one dinner, while breakfasts are shared and simple.",
            "Make a shopping list in advance and agree who brings what: meat and vegetables for the barbecue, grains, cheese, bread, coffee, water. Big shopping is easier in town on the way, while local treats — brynza cheese, banosh, mushrooms — are worth trying on the spot; what to look for is in “Bukovynian cuisine: what to try in the Carpathians”. For the festive season there is a separate plan: “A New Year menu for a group in a cottage: a plan for 10–14”.",
          ],
        },
        {
          h: "What to do together by day",
          p: [
            "In winter the centre of activity is Myhove ski resort. Prices for 2026/27 differ between sources, so these are indicative: according to molbuk, citing the resort, an hour of skiing costs 300 UAH on weekdays and 400 UAH at weekends, a day pass 900 and 1,100 UAH, and the ice rink about 300 UAH an hour including skates. Those who do not ski can go tubing or walk in the forest.",
            "In the warm season, according to karpaty.rocks, Myhove has a rope park, a climbing wall, quad bikes, a roller rink and a riding club. All year round you can walk the short trail up Stizhok or drive out to the bison in Berehomet or to the waterfalls — ideas are collected in “Trails near Myhove: short hikes, a national park and waterfalls” and “Bukovyna waterfalls in one day: Siruchok, Sych and the Huks”.",
            "A tip for the organiser: do not schedule every hour. One shared “big” outing a day and free time for the rest means nobody gets tired of the programme.",
          ],
        },
        {
          h: "Evenings: spa, music and quiet",
          p: [
            "A group evening usually ends in the water. Hutir Solonets has two indoor pools open daily from 08:00 to 22:00, an outdoor pool, a jacuzzi, a sauna and a wood-fired hot tub. Arrange the hot tub in advance so it is heated just in time for you. The cottages have their own power supply, so light, heat and music do not depend on outage schedules.",
            "Quiet hours at the farmstead run from 23:00 to 08:00. That does not mean the evening has to end at 23:00: after that time just turn the loud music off and move the conversation indoors so as not to disturb neighbours in the other cottages.",
            "If you are coming for a holiday, remember the martial law restrictions; by a decree of 26 October 2026, martial law has been extended to 29 January 2027. Fireworks, salutes and firecrackers of classes F2–F4 are banned, while sparklers and party poppers of class F1 are allowed. The curfew in Bukovyna, according to vikna.tv, runs from 01:00 to 04:00 and is not lifted on New Year’s Eve — check the current schedule before you go.",
          ],
        },
        {
          h: "The drive: one convoy, sensible timing",
          p: [
            "Myhove is about 60 km from Chernivtsi. If you are travelling in several cars, agree on a meeting point and a single stop for shopping, and set off so you arrive in daylight: a mountain road in winter needs attention. Parking by the cottage is free. Routes from different cities are in “How to get to Myhove from Chernivtsi, Kyiv, Lviv and Ivano-Frankivsk”, and what to pack is in “What to pack for the Carpathians in winter: a family checklist”.",
          ],
        },
        {
          h: "A short checklist for the organiser",
          p: [
            "Guest list and rooms; dates and a cottage request; a shared-expenses sheet; a dinner rota and shopping list; one shared plan per day; the hot tub booked; departure time and meeting point. That is enough for everything to go smoothly.",
            "Leave a request with your dates and number of guests — we will find a cottage for your group, check availability and call you to confirm the booking.",
          ],
        },
      ],
    },
  },
  {
    slug: "bukovyna-souvenirs",
    date: "2026-12-28",
    cover: "/assets/cottage-6-living.jpg",
    uk: {
      title: "Що привезти з Буковини: сувеніри, ремесла й смаколики",
      excerpt:
        "Що привезти з Буковини: ліжники, різьблене дерево, чорнодимлена кераміка, вишивка, бринза й мед. Де купити в Чернівцях і як обрати справжнє.",
      body: [
        {
          p: [
            "Що привезти з Буковини, щоб це не був черговий магніт? Найкращі сувеніри з Карпат — речі, якими користуються: теплий вовняний ліжник, різьблена дерев’яна скринька, глечик, сир чи мед, що пахне горами. Зібрали, на що звернути увагу, де шукати місцеві вироби поблизу Мигового і в Чернівцях і як довезти смаколики додому в доброму стані.",
          ],
        },
        {
          h: "Ліжник — тепло на роки",
          p: [
            "Ліжник — це вовняна ковдра, яку тчуть на верстаті, а потім валяють у воді. Як пише Ukrinform, процес має понад двадцять етапів: стрижка, запарювання, сушіння, чесання, прядіння, фарбування й ткацтво. Готовий виріб опускають у «валило» — дерев’яну діжу, куди з силою б’є гірська вода. За даними Ukrainer, ліжник проводить там від трьох до восьми годин і стає щільнішим та пухнастішим.",
            "Найвідоміший осередок ліжникарства — гуцульське село Яворів на Прикарпатті, де, за словами місцевих майстрів у 2020 році, цим ремеслом регулярно займаються близько двохсот людей. Ліжники трапляються й у буковинських сувенірних крамницях. Справжній виріб важкий, пружний на дотик і трохи «кусючий» — так і має бути з натуральною вовною. Барви бувають і анілінові, і природні — з кори дуба, цибулі чи горобини.",
          ],
        },
        {
          h: "Різьблене дерево і вижницька школа",
          p: [
            "Вижниця, приблизно за 26 км від Мигового, — один із центрів художніх ремесел Буковини. Тут працює Вижницький фаховий коледж мистецтв та дизайну імені Василя Шкрібляка, де, за даними osvita.ua, навчають художньої обробки дерева й металу, ковальства, ткацтва та вишивки.",
            "З дерева варто шукати різьблені скриньки, тарелі, хрестики, ложки й дерев’яні іграшки. Добрий виріб видно з деталей: орнамент вирізаний чітко, без задирок, а дерево покрите воском чи олією, а не товстим шаром лаку. Сопілка чи дерев’яна іграшка — чудовий подарунок дітям.",
          ],
        },
        {
          h: "Чорнодимлена кераміка з Кобольчина",
          p: [
            "На півночі Чернівецької області, у селі Кобольчин Сокирянської громади, зберігся рідкісний промисел — чорнодимлена кераміка. За даними Ukrinform, чорного кольору досягають без фарб: коли посуд розпечений до червоного, майстри закривають димар печі, і дим робить глину темною. Посуд випалюють при температурі до 1000 °C, а в селі діє музей гончарства з понад тисячею експонатів.",
            "Кобольчин далеко від Мигового, тож їхати туди спеціально з карпатського відпочинку незручно. Але глечики й горнятка в такій техніці часом трапляються в крамницях і на ярмарках — питайте, хто майстер і звідки виріб.",
          ],
        },
        {
          h: "Вишивка, бісер і мотанки",
          p: [
            "Буковинська вишивка — ще один упізнаваний сувенір: вишиванки, рушники, серветки. Поруч із нею — вироби з бісеру: ґердани, браслети, прикраси для волосся, а також ляльки-мотанки. Купуючи вишиванку, перевірте виворіт: у ручній роботі він акуратний, нитки закріплені без вузлів, а візерунок трохи «живий», не ідеально машинний.",
          ],
        },
        {
          h: "Смаколики: бринза, мед і трав’яні чаї",
          p: [
            "Найпопулярніший їстівний сувенір із Карпат — сир. Бринза, будз, вурда — про кожен ми розповіли в статті «Буковинська кухня: що скуштувати в Карпатах». Бринзу краще купувати в останній день поїздки й везти в сумці-холодильнику: солона бринза переносить дорогу добре, але в теплі довго не стоїть.",
            "Карпатський мед, трав’яні чаї з гірських трав, сушені гриби, варення з ягід — усе це легко довезти навіть у ручній поклажі, якщо спакувати в щільні банки чи пакети. Сушені білі гриби — подарунок, який оцінить кожен, хто готує.",
          ],
        },
        {
          h: "Де купувати поблизу і в Чернівцях",
          p: [
            "Поблизу Мигового місцеві продукти найпростіше знайти на агропродовольчих ринках у Вижниці й Путилі: тут торгують сиром, медом і городиною. У Чернівцях великий вибір продуктів — на Калинівському ринку.",
            "Для сувенірів у Чернівцях, за даними міського туристичного порталу travel.chernivtsi.ua, працює крамниця «Буковинський» на вулиці Гоголя, 13, поруч із пішохідною вулицею Ольги Кобилянської. Власники співпрацюють із місцевими виробниками: тут є кераміка, вироби з бісеру, прикраси, мотанки, листівки, свічки, а також місцеві смаколики, чай, мед і солодощі. Зручно заїхати дорогою додому, якщо ви, як і більшість гостей, їдете через Чернівці.",
          ],
        },
        {
          h: "Невеликі подарунки для колег і друзів",
          p: [
            "Не кожному потрібен ліжник, а привезти щось хочеться всім. Для невеликих подарунків добре підходять вовняні шкарпетки й рукавиці, дерев’яні ложки чи підставки, свічки, листівки з видами Чернівців, баночка меду або пакетик трав’яного чаю. Такі речі легкі, не б’ються в дорозі й однаково приємні і колегам, і рідним.",
            "Зручна ідея для компанії — домовитися про один спільний подарунок кожній родині: наприклад, мед і чай в одному пакеті з листівкою, яку підписали всі, хто був у поїздці. А дітям найбільше подобаються дерев’яні іграшки, сопілки й ляльки-мотанки, які можна зробити власноруч на майстер-класі, якщо такий трапиться дорогою.",
          ],
        },
        {
          h: "Як обрати справжнє і не переплатити",
          p: [
            "Питайте, хто зробив виріб: майстри й продавці, які працюють із ними, охоче розповідають історію речі. Ціни на ручну роботу орієнтовно вищі, ніж на фабричні вироби, і це нормально: ліжник чи різьблена скринька — це дні роботи. Будьте обережні з дуже дешевими «гуцульськими» речами без жодної інформації про походження.",
            "І пам’ятайте: найцінніший сувенір — фото й спогади. Про те, звідки походить назва нашого урочища, читайте в статті «Урочище Солонець у Мигове: історія місця і солоного джерела», а маршрут для поїздки на ринки й водоспади підкаже «Мигове на один день із Чернівців: що встигнути».",
          ],
        },
        {
          h: "Відпочинок, після якого є що привезти",
          p: [
            "Найкраще поєднати пошуки сувенірів із неспішним відпочинком: зранку — поїздка до Вижниці чи прогулянка лісом, а ввечері — криті басейни, джакузі та чан на дровах на «Хуторі Солонець». Котеджі на 8–14 гостей мають обладнану кухню, тож куплені на ринку бринзу й гриби можна одразу приготувати на всю компанію.",
            "Залиште заявку з датами й кількістю гостей — ми перевіримо вільні котеджі й зателефонуємо, щоб підтвердити бронювання.",
          ],
        },
      ],
    },
    en: {
      title: "What to bring back from Bukovyna: souvenirs, crafts and treats",
      excerpt:
        "What to bring back from Bukovyna: lizhnyk blankets, carved wood, black pottery, embroidery, brynza and honey — and where to buy the real thing.",
      body: [
        {
          p: [
            "What to bring back from Bukovyna that is not just another fridge magnet? The best souvenirs from the Carpathians are things you actually use: a warm woollen lizhnyk blanket, a carved wooden box, a clay jug, cheese or honey that smells of the mountains. Here is what to look out for, where to find local goods near Myhove and in Chernivtsi, and how to get the treats home in good shape.",
          ],
        },
        {
          h: "The lizhnyk: warmth for years",
          p: [
            "A lizhnyk is a woollen blanket woven on a loom and then fulled in water. According to Ukrinform, the process has more than twenty stages: shearing, steaming, drying, combing, spinning, dyeing and weaving. The finished blanket goes into a “valylo” — a wooden tub into which mountain water pours with force. According to Ukrainer, a lizhnyk spends three to eight hours there and comes out thicker and fluffier.",
            "The best-known centre of lizhnyk weaving is the Hutsul village of Yavoriv in the Prykarpattia region, where, according to local masters in 2020, about two hundred people practise the craft regularly. Lizhnyks also turn up in Bukovynian souvenir shops. A genuine one is heavy, springy to the touch and slightly scratchy — just as natural wool should be. The colours may be aniline or natural, from oak bark, onion skins or rowan.",
          ],
        },
        {
          h: "Carved wood and the Vyzhnytsia school",
          p: [
            "Vyzhnytsia, about 26 km from Myhove, is one of the centres of Bukovynian crafts. It is home to the Vasyl Shkribliak Vyzhnytsia College of Arts and Design, which, according to osvita.ua, teaches artistic woodwork and metalwork, blacksmithing, weaving and embroidery.",
            "In wood, look for carved boxes, plates, crosses, spoons and wooden toys. A good piece shows in the details: the ornament is cut cleanly without splinters, and the wood is finished with wax or oil rather than a thick layer of varnish. A sopilka flute or a wooden toy makes a great present for children.",
          ],
        },
        {
          h: "Black-smoked pottery from Kobolchyn",
          p: [
            "In the north of Chernivtsi oblast, in the village of Kobolchyn in the Sokyriany community, a rare craft survives: black-smoked pottery. According to Ukrinform, the black colour comes without any paint: when the ware is red-hot, the potters close the kiln chimney and the smoke darkens the clay. The pieces are fired at up to 1,000 °C, and the village has a pottery museum with more than a thousand exhibits.",
            "Kobolchyn is far from Myhove, so a special trip there from a mountain holiday is not practical. But jugs and mugs in this technique sometimes appear in shops and at fairs — ask who made a piece and where it comes from.",
          ],
        },
        {
          h: "Embroidery, beadwork and motanka dolls",
          p: [
            "Bukovynian embroidery is another recognisable souvenir: vyshyvanka shirts, ritual towels, napkins. Alongside it you will find beadwork — gerdan necklaces, bracelets, hair ornaments — as well as motanka rag dolls. When buying a vyshyvanka, check the reverse side: in handwork it is neat, the threads are secured without knots, and the pattern looks slightly “alive” rather than machine-perfect.",
          ],
        },
        {
          h: "Treats: brynza, honey and herbal teas",
          p: [
            "The most popular edible souvenir from the Carpathians is cheese. Brynza, budz, vurda — we describe each in “Bukovynian cuisine: what to try in the Carpathians”. Buy brynza on the last day of your trip and carry it in a cool bag: salty brynza travels well, but it does not keep long in the warm.",
            "Carpathian honey, mountain herb teas, dried mushrooms and berry jam are easy to take home even in hand luggage if packed in sturdy jars or bags. Dried porcini make a present that anyone who cooks will appreciate.",
          ],
        },
        {
          h: "Where to buy nearby and in Chernivtsi",
          p: [
            "Near Myhove, the easiest place to find local produce is the farmers’ markets in Vyzhnytsia and Putyla, where cheese, honey and vegetables are sold. In Chernivtsi there is a wide choice of produce at Kalynivskyi Market.",
            "For souvenirs in Chernivtsi, the city tourism portal travel.chernivtsi.ua recommends the Bukovynskyi shop at 13 Gogol Street, next to the pedestrian Olha Kobylianska Street. Its owners work with local producers: you will find ceramics, beadwork, jewellery, motanka dolls, postcards and candles, as well as local delicacies, tea, honey and sweets. It is an easy stop on the way home if, like most guests, you travel via Chernivtsi.",
          ],
        },
        {
          h: "Small gifts for colleagues and friends",
          p: [
            "Not everyone needs a lizhnyk, but everyone would like something. Woollen socks and mittens, wooden spoons or coasters, candles, postcards of Chernivtsi, a jar of honey or a pouch of herbal tea all make good small gifts. They are light, do not break on the road and please colleagues and family alike.",
            "A handy idea for a group is to agree on one shared present per family: honey and tea in one bag with a postcard signed by everyone on the trip. Children love wooden toys, sopilka flutes and motanka dolls most of all — especially ones they make themselves at a workshop, if you come across one on the way.",
          ],
        },
        {
          h: "How to spot the real thing and not overpay",
          p: [
            "Ask who made the piece: craftspeople and the sellers who work with them are happy to tell its story. Handmade goods are generally pricier than factory ones, and that is fair: a lizhnyk or a carved box represents days of work. Be wary of very cheap “Hutsul” items with no information at all about where they come from.",
            "And remember: the most precious souvenir is photos and memories. For the story behind the name of our tract, read “The Solonets tract in Myhove: the story of a salty spring”, and for a route that takes in markets and waterfalls, see “A day trip to Myhove from Chernivtsi: what to fit in”.",
          ],
        },
        {
          h: "A holiday with something to bring home",
          p: [
            "Souvenir hunting works best combined with an unhurried break: a morning trip to Vyzhnytsia or a walk in the forest, and in the evening the indoor pools, jacuzzi and wood-fired hot tub at Hutir Solonets. The cottages sleep 8–14 guests and have an equipped kitchen, so the brynza and mushrooms you bought at the market can go straight into dinner for the whole group.",
            "Leave a request with your dates and number of guests — we will check which cottages are free and call you to confirm the booking.",
          ],
        },
      ],
    },
  },
  {
    slug: "winter-photo-walk-myhove",
    date: "2026-12-28",
    cover: "/assets/cottage-2-exterior.jpg",
    uk: {
      title: "Зимова фотопрогулянка біля Мигового: де знімати сніжні Карпати",
      excerpt:
        "Зимова фотопрогулянка біля Мигового: найкращі стежки для фото, коли світло найгарніше, як знімати сніг і берегти камеру й телефон на морозі.",
      body: [
        {
          p: [
            "Зимова фотопрогулянка біля Мигового — гарний привід вийти з теплого котеджу ще до сніданку. Засніжені смереки, дим із комина, гори в м’якому рожевому світлі — сніжні Карпати фотогенічні навіть на телефон. Розповідаємо, куди піти з камерою, коли світло найкраще, як правильно знімати сніг і що зробити, щоб техніка не підвела на морозі.",
          ],
        },
        {
          h: "Коли світло найгарніше",
          p: [
            "Узимку не треба вставати о четвертій ранку, щоб зловити схід сонця. За даними sunrisesunset.io для Чернівців, наприкінці грудня сонце сходить близько 08:02, а заходить близько 16:32; громадянські сутінки закінчуються приблизно о 17:08. У середині січня схід — близько 07:58, захід — близько 16:53, а в середині лютого — 07:20 і 17:41. У Мигове час майже такий самий, лише з поправкою на гори: сонце з’являється з-за схилів трохи пізніше і ховається трохи раніше.",
            "Найкращі кадри — у першу годину після сходу й останню перед заходом, коли тіні довгі, а сніг набуває теплих відтінків. «Синя година» після заходу сонця — час для фото засвічених вікон котеджів і вогнів на схилі. А похмурий день теж не втрачений: туман у долинах і сніг на гілках у розсіяному світлі дають тихі, графічні кадри.",
          ],
        },
        {
          h: "Стежка «Стіжок»: панорама над селом",
          p: [
            "Найкоротший шлях до краєвидів — пізнавальна стежка «Стіжок» Вижницького національного парку. За даними karpaty.rocks, вона має довжину 3,5 км, набір висоти — 329 м, перепад — від 466 до 793 м, а пройти її можна приблизно за півтори години; маркування — чорне. Зверху відкривається вид на Мигове й довколишні хребти.",
            "Узимку закладайте вдвічі більше часу: у снігу йти повільніше, а зупинки для фото забирають свої хвилини. Виходьте так, щоб повернутися засвітла.",
          ],
        },
        {
          h: "«До вартових Недеї»: камені на Малому Стіжку",
          p: [
            "Стежка «До вартових Недеї» довша — 5,5 км із набором 404 м, перепад висот від 600 до 857 м, орієнтовно 2,5 години ходу, жовте маркування. Вона веде на Малий Стіжок (782 м) до створеного у 2024 році музею просто неба: піщаникові мегаліти з сонячними знаками й петрогліфами під снігом виглядають особливо виразно, а з висоти відкриваються краєвиди. Це гарний маршрут на пів дня для тих, хто вже трохи ходив у гори.",
          ],
        },
        {
          h: "«Слідами графа Василька» і дерев’яна церква",
          p: [
            "Для неспішної прогулянки з дітьми чи старшими підійде стежка «Слідами графа Василька»: за даними karpaty.rocks, 3,3 км, набір лише 112 м і близько години ходу, маркування зелене. Засніжений ліс, сліди звірів на снігу, сонячні промені крізь смереки — сюжетів вистачить.",
            "У самому селі, приблизно за 3 км від центру, стоїть дерев’яна церква Святого Іоанна Сучавського — гарний кадр у будь-яку погоду, особливо коли дах укритий снігом. Під час фотографування поводьтеся тактовно, особливо якщо йде служба.",
          ],
        },
        {
          h: "Схил увечері і вогні курорту",
          p: [
            "Курорт Мигове розташований біля підніжжя гір Мала Кічера і Стіжок, а схили мають освітлення для вечірнього катання. Вогні траси й силуети лижників на тлі темного лісу — красивий кадр, який варто зняти зі штатива чи спершись камерою на поручень. Графік вечірнього катання в різних джерелах відрізняється, тож уточнюйте його на місці.",
            "Ще кілька ідей поруч: замерзлі водоспади (про них — у статті «Водоспади Буковини за один день: Сіручок, Сич і Гуки») і зубри в Берегометі — «Вижницький нацпарк і зубри в Берегометі: що побачити».",
          ],
        },
        {
          h: "Як знімати сніг, щоб він був білим",
          p: [
            "Автоматика камери «не знає», що перед нею сніг, і робить його сірим. Порада співзасновника 500px, опублікована Lifehacker, — підняти експокорекцію на +0,3…+0,7 EV. На телефоні те саме: торкніться екрана й злегка потягніть повзунок яскравості вгору.",
            "Щоб пластівці під час снігопаду виглядали великими, тією ж порадою радять довгий об’єктив від 70 мм, діафрагму f/4,5–6,3 і витримку не довшу за 1/400 с. А для портретів друзів на снігу ставайте так, щоб сонце світило збоку: так з’явиться об’єм і не буде мружених очей.",
          ],
        },
        {
          h: "Камера й телефон на морозі",
          p: [
            "Холод «з’їдає» заряд: за тим самим джерелом, на морозі акумулятора вистачає на 50–70 % менше кадрів. Беріть запасні батареї й тримайте їх і телефон у внутрішній кишені, ближче до тіла, а павербанк — у рюкзаку.",
            "Найбільша небезпека — конденсат. Перед тим як зайти в тепле приміщення, закрийте об’єктив кришкою і покладіть камеру в сумку чи щільний пакет, а дістаньте, коли вона нагріється до кімнатної температури. Якщо камера намокла від снігу, не тріть її, а загорніть у суху тканину й дайте висохнути. Для зйомки візьміть рукавиці з тонкими кінчиками пальців, щоб натискати кнопки й екран.",
          ],
        },
        {
          h: "Безпека і повернення в тепло",
          p: [
            "Виходьте вдень, вдягайтеся шарами, беріть термос і заряджений телефон, а близьким кажіть, куди йдете. Великі вершини на кшталт Магури й Лунгула взимку краще лишити досвідченим групам — про це в статті «Вершини біля Мигового: похід на Магуру і Лунгул». Що взяти з собою, підкаже «Що взяти в Карпати взимку: чекліст для сім’ї».",
            "А після прогулянки — тепло: на «Хуторі Солонець» два криті басейни працюють щодня з 08:00 до 22:00, а ще є джакузі, сауна і чан на дровах просто неба. Чан у снігу з парою над водою — теж прекрасний кадр. Діліться фото з відпочинку й відзначайте @hutir_solonets в Instagram.",
            "Залиште заявку з датами й кількістю гостей — ми перевіримо вільні котеджі й зателефонуємо, щоб підтвердити бронювання.",
          ],
        },
      ],
    },
    en: {
      title: "A winter photo walk near Myhove: shooting the snowy Carpathians",
      excerpt:
        "A winter photo walk near Myhove: the best trails for photos, when the light is best, how to shoot snow and protect your camera and phone in the frost.",
      body: [
        {
          p: [
            "A winter photo walk near Myhove is a good reason to leave your warm cottage before breakfast. Snow-covered spruces, smoke from a chimney, mountains in soft pink light — the snowy Carpathians are photogenic even on a phone. Here is where to go with a camera, when the light is best, how to shoot snow properly and how to keep your gear working in the frost.",
          ],
        },
        {
          h: "When the light is best",
          p: [
            "In winter you do not need to get up at four in the morning to catch the sunrise. According to sunrisesunset.io for Chernivtsi, in late December the sun rises at about 08:02 and sets at about 16:32, with civil twilight ending around 17:08. In mid-January sunrise is about 07:58 and sunset about 16:53, and in mid-February 07:20 and 17:41. Myhove keeps almost the same times, just adjusted for the mountains: the sun appears from behind the slopes a little later and disappears a little earlier.",
            "The best shots come in the first hour after sunrise and the last hour before sunset, when shadows are long and the snow takes on warm tones. The “blue hour” after sunset is the time for lit cottage windows and lights on the slope. A grey day is not lost either: valley fog and snow on branches in diffused light make quiet, graphic pictures.",
          ],
        },
        {
          h: "The Stizhok trail: a panorama over the village",
          p: [
            "The shortest way to the views is the Stizhok nature trail of Vyzhnytsia National Park. According to karpaty.rocks, it is 3.5 km long with 329 m of ascent, running from 466 to 793 m, and takes about an hour and a half; it is marked in black. From the top you look out over Myhove and the surrounding ridges.",
            "In winter allow twice as long: walking in snow is slower and photo stops take their own minutes. Set off so you are back in daylight.",
          ],
        },
        {
          h: "“To the Guardians of Nedeia”: stones on Malyi Stizhok",
          p: [
            "The “To the Guardians of Nedeia” trail is longer — 5.5 km with 404 m of ascent, from 600 to 857 m, about 2.5 hours of walking, marked in yellow. It leads up Malyi Stizhok (782 m) to an open-air museum created in 2024: sandstone megaliths with solar signs and petroglyphs look especially striking under snow, and the height opens up wide views. It is a good half-day route for those with a little hiking experience.",
          ],
        },
        {
          h: "“In the Footsteps of Count Wassilko” and a wooden church",
          p: [
            "For a gentle walk with children or older relatives, try the “In the Footsteps of Count Wassilko” trail: according to karpaty.rocks, it is 3.3 km with only 112 m of ascent and about an hour of walking, marked in green. Snowy forest, animal tracks and sunbeams through the spruces give plenty to shoot.",
            "In the village itself, about 3 km from the centre, stands the wooden Church of St John of Suceava — a fine shot in any weather, especially when its roof is covered in snow. Be considerate when taking photos, particularly during a service.",
          ],
        },
        {
          h: "The slope at night and the resort lights",
          p: [
            "Myhove resort lies at the foot of Mala Kichera and Stizhok, and the slopes are lit for evening skiing. Floodlit runs and skiers silhouetted against the dark forest make a beautiful shot — use a tripod or rest the camera on a railing. The evening skiing schedule differs between sources, so check it on site.",
            "A few more ideas nearby: frozen waterfalls (see “Bukovyna waterfalls in one day: Siruchok, Sych and the Huks”) and the bison in Berehomet — “Vyzhnytsia National Park and the bison of Berehomet”.",
          ],
        },
        {
          h: "How to keep snow white",
          p: [
            "A camera’s metering “does not know” it is looking at snow and turns it grey. A tip from a co-founder of 500px, published by Lifehacker, is to raise exposure compensation by +0.3 to +0.7 EV. On a phone it is the same: tap the screen and slide the brightness control up a little.",
            "To make falling snowflakes look big, the same tips suggest a lens of 70 mm or longer, an aperture of f/4.5–6.3 and a shutter speed of 1/400 s or faster. For portraits of friends in the snow, stand so the sun is to the side: you get depth and nobody squints.",
          ],
        },
        {
          h: "Camera and phone in the frost",
          p: [
            "Cold eats battery: according to the same source, a battery gives 50–70% fewer shots in frost. Carry spares and keep them and your phone in an inside pocket close to your body, with a power bank in your backpack.",
            "The biggest danger is condensation. Before going into a warm room, put the lens cap on and place the camera in a bag or a sealed plastic bag, and take it out once it has warmed to room temperature. If the camera gets wet from snow, do not rub it; wrap it in a dry cloth and let it dry. For shooting, wear gloves with thin fingertips so you can press buttons and the screen.",
          ],
        },
        {
          h: "Safety and getting back to the warmth",
          p: [
            "Go out in daylight, dress in layers, take a thermos and a charged phone, and tell someone where you are going. Big summits such as Mahura and Lunhul are best left to experienced groups in winter — more on that in “Peaks near Myhove: hiking Mahura and Lunhul”. For what to bring, see “What to pack for the Carpathians in winter: a family checklist”.",
            "And after the walk, warmth: Hutir Solonets has two indoor pools open daily from 08:00 to 22:00, plus a jacuzzi, a sauna and a wood-fired hot tub under the open sky. A hot tub steaming in the snow is a great shot too. Share your holiday photos and tag @hutir_solonets on Instagram.",
            "Leave a request with your dates and number of guests — we will check which cottages are free and call you to confirm the booking.",
          ],
        },
      ],
    },
  },
  {
    slug: "february-in-carpathians",
    date: "2026-12-21",
    cover: "/assets/spa-jacuzzi-3.jpg",
    uk: {
      title: "Лютий у Карпатах: зимовий відпочинок у Мигове",
      excerpt:
        "Лютий у Карпатах — сніг, морози й тихіші схили після свят. Погода, ціни курорту Мигове 2026/27, свята лютого 2027 і план відпочинку в котеджі.",
      body: [
        {
          p: [
            "Лютий у Карпатах — мабуть, найнедооціненіший зимовий місяць. Новорічні свята й Маланка позаду, ціни й черги на витягах повертаються до звичних, а зима ще в повній силі: сніг лежить, морози тримаються, і схили Мигового працюють на повну. Розповідаємо, яка погода чекає в лютому, що робити на курорті й поза ним і як спланувати поїздку на кілька днів.",
          ],
        },
        {
          h: "Яка погода в лютому",
          p: [
            "За багаторічними даними weatherapi.com, у сусідній Вижниці в лютому вдень у середньому близько +2 °C, а вночі — близько −5 °C, і за місяць набирається приблизно 111 сонячних годин. Мигове лежить вище — курорт розташований на висоті 500–740 метрів, — тож тут зазвичай на кілька градусів холодніше, а сніг тримається довше, ніж у долині.",
            "Для лижників це важливо: снігові гармати на курорті, за словами його менеджерки у коментарі molbuk, ефективно працюють приблизно від −5 °C. Стабільні лютневі морози дають змогу підтримувати траси навіть тоді, коли природного снігу мало. Водночас погода в горах мінлива: бувають і відлиги з мокрим снігом, тож прогноз перевіряйте за кілька днів до виїзду.",
          ],
        },
        {
          h: "Чому лютий — вдалий час для поїздки",
          p: [
            "Найбільший наплив гостей у Карпатах припадає на період від Нового року до Водохреща. У лютому людей помітно менше, особливо в будні, тож на схилі не доводиться довго чекати витяга, а в лісі можна гуляти, не зустрівши нікого.",
            "Ще одна перевага — день. На початку лютого світлий час уже довший, ніж наприкінці грудня, і до кінця місяця він помітно зростає. Це означає більше часу на схилі чи стежці й менше поспіху, щоб повернутися до сутінків.",
            "І нарешті, бронювати простіше. Новорічний подвійний тариф уже не діє, а вільних котеджів на лютневі дати зазвичай більше, ніж на свята. Тому в лютому реально зібратися спонтанно — за тиждень-два, коли з’явиться гарний прогноз і вільні дні у відпустці.",
          ],
        },
        {
          h: "Лижі й ковзанка в Мигове",
          p: [
            "На курорті Мигове дві основні траси — 1100 і 1300 метрів, навчальний схил на 100 метрів із бебі-ліфтом і окрема траса для тюбінгу. Сезон зазвичай триває з грудня до кінця березня, тож лютий — його середина.",
            "Ціни сезону 2026/27 у різних джерелах відрізняються, тому наводимо їх орієнтовно. За даними molbuk з посиланням на курорт (грудень 2026 року), година катання коштує 300 грн у будні й 400 грн у вихідні, денний скіпас — 900 і 1100 грн, вечірнє катання — 500 і 600 грн; у високий сезон тарифи вищі. Karpaty.rocks подає інші цифри, тож перед поїздкою уточнюйте актуальний прайс на касі. Ковзанка, за даними того ж molbuk, коштує близько 300 грн на годину разом із прокатом ковзанів.",
            "Якщо в компанії є ті, хто стає на лижі вперше, зазирніть у статтю «Перший раз на лижах у Мигове: поради новачкам і дітям». А для тих, хто не катається, — «Мигове взимку без лиж: ковзанка, тюбінг, ліс і SPA».",
          ],
        },
        {
          h: "Свята й приводи приїхати в лютому 2027",
          p: [
            "2 лютого — Стрітення Господнє, яке за новим календарем тепер відзначають саме цього дня. У народі казали, що на Стрітення зима з весною зустрічаються, і за погодою цього дня ворожили, якою буде весна. У 2027 році свято припадає на вівторок.",
            "14 лютого 2027 року — неділя, тож День закоханих зручно поєднати з вихідними 12–14 лютого. Ідеї для такої поїздки ми зібрали в статті «Романтичний відпочинок у Карпатах на День закоханих». А для дружньої компанії лютий — нагода влаштувати зимовий день народження в котеджі.",
          ],
        },
        {
          h: "Що робити, крім схилу",
          p: [
            "Лютневий ліс довкола Мигового — це глибокий сніг, сліди звірів і тиша. Короткі стежки біля села, зокрема на гору Стіжок, узимку цілком доступні, якщо мати зручне взуття й виходити вдень. Про маршрути — у статті «Маршрути біля Мигового: короткі походи, нацпарк і водоспади».",
            "У морози варто поїхати подивитися на замерзлі водоспади або до зубрів у Берегомет — це кілька кілометрів від Мигового. Великі вершини на кшталт Магури й Лунгула взимку краще залишити досвідченим групам: глибокий сніг і короткий день роблять похід довгим і ризикованим.",
          ],
        },
        {
          h: "Вечори в теплі: басейни, сауна і чан",
          p: [
            "Після морозного дня найкраще — тепло. На «Хуторі Солонець» два криті басейни працюють щодня з 08:00 до 22:00, а ще є джакузі, сауна і чан на дровах просто неба. Сидіти в гарячій воді, коли довкола сніг і мороз, — один із найкращих зимових спогадів.",
            "Котеджі розраховані на 8–14 гостей, мають повністю обладнану кухню, терасу й доступ до мангалу, а завдяки автономному живленню світло й тепло не залежать від графіків відключень. Постільна білизна, рушники й паркінг уже входять у вартість.",
            "У сильний мороз не засиджуйтеся в гарячій воді надто довго, пийте воду й чергуйте тепло з відпочинком у будинку: різкі перепади температури — навантаження на серце. Як правильно паритися, ми розповіли в статті «Чан на дровах у Карпатах: що це і як правильно паритися».",
          ],
        },
        {
          h: "Як спланувати лютневу поїздку",
          p: [
            "Оптимально — два-три дні. Заїзд з 14:00, виїзд до 11:00: у перший день можна встигнути заселитися й піти в басейн, другий присвятити схилу чи лісу, а третій — неспішному сніданку й дорозі додому. Якщо можете приїхати в будні, на схилі й у басейнах буде ще тихіше.",
            "Візьміть теплий одяг шарами, запасні рукавиці й шкарпетки, термос і сонцезахисні окуляри — повний перелік є в статті «Що взяти в Карпати взимку: чекліст для сім’ї». Орієнтовна вартість проживання — від 14 000 грн за добу за весь будинок; ціни на конкретні лютневі дати уточнюйте під час бронювання. Залиште заявку з датами й кількістю гостей — ми перевіримо вільні котеджі й підтвердимо бронювання телефоном.",
          ],
        },
      ],
    },
    en: {
      title: "February in the Carpathians: a winter break in Myhove",
      excerpt:
        "February in the Carpathians: snow, frost and quieter slopes after the holidays. Weather, Myhove resort prices for 2026/27, February 2027 dates and a plan.",
      body: [
        {
          p: [
            "February in the Carpathians is probably the most underrated winter month. The New Year holidays and Malanka are over, lift queues and prices return to normal, yet winter is still in full force: the snow lies deep, the frost holds and the Myhove slopes are in full swing. Here is what weather to expect in February, what to do on and off the slopes and how to plan a trip of a few days.",
          ],
        },
        {
          h: "What the weather is like in February",
          p: [
            "According to long-term averages from weatherapi.com, neighbouring Vyzhnytsia sees about +2 °C by day and about −5 °C at night in February, with around 111 hours of sunshine over the month. Myhove lies higher — the resort sits at 500–740 metres — so it is usually a few degrees colder here and the snow lasts longer than in the valley.",
            "This matters for skiers: according to the resort’s manager, quoted by molbuk, the snow cannons work well from about −5 °C. Steady February frosts make it possible to keep the runs in shape even when there is little natural snow. Mountain weather is changeable, though, and thaws with wet snow do happen, so check the forecast a few days before you set off.",
          ],
        },
        {
          h: "Why February is a good time to go",
          p: [
            "The biggest crowds in the Carpathians come between New Year and Epiphany. In February there are noticeably fewer people, especially on weekdays, so you will not wait long for a lift, and you can walk in the forest without meeting anyone.",
            "Another advantage is daylight. In early February the days are already longer than at the end of December, and by the end of the month they grow noticeably. That means more time on the slope or trail and less rushing to get back before dusk.",
            "Finally, booking is easier. The double New Year rate no longer applies, and there are usually more free cottages for February dates than for the holidays. So in February you can realistically plan a trip at short notice — a week or two ahead, once a good forecast and free days off line up.",
          ],
        },
        {
          h: "Skiing and skating in Myhove",
          p: [
            "Myhove resort has two main runs of 1,100 and 1,300 metres, a 100-metre training slope with a baby lift and a separate tubing track. The season usually runs from December to the end of March, so February is right in the middle of it.",
            "Prices for 2026/27 differ between sources, so treat these as indicative. According to molbuk, citing the resort (December 2026), an hour of skiing costs 300 UAH on weekdays and 400 UAH at weekends, a day pass 900 and 1,100 UAH, and evening skiing 500 and 600 UAH; high-season rates are higher. Karpaty.rocks gives different figures, so check the current price list at the ticket office before you go. The ice rink, according to the same molbuk report, costs about 300 UAH an hour including skate hire.",
            "If someone in your group is skiing for the first time, see our article “First time skiing in Myhove: tips for beginners and kids”. For those who do not ski, there is “Myhove in winter without skiing: skating, tubing and a spa”.",
          ],
        },
        {
          h: "Holidays and reasons to come in February 2027",
          p: [
            "2 February is the Feast of the Presentation of the Lord, known in Ukraine as Stritennia, which under the new calendar is now marked on this day. Folk wisdom says that on Stritennia winter meets spring, and people used the day’s weather to predict what spring would be like. In 2027 it falls on a Tuesday.",
            "14 February 2027 is a Sunday, so Valentine’s Day fits neatly into the weekend of 12–14 February. We gathered ideas for such a trip in “A romantic Valentine’s Day getaway in the Carpathians”. For a group of friends, February is also a good excuse for a winter birthday in a cottage.",
          ],
        },
        {
          h: "What to do besides skiing",
          p: [
            "The February forest around Myhove means deep snow, animal tracks and silence. The short trails near the village, including the one up Stizhok hill, are quite doable in winter if you have sturdy footwear and go out in daylight. The routes are described in “Trails near Myhove: short hikes, a national park and waterfalls”.",
            "In frosty weather it is worth driving out to see the frozen waterfalls or visiting the bison in Berehomet, a few kilometres from Myhove. Big summits such as Mahura and Lunhul are best left to experienced groups in winter: deep snow and short days make the hike long and risky.",
          ],
        },
        {
          h: "Warm evenings: pools, sauna and hot tub",
          p: [
            "After a frosty day, warmth is the best thing. Hutir Solonets has two indoor pools open daily from 08:00 to 22:00, plus a jacuzzi, a sauna and a wood-fired hot tub under the open sky. Sitting in hot water with snow and frost all around is one of the best winter memories there is.",
            "The cottages sleep 8–14 guests and have a fully equipped kitchen, a terrace and barbecue access, and thanks to their own power supply light and heat do not depend on outage schedules. Bed linen, towels and parking are included in the price.",
            "In hard frost, do not stay in the hot water too long, drink water and alternate the heat with breaks indoors: sharp temperature swings put strain on the heart. We explain how to use it properly in “A wood-fired hot tub in the Carpathians: what it is and how to enjoy it”.",
          ],
        },
        {
          h: "How to plan a February trip",
          p: [
            "Two or three days is ideal. Check-in is from 14:00 and check-out by 11:00: on the first day you can settle in and go for a swim, spend the second on the slope or in the forest, and keep the third for a slow breakfast and the drive home. If you can come on weekdays, the slope and the pools will be even quieter.",
            "Bring warm clothes in layers, spare gloves and socks, a thermos and sunglasses — the full list is in “What to pack for the Carpathians in winter: a family checklist”. The indicative price is from 14,000 UAH per night for the whole house; ask about prices for specific February dates when booking. Send us a request with your dates and number of guests — we will check which cottages are free and confirm the booking by phone.",
          ],
        },
      ],
    },
  },
  {
    slug: "first-time-skiing-myhove",
    date: "2026-12-21",
    cover: "/assets/cottage-4-exterior.jpg",
    uk: {
      title: "Перший раз на лижах у Мигове: поради новачкам і дітям",
      excerpt:
        "Перший раз на лижах у Мигове: навчальний схил, лижна школа з 3–4 років, прокат, орієнтовні ціни сезону 2026/27 і поради, як не боятися схилу.",
      body: [
        {
          p: [
            "Перший раз на лижах у Мигове — гарний вибір для новачків і дітей. Курорт невеликий і спокійний, тут є окремий навчальний схил із бебі-ліфтом і лижна школа, а траси не такі переповнені, як на великих курортах. Розповідаємо, як підготуватися, що взяти напрокат, скільки це орієнтовно коштує і як зробити так, щоб перший день на схилі запам’ятався радістю, а не синцями.",
          ],
        },
        {
          h: "Чому Мигове підходить новачкам",
          p: [
            "За даними karpaty.rocks, на курорті дві основні траси завдовжки 1100 і 1300 метрів, перепад висот — 181 метр, а ще навчальний схил на 100 метрів із бебі-ліфтом і два мультиліфти для початківців. Тобто вчитися можна окремо від тих, хто вже впевнено спускається з гори.",
            "Ще один плюс — компактність. Каса, прокат, навчальний схил і ковзанка поруч, тож батькам легко стежити за дітьми, а тим, хто втомився, — перейти на тюбінг чи просто випити чаю.",
          ],
        },
        {
          h: "Як підготуватися до першого катання",
          p: [
            "Лижі навантажують ноги, спину й прес, тож за кілька тижнів до поїздки варто додати прості вправи: присідання, випади, планку. Навіть 15 хвилин кілька разів на тиждень помітно полегшать перший день на схилі.",
            "Одяг — шарами: термобілизна, що відводить вологу, флісова кофта і непромокаючі куртка та штани. Додайте шапку під шолом, баф, дві пари рукавиць, теплі шкарпетки й окуляри — на снігу сонце сліпить навіть у похмурий день. Не забудьте крем від сонця: обпекти обличчя в горах узимку легше, ніж здається.",
            "Налаштуйтеся й морально. Перші спуски часто лякають, і це нормально: дайте собі час і не поспішайте на справжню трасу. На навчальному схилі спершу вчаться стояти на лижах, гальмувати «плугом» — зводячи носки лиж разом — і безпечно падати на бік. Коли ці три речі виходять упевнено, страх помітно відступає.",
          ],
        },
        {
          h: "Прокат: що взяти і скільки це коштує",
          p: [
            "Купувати спорядження для першого разу немає сенсу — беріть напрокат. Черевики мають сидіти щільно, але не тиснути; лижі новачкові підійдуть середньої довжини, легкі й керовані. Палиці, поставлені вертикально, мають діставати приблизно до ліктя. Пояснюйте в прокаті, що ви початківець, — вам підберуть комплект.",
            "Ціни сезону 2026/27 у різних джерелах відрізняються, тож наводимо їх орієнтовно. За даними molbuk з посиланням на курорт, прокат дорослих лиж коштує 350 грн у будні й 400 грн у вихідні, дитячих — 300 і 350 грн, черевиків — 180 і 200 грн, шолома — 130 і 150 грн за день. Є й коротший прокат на 3,5 години. Шолом беріть обов’язково, навіть якщо вам здається, що на навчальному схилі він ні до чого.",
          ],
        },
        {
          h: "Лижна школа та інструктор",
          p: [
            "Найкраща інвестиція першого дня — заняття з інструктором. Кілька годин навчання зекономлять сили, нерви й убережуть від поганих звичок, які потім важко виправити. За даними molbuk, лижна школа в Мигове працює за стандартами Асоціації професійних гірськолижних інструкторів України (APSI) і бере дітей приблизно з 3–4 років; для наймолодших є окрема ігрова зона.",
            "Орієнтовні ціни на будні, за тим самим джерелом: індивідуальне заняття — 1000 грн на годину, заняття для двох — 900 грн з людини на годину, група від чотирьох людей — 1500 грн з людини за дві години. Ціни у вихідні й актуальний розклад інструкторів уточнюйте на місці.",
          ],
        },
        {
          h: "Діти на лижах: на що зважити",
          p: [
            "Маленьким дітям важко довго концентруватися, тож перші заняття мають бути короткими й веселими. Краще година з інструктором і потім ковзанка чи тюбінг, ніж цілий день на схилі зі сльозами. Не порівнюйте дитину з іншими: хтось їде вже за пів години, комусь потрібні два-три дні.",
            "Одягайте дітей так само шарами, беріть запасні рукавиці й сухий одяг, а шолом — без винятків. І ще порада батькам: якщо ви самі лише вчитеся, не намагайтеся паралельно навчати дитину — довірте це інструктору. Більше ідей для зимового відпочинку з дітьми — у статті «Карпати з дітьми взимку: чим зайнятися в Мигове».",
          ],
        },
        {
          h: "Правила безпеки на схилі",
          p: [
            "Починайте з найлегших трас і переходьте на складніші лише тоді, коли попередня стала зовсім простою. Перевагу має той, хто їде попереду й нижче, — він не бачить, що відбувається за спиною. Не зупиняйтеся посеред траси чи за перегином, де вас не видно, і не з’їжджайте з розмічених схилів.",
            "Розімніться перед першим спуском, робіть перерви й пийте воду або теплий чай. Алкоголь і лижі несумісні. Збережіть у телефоні номери рятувальників і курорту, візьміть павербанк — на морозі батарея сідає швидше.",
            "Не катайтеся наодинці, особливо в перші дні, і домовтеся з компанією про місце зустрічі біля каси чи прокату. Якщо відчуваєте, що ноги вже не слухаються, — завершуйте день: більшість травм у новачків трапляється на «останньому спуску», коли сил уже немає.",
          ],
        },
        {
          h: "Як спланувати поїздку для початківців",
          p: [
            "Для першого знайомства з лижами варто закласти щонайменше два дні: першого — заняття з інструктором, другого — самостійна практика, коли тіло вже пам’ятає рухи. Якщо є змога, приїжджайте в будні: за даними molbuk, скіпаси й прокат у будні дешевші, а на схилі менше людей. Дату відкриття трас і стан снігу перевіряйте перед виїздом.",
            "Після схилу м’язам допоможе тепло. На «Хуторі Солонець» два криті басейни працюють щодня з 08:00 до 22:00, є джакузі, сауна і чан на дровах, а в котеджах на 8–14 гостей — обладнана кухня, щоб приготувати вечерю для всієї компанії. Орієнтовна вартість — від 14 000 грн за добу за будинок. Залиште заявку з датами й кількістю гостей — ми підберемо котедж і підтвердимо бронювання телефоном.",
          ],
        },
      ],
    },
    en: {
      title: "First time skiing in Myhove: tips for beginners and kids",
      excerpt:
        "First time skiing in Myhove: a training slope, ski school from age 3–4, rental, indicative 2026/27 prices and tips for beating your fear of the slope.",
      body: [
        {
          p: [
            "First time skiing in Myhove is a good choice for beginners and children. The resort is small and calm, with a separate training slope with a baby lift and a ski school, and the runs are less crowded than at the big resorts. Here is how to prepare, what to rent, roughly what it costs and how to make your first day on the slope a happy memory rather than a bruised one.",
          ],
        },
        {
          h: "Why Myhove suits beginners",
          p: [
            "According to karpaty.rocks, the resort has two main runs of 1,100 and 1,300 metres with a vertical drop of 181 metres, plus a 100-metre training slope with a baby lift and two multi-lifts for beginners. So you can learn away from those already confidently heading down the mountain.",
            "Another plus is that everything is close together. The ticket office, rental, training slope and ice rink are next to each other, so parents can easily keep an eye on children, and anyone who gets tired can switch to tubing or simply have a cup of tea.",
          ],
        },
        {
          h: "How to prepare for your first time",
          p: [
            "Skiing works your legs, back and core, so a few weeks before the trip add some simple exercises: squats, lunges, planks. Even 15 minutes a few times a week will make the first day on the slope noticeably easier.",
            "Dress in layers: moisture-wicking thermal underwear, a fleece and waterproof jacket and trousers. Add a hat that fits under a helmet, a buff, two pairs of gloves, warm socks and goggles — the sun on snow is dazzling even on a cloudy day. Do not forget sunscreen: it is easier to burn your face in the mountains in winter than you might think.",
            "Prepare mentally too. The first runs are often scary, and that is normal: give yourself time and do not rush onto a real run. On the training slope you first learn to stand on skis, brake with a “snowplough” by bringing the ski tips together, and fall safely to the side. Once those three things feel confident, the fear fades noticeably.",
          ],
        },
        {
          h: "Rental: what to get and what it costs",
          p: [
            "There is no point buying gear for your first time — rent it. Boots should fit snugly without pinching; beginners do best with medium-length skis that are light and easy to control. Poles held upright should reach roughly to your elbow. Tell the rental staff you are a beginner and they will pick a set for you.",
            "Prices for 2026/27 differ between sources, so treat these as indicative. According to molbuk, citing the resort, adult skis cost 350 UAH on weekdays and 400 UAH at weekends, children’s skis 300 and 350 UAH, boots 180 and 200 UAH and a helmet 130 and 150 UAH per day. Shorter 3.5-hour rental is also available. Always take a helmet, even if it seems unnecessary on the training slope.",
          ],
        },
        {
          h: "Ski school and instructors",
          p: [
            "The best investment on day one is a lesson with an instructor. A few hours of tuition save energy and nerves and keep you from bad habits that are hard to fix later. According to molbuk, the ski school in Myhove follows the standards of the Association of Professional Ski Instructors of Ukraine (APSI) and takes children from about 3–4 years old; there is a separate play area for the youngest.",
            "Indicative weekday prices from the same source: a private lesson costs 1,000 UAH an hour, a lesson for two 900 UAH per person per hour, and a group of four or more 1,500 UAH per person for two hours. Check weekend prices and instructor availability on site.",
          ],
        },
        {
          h: "Children on skis: what to keep in mind",
          p: [
            "Young children find it hard to concentrate for long, so the first lessons should be short and fun. An hour with an instructor followed by the ice rink or tubing is better than a whole day on the slope in tears. Do not compare your child with others: some ride off after half an hour, others need two or three days.",
            "Dress children in layers too, bring spare gloves and dry clothes, and a helmet without exception. One more tip for parents: if you are only learning yourselves, do not try to teach your child at the same time — leave that to the instructor. More ideas for a winter break with kids are in “The Carpathians with children in winter: what to do in Myhove”.",
          ],
        },
        {
          h: "Safety rules on the slope",
          p: [
            "Start on the easiest runs and move to harder ones only when the previous one has become truly easy. The skier ahead and below you has priority, because they cannot see what is happening behind them. Do not stop in the middle of a run or below a ridge where you cannot be seen, and do not leave the marked slopes.",
            "Warm up before your first run, take breaks and drink water or warm tea. Alcohol and skiing do not mix. Save the rescue service and resort numbers in your phone and bring a power bank — batteries drain faster in the cold.",
            "Do not ski alone, especially in the first days, and agree with your group on a meeting point by the ticket office or rental. When your legs stop listening, call it a day: most beginner injuries happen on the “last run”, when there is no strength left.",
          ],
        },
        {
          h: "How to plan a trip for beginners",
          p: [
            "For a first encounter with skiing, allow at least two days: on the first, a lesson with an instructor; on the second, practice on your own while your body still remembers the moves. If you can, come on weekdays: according to molbuk, ski passes and rental are cheaper then, and the slope is less busy. Check which runs are open and the snow conditions before setting off.",
            "After the slope, warmth helps tired muscles. Hutir Solonets has two indoor pools open daily from 08:00 to 22:00, a jacuzzi, a sauna and a wood-fired hot tub, and the cottages for 8–14 guests have an equipped kitchen to cook dinner for the whole group. The indicative price is from 14,000 UAH per night for the whole house. Send us a request with your dates and number of guests — we will find a cottage and confirm the booking by phone.",
          ],
        },
      ],
    },
  },
  {
    slug: "weekday-holiday-carpathians",
    date: "2026-12-21",
    cover: "/assets/pool-indoor-6.jpg",
    uk: {
      title: "Відпочинок у Карпатах у будні: тихіше й вигідніше",
      excerpt:
        "Відпочинок у Карпатах у будні: менше людей на схилах і в басейнах, дешевші скіпаси й прокат у Мигове. Як спланувати поїздку з неділі до четверга.",
      body: [
        {
          p: [
            "Відпочинок у Карпатах у будні — простий спосіб отримати від гір більше. У п’ятницю ввечері на дорогах затори, у суботу — черги до витягів, а в неділю всі одночасно їдуть додому. Посеред тижня все інакше: тихі стежки, вільні схили, спокійні басейни. Розповідаємо, чому будні вигідніші, кому вони підходять і як спланувати таку поїздку в Мигове.",
          ],
        },
        {
          h: "Менше людей — більше відпочинку",
          p: [
            "Головна перевага будніх днів — тиша. На курорті Мигове в будні менше черг до витягів, тож за той самий час ви встигнете більше спусків. На стежках біля села можна йти годину й не зустріти нікого, а в басейні — плавати, а не обходити інших.",
            "Для тих, хто їде в гори саме відпочити, а не потусуватися, це суттєво. Ранок у лісі без голосів, вечір у чані під зорями без сусідніх компаній — саме те, заради чого люди й тікають із міста.",
            "Особливо це відчують родини з дітьми: на дитячому майданчику й на навчальному схилі вільно, інструктори не поспішають, а малеча не губиться в натовпі. Та й самим батькам спокійніше, коли довкола немає гамірних компаній.",
          ],
        },
        {
          h: "Скіпаси й прокат дешевші",
          p: [
            "На курорті Мигове ціни на будні й вихідні різні. За даними molbuk з посиланням на курорт (грудень 2026 року), година катання в будні коштує 300 грн, а у вихідні — 400 грн; денний скіпас — 900 і 1100 грн; вечірнє катання — 500 і 600 грн. Прокат дорослих лиж — 350 грн у будні проти 400 грн у вихідні. Різні джерела наводять різні цифри, тож це орієнтовні ціни — уточнюйте їх на касі.",
            "Для компанії з чотирьох лижників на два дні різниця в кілька сотень гривень на людину на день уже відчутна. А якщо в компанії є новачки, у будні легше знайти вільного інструктора. Про це — у статті «Перший раз на лижах у Мигове: поради новачкам і дітям».",
            "Один нюанс: за тим самим джерелом, вечірнє катання до 21:00 у Мигове працює по суботах, а в інші дні витяги зупиняються о 18:00. Якщо хочете покататися під ліхтарями, перевірте розклад заздалегідь.",
          ],
        },
        {
          h: "Дорога без заторів",
          p: [
            "Мигове — приблизно за 60 км від Чернівців. У будні дорога зазвичай вільніша, ніж у п’ятницю ввечері чи в неділю по обіді, коли тисячі людей одночасно їдуть у гори й назад. Виїхавши в неділю ввечері чи в понеділок зранку, ви приїдете відпочилими, а не після кількох годин у пробках.",
            "Як дістатися з різних міст, ми розповіли в статті «Як дістатися до Мигового: з Чернівців, Києва, Львова та Івано-Франківська». Узимку враховуйте, що гірські дороги після снігопаду можуть бути слизькими, тож виїжджайте завидна.",
          ],
        },
        {
          h: "Кому підходять будні",
          p: [
            "Родинам із дітьми дошкільного віку, для яких вихідні не прив’язані до школи. Парам, які хочуть тиші й романтики без гамірних компаній по сусідству. Тим, хто працює віддалено: ранок за ноутбуком, обід на схилі, вечір у басейні — детальніше про такий формат у статті «Віддалена робота в Карпатах: тиждень у котеджі в Мигове».",
            "А ще — людям старшого віку, які не люблять натовпу, і всім, хто може взяти кілька днів відпустки. Добре працює і змішаний варіант: заїзд у неділю, виїзд у середу чи четвер — ви захоплюєте шматочок вихідних, але основний час проводите в тиші.",
          ],
        },
        {
          h: "Що робити в Мигове посеред тижня",
          p: [
            "Взимку — лижі, тюбінг і ковзанка, а в будні все це без поспіху. Можна з’їздити до центру відтворення зубрів у Берегометі: за наявними даними, він працює саме в будні, а у вихідні — за домовленістю. Детальніше — у статті «Вижницький нацпарк і зубри в Берегометі: що побачити».",
            "Будні — також найкращий час для коротких стежок біля села і поїздки до водоспадів, де у вихідні буває людно. План на кілька днів з ідеями на кожен день є в статті «Вихідні в Карпатах: план на 2–3 дні в Мигове» — він так само добре працює посеред тижня.",
          ],
        },
        {
          h: "Тихий басейн і чан увечері",
          p: [
            "На «Хуторі Солонець» два криті басейни працюють щодня з 08:00 до 22:00, а ще є джакузі, сауна і чан на дровах. У будні ранкове плавання у великій воді з видом на ліс — майже приватне задоволення.",
            "Котедж орендується повністю: кухня, тераса з видом на гори, доступ до мангалу, а постільна білизна, рушники й паркінг уже входять у вартість. Завдяки автономному живленню світло й тепло не залежать від графіків відключень — це важливо, якщо ви поєднуєте відпочинок із роботою.",
          ],
        },
        {
          h: "Як забронювати будні дати",
          p: [
            "Заїзд у котеджі з 14:00, виїзд до 11:00. Котеджі розраховані на 8–14 гостей, орієнтовна вартість — від 14 000 грн за добу за весь будинок. Чи діють спеціальні умови на будні дати чи тривале проживання, уточнюйте під час бронювання. Для підтвердження бронювання потрібна передоплата 2000 грн за кожну добу.",
            "Якщо плани зміняться, умови повернення передоплати залежать від терміну скасування: за 14 і більше днів до заїзду повертаємо 90%, за 7–13 днів — 50%, а менш ніж за 7 днів передоплата не повертається. Перенести дати можна не пізніше ніж за 10 днів до заїзду.",
            "Будні дати, на відміну від вихідних і свят, зазвичай легше отримати навіть за кілька днів до поїздки. Залиште заявку з датами й кількістю гостей — ми перевіримо вільні котеджі й зателефонуємо, щоб усе підтвердити.",
          ],
        },
      ],
    },
    en: {
      title: "A weekday holiday in the Carpathians: quieter and cheaper",
      excerpt:
        "A weekday holiday in the Carpathians: fewer people on the slopes and in the pools, cheaper ski passes and rental in Myhove. How to plan a Sunday–Thursday trip.",
      body: [
        {
          p: [
            "A weekday holiday in the Carpathians is a simple way to get more out of the mountains. On Friday evening the roads are jammed, on Saturday there are queues for the lifts, and on Sunday everyone heads home at once. Midweek is different: quiet trails, free slopes, calm pools. Here is why weekdays are better value, who they suit and how to plan such a trip to Myhove.",
          ],
        },
        {
          h: "Fewer people, more rest",
          p: [
            "The main advantage of weekdays is quiet. At Myhove resort the lift queues are shorter on weekdays, so you fit in more runs in the same time. On the trails near the village you can walk for an hour without meeting anyone, and in the pool you can actually swim rather than dodge other people.",
            "For those who go to the mountains to rest rather than to party, this makes a real difference. A morning in the forest without voices, an evening in the hot tub under the stars without neighbouring groups — exactly what people leave the city for.",
            "Families with children will feel it most: the playground and the training slope are free, instructors are not in a hurry and little ones do not get lost in the crowd. Parents relax more, too, when there are no noisy groups around.",
          ],
        },
        {
          h: "Ski passes and rental are cheaper",
          p: [
            "Myhove resort has different prices for weekdays and weekends. According to molbuk, citing the resort (December 2026), an hour of skiing costs 300 UAH on weekdays and 400 UAH at weekends; a day pass 900 and 1,100 UAH; evening skiing 500 and 600 UAH. Adult ski rental is 350 UAH on weekdays versus 400 UAH at weekends. Different sources quote different figures, so these are indicative — check them at the ticket office.",
            "For a group of four skiers over two days, a difference of a few hundred hryvnias per person per day adds up. And if there are beginners in the group, it is easier to find a free instructor on weekdays. More on this in “First time skiing in Myhove: tips for beginners and kids”.",
            "One caveat: according to the same source, evening skiing until 21:00 runs on Saturdays in Myhove, while on other days the lifts stop at 18:00. If you want to ski under the lights, check the schedule in advance.",
          ],
        },
        {
          h: "A drive without traffic jams",
          p: [
            "Myhove is about 60 km from Chernivtsi. On weekdays the road is usually clearer than on Friday evening or Sunday afternoon, when thousands of people head to the mountains and back at the same time. Leave on Sunday evening or Monday morning and you will arrive rested rather than after hours in traffic.",
            "We explain how to get here from different cities in “How to get to Myhove from Chernivtsi, Kyiv, Lviv and Ivano-Frankivsk”. In winter, remember that mountain roads can be slippery after snowfall, so travel in daylight.",
          ],
        },
        {
          h: "Who weekdays suit best",
          p: [
            "Families with preschool children, whose days off are not tied to school. Couples who want peace and romance without noisy groups next door. People who work remotely: a morning at the laptop, lunch on the slope, an evening in the pool — more on this format in “Remote work in the Carpathians: a week in a cottage in Myhove”.",
            "Also older travellers who dislike crowds, and anyone who can take a few days off. A mixed option works well too: arrive on Sunday and leave on Wednesday or Thursday — you catch a bit of the weekend but spend most of your time in the quiet.",
          ],
        },
        {
          h: "What to do in Myhove midweek",
          p: [
            "In winter — skiing, tubing and the ice rink, all without rushing on weekdays. You can drive to the bison breeding centre in Berehomet: according to available information, it is open on weekdays, and at weekends only by arrangement. More in “Vyzhnytsia National Park and the bison of Berehomet”.",
            "Weekdays are also the best time for short trails near the village and a trip to the waterfalls, which can get busy at weekends. A multi-day plan with ideas for each day is in “A weekend in the Carpathians: a 2–3 day plan for Myhove” — it works just as well midweek.",
          ],
        },
        {
          h: "A quiet pool and a hot tub in the evening",
          p: [
            "Hutir Solonets has two indoor pools open daily from 08:00 to 22:00, plus a jacuzzi, a sauna and a wood-fired hot tub. On weekdays, a morning swim in a big pool with a forest view feels almost private.",
            "The cottage is rented as a whole: a kitchen, a terrace with mountain views and barbecue access, with bed linen, towels and parking included in the price. Thanks to their own power supply, light and heat do not depend on outage schedules — which matters if you are combining rest with work.",
          ],
        },
        {
          h: "How to book weekday dates",
          p: [
            "Check-in is from 14:00 and check-out by 11:00. The cottages sleep 8–14 guests, and the indicative price is from 14,000 UAH per night for the whole house. Ask about any special terms for weekday dates or longer stays when booking. A prepayment of 2,000 UAH per night confirms the booking.",
            "If your plans change, the refund of the prepayment depends on when you cancel: 14 or more days before arrival we return 90%, 7–13 days before — 50%, and less than 7 days before the prepayment is not refunded. Dates can be moved no later than 10 days before arrival.",
            "Unlike weekends and holidays, weekday dates are usually easier to get even a few days before the trip. Send us a request with your dates and number of guests — we will check which cottages are free and call you to confirm everything.",
          ],
        },
      ],
    },
  },
  {
    slug: "epiphany-bukovyna-2027",
    date: "2026-12-14",
    cover: "/assets/spa-jacuzzi-2.jpg",
    uk: {
      title: "Водохреще 2027 на Буковині: традиції й освячення води",
      excerpt:
        "Водохреще 2027 на Буковині — 6 січня. Коли Хрещенський святвечір, де освячують воду в Чернівцях, як безпечно пірнати в ополонку і як провести свято в горах.",
      body: [
        {
          p: [
            "Водохреще 2027 на Буковині завершує зимовий цикл свят, що починається з Різдва. За новим календарем його відзначають 6 січня, і цього разу свято припадає на середу. Розповідаємо, що відбувається напередодні, де освячують воду, як пірнати в ополонку без ризику для здоров’я і як провести ці дні в Буковинських Карпатах.",
          ],
        },
        {
          h: "Коли Водохреще у 2027 році",
          p: [
            "Від 2023 року Православна церква України та Українська греко-католицька церква живуть за новоюліанським календарем, тож Водохреще, або Хрещення Господнє, тепер святкують 6 січня. У 2027 році це середа. Ті, хто дотримується старого стилю, відзначатимуть свято 19 січня, у вівторок.",
            "Для поїздки в гори це зручний момент: новорічна метушня вже позаду, а до Маланки, яку на Буковині святкують у ніч із 13 на 14 січня, лишається тиждень. Тож одну поїздку легко розтягнути на кілька свят.",
          ],
        },
        {
          h: "Хрещенський святвечір і голодна кутя",
          p: [
            "Напередодні, 5 січня, — Хрещенський, або Водохресний, святвечір. Це день суворого посту, і вечеряють пісними стравами: рибою, капустою, гречкою. Головна страва — так звана голодна кутя, бо на відміну від різдвяної вечері стіл скромніший.",
            "Цей вечір здавна вважали чарівним. Дівчата ворожили на судженого, молодь збиралася на вечорниці, а вранці дівчата вмивалися снігом, щоб бути гарними весь рік. Сьогодні мало хто ворожить усерйоз, але спільна вечеря й тиха розмова за столом — гарний спосіб попрощатися з різдвяними святами.",
          ],
        },
        {
          h: "Як освячують воду",
          p: [
            "Вранці 6 січня в храмах служать літургію, а потім освячують воду. Там, де є річка чи ставок, громада процесією йде до води. Біля ополонки часто ставлять хрест, вирізаний із льоду, прикрашений барвінком і сосновими гілками, а іноді политий буряковим квасом, щоб він став червоним. Священник тричі занурює хрест у воду й читає молитву.",
            "Освячену воду набирають усі охочі й зберігають удома цілий рік: вірять, що вона не псується. Візьміть із собою чисту пляшку чи невеликий бідон — у селах воду зазвичай набирають просто з річки або з великих посудин біля храму.",
          ],
        },
        {
          h: "Де освячують воду в Чернівцях",
          p: [
            "У Чернівцях воду освячують у храмах, і в багатьох — двічі. За даними Суспільного, на Водохреще 2026 року в Кафедральному храмі Преподобної Параскеви ПЦУ на вулиці Заньковецької, 24 освячення було о 8:30 та об 11:00, а в Катедральному соборі Успіння Пресвятої Богородиці УГКЦ на вулиці Руській, 28 — після ранкових літургій о 7:30 і о 10:00. Розклад на 2027 рік храми оголошують ближче до свята, тож уточнюйте його заздалегідь.",
            "Важливо знати: облаштованих місць для купання в Чернівцях на Водохреще 2026 року не було, і в попередні роки їх теж не робили — міська рада пояснювала це безпековою ситуацією через російське вторгнення. Освячену воду можна набрати в храмах. Воєнний стан наразі продовжено до 29 січня 2027 року, тож формат масових заходів може змінюватися: стежте за оголошеннями громади й сигналами повітряної тривоги.",
          ],
        },
        {
          h: "Як пірнати в ополонку безпечно",
          p: [
            "Занурення в крижану воду — не обов’язкова частина свята, а випробування для організму. МОЗ радить пірнати лише тим, хто загартовувався заздалегідь і повністю здоровий. Від купання варто відмовитися вагітним, дітям до 6 років і людям із серцево-судинними, легеневими, ендокринними чи хронічними хворобами; старші діти купаються лише під наглядом дорослих.",
            "Пірнайте тільки в обладнаних ополонках біля берега, де чергують рятувальники й медики. Перед входом розімніться, занурюйтеся по шию, не мочачи голову, і ніколи не стрибайте вперед головою. У воді достатньо кількох секунд: МОЗ називає 3–5 секунд, а загартованим — максимум до 2 хвилин, рятувальники ж радять не залишатися довше хвилини. Не «зігрівайтеся» алкоголем, на виході не хапайтеся голими руками за металеві поручні, одразу витріться й одягніть сухе, а потім випийте гарячого чаю.",
            "Гірські річки Буковини — Черемош, Серет, їхні притоки — мають швидку течію, а лід на них ненадійний. Не виходьте на лід і не прорубуйте власних ополонок: якщо поруч немає облаштованого місця, обмежтеся освяченою водою з храму.",
          ],
        },
        {
          h: "Водохреще в котеджі: тепло після морозу",
          p: [
            "Свято в горах не обов’язково має бути екстремальним. Після ранкової служби й прогулянки засніженим лісом на «Хуторі Солонець» на вас чекають два криті басейни, які працюють щодня з 08:00 до 22:00, джакузі, сауна і чан на дровах просто неба. Святкову вечерю зручно приготувати самим: у кожному котеджі повністю обладнана кухня і великий стіл для всієї компанії.",
            "Котеджі мають автономне живлення, тож світло й тепло не залежать від графіків відключень. А якщо загартовуєтеся, пам’ятайте, що різкі перепади холоду й жару — навантаження на серце: робіть це поступово й лише тоді, коли добре почуваєтеся. Як правильно паритися в чані, ми розповіли в статті «Чан на дровах у Карпатах: що це і як правильно паритися».",
          ],
        },
        {
          h: "Як спланувати поїздку на Водохреще",
          p: [
            "Найзручніше приїхати 5 січня до обіду: заселення в котеджі з 14:00, тож вистачить часу облаштуватися й приготувати святвечірню вечерю. Шостого зранку — служба й освячення води, вдень — прогулянка чи катання на схилах Мигового, якщо сезон уже відкрито, а ввечері — SPA. Виїзд до 11:00 наступного дня.",
            "Якщо відпустка дозволяє, залиштеся до середини січня й подивіться Маланку — про неї наша стаття «Різдво та Маланка на Буковині: де побачити свято і що варто знати». Ціни й умови на січневі дати уточнюйте під час бронювання. Залиште заявку — ми перевіримо вільні котеджі й допоможемо обрати будинок для вашої родини чи компанії.",
          ],
        },
      ],
    },
    en: {
      title: "Epiphany 2027 in Bukovyna: traditions and the blessing of water",
      excerpt:
        "Epiphany 2027 in Bukovyna is on 6 January: Epiphany Eve, where water is blessed in Chernivtsi, safe ice-hole dipping and the feast in the mountains.",
      body: [
        {
          p: [
            "Epiphany 2027 in Bukovyna closes the winter cycle of holidays that begins with Christmas. Under the new calendar it is celebrated on 6 January, which this time is a Wednesday. Here is what happens the evening before, where water is blessed, how to take an ice-hole dip without risking your health and how to spend these days in the Bukovynian Carpathians.",
          ],
        },
        {
          h: "When Epiphany falls in 2027",
          p: [
            "Since 2023 the Orthodox Church of Ukraine and the Ukrainian Greek Catholic Church have followed the Revised Julian calendar, so Epiphany, known in Ukrainian as Vodokhreshche, the Baptism of the Lord, is now celebrated on 6 January. In 2027 that is a Wednesday. Those who keep the old style will mark it on Tuesday, 19 January.",
            "For a mountain trip the timing is handy: the New Year rush is over, and Malanka, which Bukovyna celebrates on the night of 13 to 14 January, is a week away. One trip can easily stretch across several holidays.",
          ],
        },
        {
          h: "Epiphany Eve and the “hungry kutia”",
          p: [
            "The day before, 5 January, is Epiphany Eve. It is a day of strict fasting, and supper is meatless: fish, cabbage, buckwheat. The main dish is the so-called hungry kutia, named so because the table is more modest than at the Christmas Eve supper.",
            "This evening was long considered magical. Girls told fortunes about their future husbands, young people gathered for evening parties, and in the morning girls washed their faces with snow to stay beautiful all year. Few people tell fortunes seriously today, but a shared supper and a quiet conversation at the table are a good way to say goodbye to the Christmas season.",
          ],
        },
        {
          h: "How water is blessed",
          p: [
            "On the morning of 6 January churches hold the liturgy and then bless the water. Where there is a river or pond, the community walks in procession to the water. A cross carved from ice is often set up by the ice hole, decorated with periwinkle and pine branches and sometimes doused with beet kvass to turn it red. The priest dips a cross into the water three times and reads a prayer.",
            "Anyone can take blessed water home, and people keep it all year, believing it never goes bad. Bring a clean bottle or a small canister — in villages the water is usually drawn straight from the river or from large containers near the church.",
          ],
        },
        {
          h: "Where water is blessed in Chernivtsi",
          p: [
            "In Chernivtsi water is blessed in churches, many of them twice. According to Suspilne, at Epiphany 2026 the OCU Cathedral of St Paraskeva at 24 Zankovetskoi Street blessed water at 8:30 and 11:00, and the UGCC Cathedral of the Dormition at 28 Ruska Street did so after the morning liturgies at 7:30 and 10:00. Churches announce the 2027 schedule closer to the feast, so check it in advance.",
            "Worth knowing: Chernivtsi set up no bathing spots for Epiphany 2026, nor in previous years — the city council cited the security situation caused by the Russian invasion. Blessed water can be collected at churches. Martial law has currently been extended to 29 January 2027, so the format of public events may change: follow local announcements and air-raid alerts.",
          ],
        },
        {
          h: "How to dip into an ice hole safely",
          p: [
            "A plunge into icy water is not a required part of the feast but a real test for the body. Ukraine’s Ministry of Health advises dipping only if you have hardened yourself in advance and are in full health. Pregnant women, children under 6 and people with heart, lung, endocrine or chronic conditions should skip it; older children should dip only under adult supervision.",
            "Dip only in equipped ice holes near the shore where rescuers and medics are on duty. Warm up before going in, enter up to your neck without wetting your head, and never jump in head first. A few seconds in the water is enough: the Ministry of Health suggests 3–5 seconds and at most 2 minutes for the well-hardened, while rescuers advise staying no longer than a minute. Do not “warm up” with alcohol, do not grab metal handrails with bare hands on the way out, dry off at once, put on dry clothes and have a hot tea.",
            "Bukovyna’s mountain rivers — the Cheremosh, the Siret and their tributaries — flow fast, and the ice on them is unreliable. Do not walk on the ice or cut your own hole: if there is no equipped spot nearby, settle for blessed water from the church.",
          ],
        },
        {
          h: "Epiphany in a cottage: warmth after the frost",
          p: [
            "A holiday in the mountains does not have to be extreme. After the morning service and a walk through the snowy forest, Hutir Solonets offers two indoor pools open daily from 08:00 to 22:00, a jacuzzi, a sauna and a wood-fired hot tub under the open sky. The festive supper is easy to cook yourselves: every cottage has a fully equipped kitchen and a large table for the whole group.",
            "The cottages have their own power supply, so light and heat do not depend on outage schedules. If you practise cold exposure, remember that sharp swings between cold and heat put strain on the heart: build up gradually and only when you feel well. We explain how to use a wood-fired hot tub properly in our article “A wood-fired hot tub in the Carpathians: what it is and how to enjoy it”.",
          ],
        },
        {
          h: "How to plan an Epiphany trip",
          p: [
            "The easiest plan is to arrive on 5 January before lunch: check-in is from 14:00, which leaves time to settle in and cook the Eve supper. On the morning of the 6th — the service and the blessing of water; in the afternoon a walk or skiing on the Myhove slopes if the season has opened; in the evening the spa. Check-out is by 11:00 the next day.",
            "If your leave allows, stay until mid-January to see Malanka — our article “Christmas and Malanka in Bukovyna: where to see the festival and what to know” has the details. Ask about prices and terms for January dates when booking. Send us a request — we will check which cottages are free and help you choose a house for your family or group.",
          ],
        },
      ],
    },
  },
  {
    slug: "remote-work-carpathians",
    date: "2026-12-14",
    cover: "/assets/cottage-7-dining.jpg",
    uk: {
      title: "Віддалена робота в Карпатах: тиждень у котеджі в Мигове",
      excerpt:
        "Віддалена робота в Карпатах: як організувати робочий тиждень у котеджі в Мигове — зв’язок, живлення, режим дня, команда і відпочинок після дзвінків.",
      body: [
        {
          p: [
            "Віддалена робота в Карпатах — це шанс змінити краєвид за вікном, не беручи відпустки. Ноутбук на великому дерев’яному столі, ранкова кава з видом на ліс, а після останнього дзвінка — басейн чи чан на дровах. Розповідаємо, як спланувати робочий тиждень у котеджі в Мигове так, щоб і робота не постраждала, і відпочинок відчувся.",
          ],
        },
        {
          h: "Чи можна працювати з гір",
          p: [
            "Для багатьох це вже не питання. Стаття 60-2 Кодексу законів про працю визначає дистанційну роботу як роботу «в будь-якому місці за вибором працівника» з використанням інформаційно-комунікаційних технологій. Працівник сам визначає робоче місце й відповідає за безпечні умови на ньому, а робочий час розподіляє на власний розсуд, якщо трудовий договір не встановлює інше.",
            "Той самий закон гарантує «період відключення» — час відпочинку, коли можна не відповідати на робочі повідомлення, і це не вважається порушенням дисципліни. Його визначають у трудовому договорі. Тож перед поїздкою достатньо узгодити з командою графік і доступність — і можна збирати валізу.",
          ],
        },
        {
          h: "Зв’язок: що перевірити заздалегідь",
          p: [
            "Для віддаленої роботи головне — стабільний інтернет. Наявність і швидкість Wi-Fi у конкретному котеджі уточнюйте під час бронювання, а мобільне покриття в горах залежить від оператора й рельєфу. Перед поїздкою подивіться карту покриття свого оператора для Мигового.",
            "Найнадійніша схема — мати резервний канал: мобільний роутер чи смартфон із пакетом даних від іншого оператора. Важливі відеодзвінки краще не ставити на перший день — спершу перевірте зв’язок на місці, а великі файли завантажте ще вдома.",
          ],
        },
        {
          h: "Світло й тепло без графіків",
          p: [
            "Друга проблема робочого дня в Україні — відключення електрики. Котеджі «Хутора Солонець» мають автономне живлення, тож світло й тепло не залежать від графіків відключень. Ноутбук заряджається, кавомашина працює, а в будинку тепло навіть у морозні дні.",
            "Про всяк випадок візьміть павербанк і зарядні кабелі із запасом: у дорозі й на прогулянці вони знадобляться точно.",
          ],
        },
        {
          h: "Де облаштувати робоче місце",
          p: [
            "Котедж орендується повністю, тож місця вистачить усім. Найзручніше працювати за великим обіднім столом: за ним уміщається ціла компанія, і він добре підходить для ноутбука, другого монітора й блокнотів. У кухні є кавова машина й електрочайник, тож кава завжди під рукою.",
            "Для дзвінків варто домовитися, хто в якій кімнаті: у будинках кілька спалень, тож кожен може зайняти окрему для зустрічей, а вітальню залишити для спільної роботи. У спальнях є кондиціонери. Улітку частину дня можна працювати на терасі — з видом на ліс і гори. Візьміть із собою навушники з мікрофоном: у великій компанії вони рятують від відлуння.",
          ],
        },
        {
          h: "Режим дня: робота і гори",
          p: [
            "Найкраще працює простий ритм. Ранок — коротка прогулянка лісом, який починається одразу біля хутора, або басейн: криті басейни відкриті щодня з 08:00 до 22:00. Потім — зосереджена робота до обіду, коли голова свіжа. Обідня перерва довша, ніж в офісі: вийдіть на сонце, поки світло.",
            "Взимку темніє рано, тому активний відпочинок плануйте на середину дня, а дзвінки й рутинні задачі — на вечір. Після роботи — джакузі, сауна або чан на дровах, а у вихідні — довший маршрут чи схили Мигового. Ідеї для вихідних ми зібрали в статті «Вихідні в Карпатах: план на 2–3 дні в Мигове».",
          ],
        },
        {
          h: "Як не перетворити поїздку на офіс",
          p: [
            "Найчастіша помилка — працювати в горах так само, як удома, лише з іншим фоном у відеодзвінку. Встановіть чіткий кінець робочого дня й вимикайте сповіщення, коли йдете в басейн чи на прогулянку: саме для цього закон і передбачає період відключення.",
            "Плануйте хоча б один повністю вільний день — наприклад, п’ятницю чи суботу — для довшої поїздки: до водоспадів, до зубрів у Берегометі або на схили. І не пакуйте в тиждень усе одразу: краще дві-три яскраві події, ніж щоденний поспіх між дзвінками й маршрутами. Тоді після повернення залишиться відчуття відпочинку, а не втоми.",
          ],
        },
        {
          h: "Робочий тиждень командою",
          p: [
            "Котеджі розраховані на 8–14 гостей, тому найвигідніше їхати не самому, а командою чи кількома сім’ями. Для невеликої компанії це готовий формат виїзної сесії: зранку стратегія за великим столом, удень — прогулянка, ввечері — спільна вечеря біля мангалу. Ніхто не шукає ресторан і таксі, а неформальна розмова біля чану часто дає більше, ніж зустріч у переговорній.",
            "Якщо хтось із колег не залишається на ночівлю, а приїжджає на день, перебування кожного додаткового гостя коштує 800 грн незалежно від тривалості візиту, і в цю суму входять басейни й рушники. Про формат для більших заходів читайте в статті «Корпоратив у Карпатах: як організувати виїзд команди в Мигове».",
          ],
        },
        {
          h: "Що взяти з собою",
          p: [
            "Подовжувач і зарядні пристрої, павербанк, навушники, мобільний роутер або сім-карту іншого оператора, підставку для ноутбука, якщо довго працюєте. Постільна білизна, рушники, фен і засоби гігієни вже є в котеджі, а паркінг безкоштовний, тож у багажник поміститься все потрібне. Повний зимовий список — у статті «Що взяти в Карпати взимку: чекліст для сім’ї».",
          ],
        },
        {
          h: "Як забронювати робочий тиждень",
          p: [
            "Заїзд у котеджі з 14:00, виїзд до 11:00 — зручно приїхати в неділю ввечері й почати тиждень уже в горах. Орієнтовна вартість — від 14 000 грн за добу за будинок; умови для тривалішого проживання й будні дати уточнюйте під час бронювання. Залиште заявку з датами й кількістю людей — ми підберемо котедж і відповімо на питання про зв’язок у конкретному будинку.",
          ],
        },
      ],
    },
    en: {
      title: "Remote work in the Carpathians: a week in a cottage in Myhove",
      excerpt:
        "Remote work in the Carpathians: how to set up a working week in a cottage in Myhove — connectivity, power, daily routine, working as a team and unwinding.",
      body: [
        {
          p: [
            "Remote work in the Carpathians is a chance to change the view from your window without taking leave. A laptop on a big wooden table, morning coffee overlooking the forest, and after the last call a swim or a wood-fired hot tub. Here is how to plan a working week in a cottage in Myhove so that the work does not suffer and the rest still feels like rest.",
          ],
        },
        {
          h: "Can you work from the mountains?",
          p: [
            "For many people this is no longer a question. Article 60-2 of Ukraine’s Labour Code defines remote work as work done “in any place of the employee’s choice” using information and communication technologies. The employee chooses the workplace and is responsible for safe conditions there, and allocates working time at their own discretion unless the employment contract says otherwise.",
            "The same law guarantees a “disconnection period” — rest time when you may ignore work messages without it counting as a breach of discipline. It is set out in the employment contract. So before the trip, simply agree a schedule and availability with your team — and start packing.",
          ],
        },
        {
          h: "Connectivity: what to check in advance",
          p: [
            "For remote work, a stable internet connection comes first. Ask about Wi-Fi availability and speed in your particular cottage when booking; mobile coverage in the mountains depends on the operator and the terrain. Before the trip, check your operator’s coverage map for Myhove.",
            "The most reliable setup is a backup channel: a mobile router or a smartphone with a data plan from a different operator. Avoid scheduling important video calls for the first day — test the connection on site first, and download large files at home.",
          ],
        },
        {
          h: "Light and heat without outage schedules",
          p: [
            "The second challenge of a working day in Ukraine is power cuts. The cottages at Hutir Solonets have their own power supply, so light and heat do not depend on outage schedules. Your laptop charges, the coffee machine works and the house stays warm even in frosty weather.",
            "Just in case, bring a power bank and spare charging cables: you will certainly need them on the road and on walks.",
          ],
        },
        {
          h: "Where to set up your workspace",
          p: [
            "The whole cottage is yours, so there is room for everyone. The most comfortable place to work is the large dining table: it seats the whole group and fits a laptop, a second monitor and notebooks. The kitchen has a coffee machine and an electric kettle, so coffee is always at hand.",
            "For calls, agree who uses which room: the houses have several bedrooms, so everyone can take one for meetings and leave the living room for shared work. The bedrooms have air conditioning. In summer you can spend part of the day working on the terrace with a view of the forest and mountains. Bring a headset with a microphone: in a large group it saves you from echo.",
          ],
        },
        {
          h: "A daily routine: work and mountains",
          p: [
            "A simple rhythm works best. Morning — a short walk in the forest that starts right by the farmstead, or a swim: the indoor pools are open daily from 08:00 to 22:00. Then focused work until lunch, while your head is fresh. Make the lunch break longer than at the office: get outside while it is light.",
            "In winter it gets dark early, so plan active breaks for midday and calls and routine tasks for the evening. After work — the jacuzzi, sauna or wood-fired hot tub, and at the weekend a longer trail or the Myhove slopes. We collected weekend ideas in our article “A weekend in the Carpathians: a 2–3 day plan for Myhove”.",
          ],
        },
        {
          h: "How not to turn the trip into an office",
          p: [
            "The most common mistake is working in the mountains exactly as at home, just with a different video-call background. Set a clear end to the working day and switch off notifications when you head to the pool or out for a walk: that is precisely what the disconnection period in the law is for.",
            "Plan at least one completely free day — say, Friday or Saturday — for a longer outing: to the waterfalls, to the bison in Berehomet or to the slopes. And do not cram everything into one week: two or three memorable outings beat a daily rush between calls and trails. Then you come home feeling rested rather than tired.",
          ],
        },
        {
          h: "A working week as a team",
          p: [
            "The cottages sleep 8–14 guests, so it makes most sense to come not alone but as a team or with several families. For a small company it is a ready-made offsite: strategy at the big table in the morning, a walk in the afternoon, a shared dinner by the barbecue in the evening. Nobody hunts for a restaurant or a taxi, and an informal chat in the hot tub often achieves more than a meeting room.",
            "If a colleague comes just for the day without staying overnight, each additional guest costs 800 UAH regardless of the length of the visit, and that includes the pools and towels. For larger events, see our article “A corporate retreat in the Carpathians: how to plan a team trip to Myhove”.",
          ],
        },
        {
          h: "What to bring",
          p: [
            "An extension cord and chargers, a power bank, a headset, a mobile router or a SIM card from another operator, and a laptop stand if you work long hours. Bed linen, towels, a hairdryer and toiletries are already in the cottage, and parking is free, so everything you need fits in the boot. The full winter list is in our article “What to pack for the Carpathians in winter: a family checklist”.",
          ],
        },
        {
          h: "How to book a working week",
          p: [
            "Check-in is from 14:00 and check-out by 11:00 — handy for arriving on Sunday evening and starting the week already in the mountains. The indicative price is from 14,000 UAH per night for the whole house; ask about terms for longer stays and weekday dates when booking. Send us a request with your dates and the number of people — we will find a cottage and answer your questions about connectivity in that particular house.",
          ],
        },
      ],
    },
  },
  {
    slug: "myhove-day-trip-from-chernivtsi",
    date: "2026-12-14",
    cover: "/assets/pool-outdoor-4.jpg",
    uk: {
      title: "Мигове на один день із Чернівців: що встигнути",
      excerpt:
        "Мигове на один день із Чернівців: дорога за годину, лижі чи ковзанка, коротка стежка, зубри в Берегометі. Орієнтовні ціни сезону 2026/27 і план дня.",
      body: [
        {
          p: [
            "Мигове на один день із Чернівців — найпростіший спосіб вибратися в гори без відпустки й довгих зборів. Село лежить приблизно за 60 км від міста, дорога займає близько години, тож до обіду ви вже на схилі чи лісовій стежці, а ввечері — вдома. Розповідаємо, як доїхати, що встигнути за день у кожен сезон і скільки це орієнтовно коштує.",
          ],
        },
        {
          h: "Як доїхати з Чернівців",
          p: [
            "Найзручніше — автомобілем: близько 60–63 км асфальтом у напрямку Берегомета й Вижниці, приблизно година дороги. У навігаторі шукайте «Мигове». Узимку обов’язкова зимова гума, а в снігопад закладайте більше часу.",
            "Без машини можна поїхати маршруткою «Чернівці — Мигове» з центрального автовокзалу. Розклад змінюється, тож перевірте його напередодні й обов’язково дізнайтеся час останнього рейсу назад. Детальніше про всі варіанти — у статті «Як дістатися до Мигового: з Чернівців, Києва, Львова та Івано-Франківська».",
          ],
        },
        {
          h: "Узимку: лижі, ковзанка, тюбінг",
          p: [
            "Головна зимова причина приїхати — гірськолижний курорт. Тут дві основні траси на 1100 і 1300 метрів, навчальний схил із бебі-ліфтом і траса для тюбінгу. Сезон зазвичай триває з грудня до кінця березня; дату відкриття сезону 2026/27 станом на середину грудня ще не оголосили, тож перед виїздом перевірте, які траси працюють.",
            "Орієнтовні ціни скіпасів на сезон 2026/27 за даними karpaty.rocks: година — 400 грн у будні та 500 грн у вихідні, три години — 700/800 грн, денний (9:00–18:00) — 1000/1150 грн, вечірнє катання (18:00–21:00) — 600/700 грн. За магнітну картку беруть заставу 50 грн. Прокат комплекту для дорослого — орієнтовно 400–450 грн за день. Ціни можуть змінитися, тож уточнюйте їх на касі.",
            "Якщо лижі не для вас, є ковзанка просто неба: за даними курорту, година катання коштує 350 грн, і ковзани входять у вартість. Тюбінг — найвеселіший варіант для дітей.",
          ],
        },
        {
          h: "Коротка стежка замість схилу",
          p: [
            "Біля села є короткі марковані маршрути на годину-дві. «Стіжок» веде на гору над курортом із набором близько 329 метрів, «До вартових Недеї» — до музею просто неба на Малому Стіжку, а «Слідами графа Василька» — лісом, пов’язаним з історією роду Васильків. Узимку беріть накладки-шипи на взуття й повертайтеся засвітла: у грудні темніє ще до п’ятої. Опис маршрутів — у статті «Маршрути біля Мигового: короткі походи, нацпарк і водоспади».",
          ],
        },
        {
          h: "Зубри й нацпарк у Берегометі",
          p: [
            "Дорогою з Чернівців чи назад варто зупинитися в Берегометі — це за кілька кілометрів від Мигового. Тут адміністрація Вижницького національного парку й центр відтворення зубрів, де можна побачити цих велетнів зблизька. За наявними даними, центр працює в будні з 9:00 до 18:00, а у вихідні — за домовленістю, але ця інформація може бути застарілою, тож телефонуйте заздалегідь. Більше — у статті «Вижницький нацпарк і зубри в Берегометі: що побачити».",
          ],
        },
        {
          h: "Улітку й восени",
          p: [
            "У теплий сезон Мигове — це мотузковий парк, скеледром, квадроцикли, ролердром і кінні прогулянки. За пів години дороги — Буковинські водоспади в Розтоках і Сіручок у Товарниці: про те, як поєднати їх в один день, читайте в статті «Водоспади Буковини за один день: Сіручок, Сич і Гуки». Восени до цього додаються гриби й золоті букові ліси.",
          ],
        },
        {
          h: "Що взяти з собою",
          p: [
            "Паспорт або ID-картку, заряджений телефон і павербанк, трохи готівки на дрібні покупки й заставу за картку скіпаса. Термос із гарячим чаєм і перекус виручать на стежці й у черзі до витягу. Узимку — змінні шкарпетки й рукавиці, сонцезахисні окуляри та крем: на снігу сонце пече навіть у мороз.",
            "Якщо їдете з дітьми, покладіть у машину сухий комплект одягу на зворотну дорогу — після тюбінгу й снігових баталій він знадобиться напевно. А тим, хто вперше стає на лижі, варто записатися на заняття в лижній школі: кілька годин з інструктором зекономлять сили й нерви.",
          ],
        },
        {
          h: "Приблизний план дня",
          p: [
            "Виїзд із Чернівців о 8:00, о 9:00 ви вже в Мигове. До обіду — схил або ковзанка, поки людей менше. Обід — у кафе біля курорту або з термосом і бутербродами. Після обіду — коротка стежка чи зупинка в Берегометі. Виїжджайте назад до сутінків, щоб не їхати гірською дорогою в темряві після втомливого дня.",
            "Якщо хочеться ще й вечірнього катання, повертатися доведеться після 21:00 — і саме тоді виникає думка, що день у горах замалий.",
          ],
        },
        {
          h: "Коли одного дня мало",
          p: [
            "Один день — гарне знайомство, але справжній відпочинок починається, коли не треба поспішати назад. Залишившись на ніч, ви можете покататися ввечері, а потім зігрітися в критому басейні, джакузі чи чані на дровах «Хутора Солонець» — він у тихій частині того ж села. Криті басейни працюють щодня з 08:00 до 22:00, у котеджах — кухня, мангал і тераса з видом на гори, а паркінг безкоштовний.",
            "Котеджі розраховані на компанії від 8 до 14 гостей, тож це зручно для кількох сімей чи друзів. Заїзд з 14:00, виїзд до 11:00; орієнтовна вартість — від 14 000 грн за добу за будинок, ціни на конкретні дати уточнюйте під час бронювання. Ідеї на довшу поїздку — у статті «Вихідні в Карпатах: план на 2–3 дні в Мигове». Залиште заявку — підберемо котедж і дати.",
          ],
        },
      ],
    },
    en: {
      title: "A day trip to Myhove from Chernivtsi: what to fit in",
      excerpt:
        "A day trip to Myhove from Chernivtsi: an hour’s drive, skiing or skating, a short trail, bison in Berehomet. 2026/27 prices and a plan for the day.",
      body: [
        {
          p: [
            "A day trip to Myhove from Chernivtsi is the easiest way to get into the mountains without taking leave or packing for days. The village is about 60 km from the city and the drive takes around an hour, so by lunchtime you are on the slope or a forest trail, and in the evening you are home. Here is how to get there, what you can fit into a day in each season and roughly what it costs.",
          ],
        },
        {
          h: "Getting there from Chernivtsi",
          p: [
            "A car is the most convenient: about 60–63 km of tarmac towards Berehomet and Vyzhnytsia, roughly an hour’s drive. Enter “Myhove” in your navigator. Winter tyres are essential in winter, and in snowfall allow extra time.",
            "Without a car you can take the “Chernivtsi — Myhove” minibus from the central bus station. The timetable changes, so check it the day before and be sure to find out when the last bus back leaves. More on all the options in our article “How to get to Myhove from Chernivtsi, Kyiv, Lviv and Ivano-Frankivsk”.",
          ],
        },
        {
          h: "Winter: skiing, skating, tubing",
          p: [
            "The main winter reason to come is the ski resort. It has two main runs of 1,100 and 1,300 metres, a training slope with a baby lift and a tubing track. The season usually runs from December to the end of March; as of mid-December the opening date for 2026/27 has not been announced, so check which runs are open before you set off.",
            "Indicative ski pass prices for 2026/27 according to karpaty.rocks: one hour — 400 UAH on weekdays and 500 UAH at weekends, three hours — 700/800 UAH, a day pass (9:00–18:00) — 1,000/1,150 UAH, evening skiing (18:00–21:00) — 600/700 UAH. The magnetic card requires a 50 UAH deposit. An adult rental set costs roughly 400–450 UAH a day. Prices may change, so check at the ticket office.",
            "If skiing is not for you, there is an open-air ice rink: according to the resort, an hour of skating costs 350 UAH with skates included. Tubing is the most fun option for children.",
          ],
        },
        {
          h: "A short trail instead of the slope",
          p: [
            "Near the village there are short marked trails of an hour or two. “Stizhok” climbs the hill above the resort with about 329 metres of ascent, “To the Guardians of Nedeia” leads to an open-air museum on Malyi Stizhok, and “In the Footsteps of Count Wassilko” goes through forest linked to the history of the Wassilko family. In winter bring ice grips for your boots and be back before dark: in December it gets dark before five. Route descriptions are in our article “Trails near Myhove: short hikes, a national park and waterfalls”.",
          ],
        },
        {
          h: "Bison and the national park in Berehomet",
          p: [
            "On the way from Chernivtsi or back, stop in Berehomet, a few kilometres from Myhove. It is home to the administration of Vyzhnytsia National Park and a bison breeding centre where you can see these giants up close. According to available information, the centre is open on weekdays from 9:00 to 18:00 and at weekends by arrangement, but this may be out of date, so call ahead. More in our article “Vyzhnytsia National Park and the bison of Berehomet”.",
          ],
        },
        {
          h: "Summer and autumn",
          p: [
            "In the warm season Myhove offers a rope park, a climbing wall, quad bikes, a roller rink and horse riding. Half an hour away are the Bukovyna Waterfalls in Roztoky and Siruchok in Tovarnytsia: see our article “Bukovyna waterfalls in one day: Siruchok, Sych and the Huks” for how to combine them. In autumn, add mushrooms and golden beech forests.",
          ],
        },
        {
          h: "What to bring",
          p: [
            "A passport or ID card, a charged phone and a power bank, and some cash for small purchases and the ski pass card deposit. A thermos of hot tea and a snack come in handy on the trail and in the lift queue. In winter — spare socks and gloves, sunglasses and sunscreen: on snow the sun burns even in frost.",
            "If you are travelling with children, leave a dry set of clothes in the car for the drive home — after tubing and snowball fights you will definitely need it. And first-timers on skis should book a lesson at the ski school: a few hours with an instructor save both energy and nerves.",
          ],
        },
        {
          h: "A rough plan for the day",
          p: [
            "Leave Chernivtsi at 8:00 and you are in Myhove by 9:00. Before lunch — the slope or the rink, while it is less busy. Lunch at a café near the resort or from a thermos and sandwiches. After lunch — a short trail or a stop in Berehomet. Head back before dusk so you are not driving a mountain road in the dark after a tiring day.",
            "If you also want evening skiing, you will be heading home after 21:00 — and that is usually when you realise one day in the mountains is not enough.",
          ],
        },
        {
          h: "When one day is not enough",
          p: [
            "One day is a good introduction, but real rest begins when you do not have to rush back. Stay the night and you can ski in the evening, then warm up in the indoor pool, jacuzzi or wood-fired hot tub at Hutir Solonets, in a quiet part of the same village. The indoor pools are open daily from 08:00 to 22:00, the cottages have a kitchen, a barbecue and a terrace with mountain views, and parking is free.",
            "The cottages are designed for groups of 8 to 14 guests, which suits several families or friends. Check-in is from 14:00, check-out by 11:00; the indicative price is from 14,000 UAH per night for the whole house, and prices for specific dates are confirmed when booking. For a longer trip, see our article “A weekend in the Carpathians: a 2–3 day plan for Myhove”. Send us a request — we will find a cottage and dates for you.",
          ],
        },
      ],
    },
  },
  {
    slug: "mahura-lunhul-peaks",
    date: "2026-12-07",
    cover: "/assets/cottage-1-2.jpg",
    uk: {
      title: "Вершини біля Мигового: похід на Магуру і Лунгул",
      excerpt:
        "Магура (1313 м) і Лунгул (1377 м) — найближчі справжні вершини біля Мигового. Як дістатися, коли йти, прикордонна смуга і чим замінити похід узимку.",
      body: [
        {
          p: [
            "Вершини біля Мигового — це не лише невеликий Стіжок над курортом. За пів години дороги на південь, над селом Долішній Шепіт, піднімаються Магура (1313 м) і Лунгул (1377 м) — дві гори, з яких відкриваються хвилі Буковинських Карпат. Розповідаємо, що це за вершини, як до них дістатися, коли варто йти і що врахувати, щоб похід був безпечним.",
          ],
        },
        {
          h: "Магура: гора над перевалом Шурдин",
          p: [
            "Магура (часто пишуть Маґура) — гора заввишки 1313 метрів у Покутсько-Буковинських Карпатах, на хребті Довгий Грунь. Вона стоїть на південь від села Долішній Шепіт, приблизно за 4,4 км від нього, і здіймається просто біля перевалу Шурдин (1173 м). Від Мигового до неї близько 23 км.",
            "Слово «магура» в Карпатах означає окрему високу гору, тому вершин із такою назвою багато — є Магура біля Татарова, біля Славського, у Польщі. У навігаторі шукайте саме Маґуру у Вижницькому районі, біля Шепота, щоб не прокласти маршрут в іншу область.",
          ],
        },
        {
          h: "Лунгул: найвища точка цього хребта",
          p: [
            "Лунгул (або Лунгуль) — вершина заввишки 1377,4 метра на межі колишніх Вижницького і Путильського районів. До неї близько 7,7 км від Долішнього Шепота і приблизно 25 км від Мигового. Обидві гори розташовані недалеко одна від одної, приблизно за 4 км від перевалу Шурдин, тож досвідчені туристи іноді поєднують їх в одному поході.",
            "Інколи Лунгул називають найвищою точкою «цієї частини Карпат», але це не найвища гора Буковини. Першість належить Яровиці (1586,9 м) у Черемоському нацпарку. Для походу від Мигового Лунгул — просто найвища з близьких вершин.",
          ],
        },
        {
          h: "Як дістатися до старту",
          p: [
            "Дорога з Мигового веде через Берегомет на Долішній Шепіт. До села — асфальт, далі ґрунтова дорога через перевал Шурдин на Руську, яка працює лише з весни до осені. Ділянку Долішній Шепіт — Руська закрили на зиму з 1 листопада 2026 до 30 квітня 2027 року, тож у цей сезон під’їхати до перевалу не вийде.",
            "Для дуже витривалих є варіант пішки: маршрут «Мигове — Долішній Шепіт» має близько 20 км, приблизно 8 годин ходу і 510 метрів набору висоти. Але це повний день лише в один бік, тому більшості зручніше доїхати автомобілем до Шепота й починати підйом звідти.",
          ],
        },
        {
          h: "Маршрут і орієнтування",
          p: [
            "На Магуру й Лунгул немає такої облаштованої стежки з інформаційними стендами, як на еко-маршрутах довкола Мигового. Тож завантажте офлайн-карту або GPS-трек заздалегідь, бо мобільний зв’язок у горах буває нестабільним. Довжину й час підйому оцінюйте за трековою картою і з запасом: лісові дороги після дощів розмиваються, а на полонинах легко загубити стежку в тумані.",
            "Виходьте зранку, щоб повернутися до сутінків. Розкажіть рідним, куди йдете і коли плануєте повернутися. А перед виходом зареєструйте групу в ДСНС: це можна зробити на сайті Чернівецького управління, у застосунку «Порятунок» або в найближчому підрозділі. Вкажіть маршрут, час, кількість людей і контакти.",
          ],
        },
        {
          h: "Прикордонна смуга: перевірте заздалегідь",
          p: [
            "У Чернівецькій області діє п’ятикілометрова прикордонна смуга, і для перебування в ній потрібен безкоштовний дозвіл прикордонників. Серед населених пунктів, що належать до відділу «Селятин», є Шепіт, Сарата і Руська. Дозвіл оформлюють через електронну пошту прикордонного загону, а розгляд може тривати до 10 днів, тож подавайте заявку щонайменше за два тижні до поїздки.",
            "Ми не змогли знайти однозначних даних, чи потрапляють самі вершини в смугу, тому перевіряйте свій маршрут у прикордонників перед виходом. Узимку, з 1 листопада до 31 березня, в’їзд до смуги дозволений лише з 08:00 до 16:00. Чоловікам 18–60 років варто мати при собі військово-облікові документи.",
          ],
        },
        {
          h: "Коли йти: найкращий сезон",
          p: [
            "Оптимальний час для Магури й Лунгулу — з кінця травня до жовтня, коли відкрита дорога через Шурдин, а день досить довгий. Влітку найдовший світловий день, восени — найкрасивіше: ліси горять жовтим і червоним, а вранці долини затягує туманом.",
            "Узимку ці вершини — справа для підготовлених груп зі спорядженням. Глибокий сніг, ранні сутінки і закрита дорога роблять похід значно довшим і небезпечнішим. Гірські рятувальники в сильні снігопади прямо закликають не ходити в гори: так було, наприклад, у січні 2026 року. Тож якщо приїжджаєте взимку, лишіть вершини на літо.",
          ],
        },
        {
          h: "Що робити взимку замість вершин",
          p: [
            "Біля самого Мигового є три марковані стежки, які взимку перетворюються на тихі засніжені прогулянки: «Слідами графа Василька» (3,3 км, близько години), «Стіжок» (3,5 км, півтори години) і «До вартових Недеї» (5,4 км, близько двох годин) до музею просто неба на Малому Стіжку. Детально про них — у статті «Маршрути біля Мигового: короткі походи, нацпарк і водоспади».",
            "А якщо хочеться зими без лиж і великих походів, загляньте в статтю «Мигове взимку без лиж: ковзанка, тюбінг, ліс і SPA». Для тих, хто планує серйозний маршрут улітку, є дводенні стежки Черемоського нацпарку від Шепота на Томнатик (1565 м) і Яровицю.",
          ],
        },
        {
          h: "Що взяти і де відпочити після",
          p: [
            "Базовий набір для гірського дня: трекінгове взуття з протектором, одяг шарами, дощовик, шапка навіть улітку, 1,5–2 літри води на людину, перекус, ліхтарик, павербанк, аптечка й документи. Погода на висоті понад 1300 метрів змінюється за годину, тож теплий шар потрібен у будь-який сезон.",
            "Після цілого дня на хребті найкраще повернутися в тепло. На «Хуторі Солонець» два криті басейни працюють щодня з 08:00 до 22:00, а ще є джакузі, сауна і чан на дровах — про чан варто домовитися заздалегідь. Котеджі на 8–14 гостей орендуються повністю, тож уся група відпочиває під одним дахом. Залиште заявку з датами й кількістю гостей — ми передзвонимо, підберемо котедж і підкажемо, які маршрути найкращі саме у ваш сезон.",
          ],
        },
      ],
    },
    en: {
      title: "Peaks near Myhove: hiking Mahura and Lunhul",
      excerpt:
        "Mahura (1,313 m) and Lunhul (1,377 m) are the nearest real peaks to Myhove. How to get there, when to go, the border zone and what to do instead in winter.",
      body: [
        {
          p: [
            "The peaks near Myhove are more than the small Stizhok above the resort. Half an hour’s drive south, above the village of Dolishnii Shepit, rise Mahura (1,313 m) and Lunhul (1,377 m) — two mountains with views over the waves of the Bukovynian Carpathians. Here is what these peaks are, how to reach them, when to go and what to keep in mind for a safe hike.",
          ],
        },
        {
          h: "Mahura: the mountain above Shurdyn pass",
          p: [
            "Mahura (also spelled Magura) is a 1,313-metre mountain in the Pokuttia-Bukovyna Carpathians, on the Dovhyi Hrun ridge. It stands south of Dolishnii Shepit, about 4.4 km from the village, and rises right next to Shurdyn pass (1,173 m). It is roughly 23 km from Myhove.",
            "In the Carpathians “magura” simply means a prominent high mountain, so there are many peaks with this name — near Tatariv, near Slavske, in Poland. In your navigation app, look for the Mahura in Vyzhnytsia district near Shepit, so you do not end up routing to another region.",
          ],
        },
        {
          h: "Lunhul: the high point of the ridge",
          p: [
            "Lunhul (also Lunhul’) is a 1,377.4-metre summit on the boundary of the former Vyzhnytsia and Putyla districts. It is about 7.7 km from Dolishnii Shepit and around 25 km from Myhove. The two mountains are close to each other, each about 4 km from Shurdyn pass, so experienced hikers sometimes combine them in one outing.",
            "Lunhul is sometimes called the highest point of “this part of the Carpathians”, but it is not the highest mountain in Bukovyna. That title belongs to Yarovytsia (1,586.9 m) in Cheremoskyi National Park. For a hike from Myhove, Lunhul is simply the highest of the nearby peaks.",
          ],
        },
        {
          h: "Getting to the trailhead",
          p: [
            "The road from Myhove runs through Berehomet to Dolishnii Shepit. It is asphalt as far as the village, then a gravel road continues over Shurdyn pass to Ruska, open only from spring to autumn. The Dolishnii Shepit – Ruska section is closed for the winter from 1 November 2026 to 30 April 2027, so this season you cannot drive up to the pass.",
            "For very fit walkers there is an on-foot option: the Myhove – Dolishnii Shepit route is about 20 km, roughly 8 hours and 510 metres of ascent. But that is a full day one way, so most people prefer to drive to Shepit and start the climb from there.",
          ],
        },
        {
          h: "Route and navigation",
          p: [
            "Mahura and Lunhul do not have a fully equipped trail with information boards like the nature trails around Myhove. Download an offline map or a GPS track in advance, as mobile coverage in the mountains can be patchy. Estimate distance and climbing time from a trail map and add a margin: forest roads wash out after rain, and on the meadows it is easy to lose the path in fog.",
            "Set off in the morning so you are back before dusk. Tell your family where you are going and when you plan to return. Before you go, register your group with the State Emergency Service (DSNS): you can do it on the Chernivtsi DSNS website, in the “Poriatunok” app or at the nearest unit. Give your route, times, group size and contacts.",
          ],
        },
        {
          h: "The border zone: check in advance",
          p: [
            "Chernivtsi region has a five-kilometre border strip, and staying in it requires a free permit from the border guards. Shepit, Sarata and Ruska are among the settlements covered by the Seliatyn border unit. You apply for the permit by email to the border detachment, and processing can take up to 10 days, so apply at least two weeks before your trip.",
            "We could not find clear information on whether the summits themselves lie inside the strip, so check your route with the border guards before setting out. In winter, from 1 November to 31 March, entry to the strip is allowed only from 08:00 to 16:00. Men aged 18–60 should carry their military registration documents.",
          ],
        },
        {
          h: "When to go: the best season",
          p: [
            "The best time for Mahura and Lunhul is from late May to October, when the road over Shurdyn is open and the days are long. Summer gives the longest days; autumn is the most beautiful, with forests turning yellow and red and morning mist filling the valleys.",
            "In winter these peaks are for experienced groups with proper gear. Deep snow, early dusk and the closed road make the hike much longer and riskier. During heavy snowfall mountain rescuers explicitly ask people to stay out of the mountains, as they did in January 2026. So if you are coming in winter, save the summits for summer.",
          ],
        },
        {
          h: "What to do in winter instead",
          p: [
            "Right by Myhove there are three waymarked trails that become quiet snowy walks in winter: “In the Footsteps of Count Wassilko” (3.3 km, about an hour), Stizhok (3.5 km, an hour and a half) and “To the Guardians of Nedeia” (5.4 km, about two hours) to the open-air museum on Malyi Stizhok. More on them in “Trails near Myhove: short hikes, a national park and waterfalls”.",
            "If you want a winter break without skis or big hikes, have a look at “Myhove in winter without skiing: skating, tubing and a spa”. And for a serious summer route, Cheremoskyi National Park has two-day trails from Shepit to Tomnatyk (1,565 m) and Yarovytsia.",
          ],
        },
        {
          h: "What to bring and where to rest afterwards",
          p: [
            "The basics for a mountain day: hiking boots with a good tread, layers, a rain jacket, a hat even in summer, 1.5–2 litres of water per person, snacks, a torch, a power bank, a first-aid kit and your documents. Weather above 1,300 metres can change within an hour, so carry a warm layer in any season.",
            "After a full day on the ridge, the best thing is to come back to the warmth. At Hutir Solonets two indoor pools are open daily from 08:00 to 22:00, and there is also a jacuzzi, a sauna and a wood-fired hot tub — book the hot tub in advance. Cottages for 8–14 guests are rented as a whole, so the entire group stays under one roof. Leave a request with your dates and number of guests — we will call you back, find a cottage and suggest the best routes for your season.",
          ],
        },
      ],
    },
  },
  {
    slug: "bukovynian-cuisine",
    date: "2026-12-07",
    cover: "/assets/cottage-3-kitchen.jpg",
    uk: {
      title: "Буковинська кухня: що скуштувати в Карпатах",
      excerpt:
        "Буковинська кухня: банош і кулеша, мамалиґа й малай, гуцульський борщ, бринза, голубці та страви Святвечора. Що скуштувати і що приготувати в котеджі.",
      body: [
        {
          p: [
            "Буковинська кухня — одна з найцікавіших в Україні, бо тут століттями жили поруч українці й гуцули, румуни й молдовани, євреї, поляки та німці. У горах довкола Вижниці й Путили готують гуцульські страви з кукурудзяного борошна, бринзи й грибів, а ближче до Чернівців і Сторожинця — мамалиґу, малай і капусняк із румунським та бессарабським корінням. Розповідаємо, що варто скуштувати на Буковині і що легко приготувати самим у котеджі.",
          ],
        },
        {
          h: "Банош і кулеша: гуцульська класика",
          p: [
            "Банош — головна страва карпатських гір. Це дрібна кукурудзяна крупа, яку варять на сметані або вершках із невеликою кількістю води 25–35 хвилин, постійно помішуючи. Подають із бринзою і шкварками, часто ще з цибулею та грибами. Буває пісний банош із грибами, із зеленню, з копченим м’ясом і навіть солодкий — із бринзою та медом. За гуцульським повір’ям, справжній банош має готувати чоловік.",
            "Кулеша — простіша родичка баношу: кукурудзяну крупу варять на воді, доки маса не загусне, а потім ріжуть ниткою на шматки. Її їдять із бринзою, салом або сметаною. Ситно, дешево і дуже по-гірськи — саме те після прогулянки на морозі.",
          ],
        },
        {
          h: "Мамалиґа, малай і точя",
          p: [
            "Мамалиґа — теж страва з кукурудзяної крупи, і любов до неї в частині Буковини пов’язують із молдовською кулінарною традицією. Її подають як гарнір до м’яса, грибів чи бринзи замість хліба.",
            "Малай — запечений пиріг із кукурудзяного і пшеничного борошна на кисляку з яйцями, часто з вишнями. Етнограф Микола Шкрибляк записав його рецепт у Старій Красношорі й називає малай переважно румунською та молдовською національною стравою. А в Сторожинецькому районі готують точю, або тоцю: терту картоплю з яйцями й сметаною запікають і подають із маслом, шкварками чи сметаною.",
          ],
        },
        {
          h: "Бринза, будз, вурда і гуслянка",
          p: [
            "Карпатські сири — окрема тема. Бринза солона й пружна, її кришать у банош, вареники й салати. Будз — молодий сир, з якого потім роблять бринзу. Вурду отримують із сироватки, що лишається після сироваріння, а жентиця — це вже те, що лишається після вурди. Гуслянка — гуцульський кисломолочний напій: молоко кип’ятять, остуджують до температури тіла й заквашують.",
            "Гуцульська бринза має статус географічного зазначення в Україні — її виготовляють з овечого й коров’ячого молока за давніми правилами. Купувати сир краще на ринку у місцевих господарів: там його можна скуштувати перед покупкою.",
          ],
        },
        {
          h: "Борщ і капусняк",
          p: [
            "Гуцульський борщ на Буковині відрізняється від київського. У селі Багна біля Вижниці його варять на квашеному буряку з копченими реберцями, квасолею, картоплею та капустою, приправляють сушеним кропом і чебрецем, а наприкінці додають квашений помідор. Традиційно — на дров’яній плиті, яку тут називають шпаргатом. До речі, культуру приготування українського борщу ЮНЕСКО внесло до списку нематеріальної культурної спадщини.",
            "На півночі краю знають капусняк по-бессарабськи: свинячі реберця, квашена капуста, гриби, картопля, пшоно і сметана, запечені в глиняному горщику. Це густа страва, яка може бути і першою, і другою водночас.",
          ],
        },
        {
          h: "Голубці, вареники і гриби",
          p: [
            "Голубці на Буковині загортають і у свіже, і у квашене капустяне листя, а начинка залежить від села й нагоди: рис із грибами, у гуцульських селах — кукурудзяна крупа. Вареники, які тут часто називають пирогами, ліплять із картоплею, капустою, солоним чи солодким сиром, грибами, маком.",
            "Грибна юшка — з сушених грибів, підсмаженого борошна й цибулі; взимку вона особливо доречна. Серед святкових страв згадують і короп, обсмажений у кукурудзяному борошні, і нáчинку — святкову м’ясну страву. А фарширована риба потрапила в буковинську кухню з єврейської традиції і досі подається на весіллях і хрестинах.",
          ],
        },
        {
          h: "Святвечір по-буковинськи",
          p: [
            "Залежно від парафії, у селах Буковини Різдво святкують 25 грудня або 7 січня. Основа святвечірнього столу — кутя з пшениці, маку, меду й горіхів та узвар. Далі господині ставлять пісний борщ, вареники з капустою, картоплею чи грибами, гриби, тушковану капусту, голубці, квасолю, горох і пампушки. За традицією страв має бути дванадцять, і часто їх навіть бракує, тож на стіл додають соління, колач або хліб.",
            "Рибу на Святвечір готують часто, хоча піст суворий і церква її не благословляє. Колядників на Буковині зустрічають столом зі свічкою й колачем. За даними Суспільного, повний святвечірній стіл у Чернівцях у грудні 2025 року коштував орієнтовно 2000 грн. Про зимові свята краю ми писали в статті «Різдво та Маланка на Буковині: де побачити свято і що варто знати».",
          ],
        },
        {
          h: "Де купити продукти",
          p: [
            "Найбільший вибір — у Чернівцях. Калинівський ринок розташований приблизно за 3 км на північ від центру, до нього їздять маршрутки від вокзалу. На Центральному ринку купують продукти до святкового столу. Агропродовольчі ринки є також у Вижниці й Путилі — дні й години роботи уточнюйте на місці.",
            "Що варто взяти дорогою: кукурудзяну крупу на банош, бринзу, сушені гриби, квашену капусту чи буряк, домашню сметану й шкварки. Більшість цих продуктів добре переносить дорогу, а вдома нагадуватиме про поїздку.",
          ],
        },
        {
          h: "Готуємо буковинські страви в котеджі",
          p: [
            "У кожному котеджі «Хутора Солонець» повністю обладнана кухня, великий обідній стіл і мангал, тож банош на сніданок чи казан борщу на всю компанію — цілком реальний план. Розподіліть обов’язки: хтось варить банош, хтось смажить шкварки, хтось накриває стіл. Про те, як нагодувати велику групу без зайвого клопоту, читайте в статті «Новорічне меню для компанії в котеджі: план на 10–14 людей».",
            "Котеджі розраховані на 8–14 гостей і орендуються повністю, а після ситної вечері можна зануритися в теплий басейн чи чан на дровах. Залиште заявку з датами й кількістю гостей — ми передзвонимо, підберемо котедж і підкажемо, де найкраще купити місцеві продукти дорогою.",
          ],
        },
      ],
    },
    en: {
      title: "Bukovynian cuisine: what to try in the Carpathians",
      excerpt:
        "Bukovynian cuisine: banosh and kulesha, mamalyga and malai, Hutsul borshch, bryndza, holubtsi and Christmas Eve dishes. What to try and cook in a cottage.",
      body: [
        {
          p: [
            "Bukovynian cuisine is one of the most interesting in Ukraine, because for centuries Ukrainians and Hutsuls, Romanians and Moldovans, Jews, Poles and Germans lived side by side here. In the mountains around Vyzhnytsia and Putyla people cook Hutsul dishes from cornmeal, bryndza cheese and mushrooms, while closer to Chernivtsi and Storozhynets you find mamalyga, malai and kapusniak with Romanian and Bessarabian roots. Here is what to try in Bukovyna and what is easy to cook yourself in a cottage.",
          ],
        },
        {
          h: "Banosh and kulesha: Hutsul classics",
          p: [
            "Banosh is the signature dish of the Carpathian mountains. Fine cornmeal is cooked in sour cream or cream with a little water for 25–35 minutes, stirred constantly. It is served with bryndza and crispy pork cracklings (shkvarky), often with onion and mushrooms. There is a Lenten banosh with mushrooms, one with herbs, one with smoked meat and even a sweet one with bryndza and honey. According to Hutsul belief, real banosh should be cooked by a man.",
            "Kulesha is banosh’s simpler cousin: cornmeal is boiled in water until thick, then cut into slices with a thread. It is eaten with bryndza, salo or sour cream. Filling, cheap and very much a mountain dish — just right after a walk in the frost.",
          ],
        },
        {
          h: "Mamalyga, malai and tocha",
          p: [
            "Mamalyga is also made from corn grits, and the love for it in parts of Bukovyna is linked to the Moldovan culinary tradition. It is served instead of bread, as a side to meat, mushrooms or bryndza.",
            "Malai is a baked pie of cornmeal and wheat flour made with soured milk and eggs, often with cherries. Ethnographer Mykola Shkryblyak recorded the recipe in Stara Krasnoshora and describes malai as mainly a Romanian and Moldovan national dish. In Storozhynets district they make tocha (or totsia): grated potato with eggs and sour cream, baked and served with butter, cracklings or sour cream.",
          ],
        },
        {
          h: "Bryndza, budz, vurda and huslianka",
          p: [
            "Carpathian cheeses are a subject of their own. Bryndza is salty and springy, crumbled into banosh, dumplings and salads. Budz is a young cheese that is later turned into bryndza. Vurda is made from the whey left over from cheesemaking, and zhentytsia is what remains after vurda. Huslianka is a Hutsul fermented milk drink: milk is boiled, cooled to body temperature and soured with a starter.",
            "Hutsul bryndza has geographical indication status in Ukraine and is made from sheep’s and cow’s milk according to traditional rules. It is best bought at a market from local farmers, where you can taste before you buy.",
          ],
        },
        {
          h: "Borshch and kapusniak",
          p: [
            "Hutsul borshch in Bukovyna is different from the Kyiv version. In the village of Bahna near Vyzhnytsia it is made with fermented beetroot, smoked ribs, beans, potato and cabbage, seasoned with dried dill and thyme, with a pickled tomato added at the end. Traditionally it is cooked on a wood-fired stove called a shparhat. Incidentally, UNESCO has inscribed the culture of Ukrainian borshch cooking on its list of intangible cultural heritage.",
            "In the north of the region people know Bessarabian-style kapusniak: pork ribs, sauerkraut, mushrooms, potato, millet and sour cream, baked in a clay pot. It is thick enough to be both soup and main course.",
          ],
        },
        {
          h: "Holubtsi, dumplings and mushrooms",
          p: [
            "Holubtsi (stuffed cabbage rolls) in Bukovyna are wrapped in fresh or fermented cabbage leaves, and the filling depends on the village and occasion: rice with mushrooms or, in Hutsul villages, cornmeal. Varenyky, often called pyrohy here, are filled with potato, cabbage, salty or sweet cheese, mushrooms or poppy seed.",
            "Mushroom soup is made from dried mushrooms, toasted flour and onion — especially welcome in winter. Festive dishes include carp fried in cornmeal and nachynka, a celebratory meat dish. Gefilte fish came into Bukovynian cooking from the Jewish tradition and is still served at weddings and christenings.",
          ],
        },
        {
          h: "Christmas Eve, Bukovyna style",
          p: [
            "Depending on the parish, Bukovynian villages celebrate Christmas on 25 December or on 7 January. The heart of the Christmas Eve table is kutia — wheat with poppy seed, honey and walnuts — and uzvar, a dried-fruit drink. Then come Lenten borshch, varenyky with cabbage, potato or mushrooms, mushrooms, stewed cabbage, holubtsi, beans, peas and pampushky doughnuts. Tradition calls for twelve dishes, and often there are not quite enough, so pickles, a kolach loaf or bread are added.",
            "Fish is often served on Christmas Eve, even though the fast is strict and the church does not bless it. Carollers in Bukovyna are welcomed with a table holding a candle and a kolach. According to Suspilne, a full Christmas Eve table in Chernivtsi cost roughly UAH 2,000 in December 2025. We wrote about the region’s winter festivities in “Christmas and Malanka in Bukovyna: where to see the festival and what to know”.",
          ],
        },
        {
          h: "Where to buy local food",
          p: [
            "Chernivtsi has the widest choice. Kalynivskyi market is about 3 km north of the centre, with minibuses from the railway station. The Central market is where locals shop for the festive table. There are also food markets in Vyzhnytsia and Putyla — check opening days and hours locally.",
            "Worth picking up on the way: cornmeal for banosh, bryndza, dried mushrooms, sauerkraut or fermented beetroot, homemade sour cream and cracklings. Most of these travel well and will remind you of the trip once you are home.",
          ],
        },
        {
          h: "Cooking Bukovynian dishes in a cottage",
          p: [
            "Every cottage at Hutir Solonets has a fully equipped kitchen, a big dining table and a barbecue, so banosh for breakfast or a pot of borshch for the whole group is a very realistic plan. Share the jobs: someone stirs the banosh, someone fries the cracklings, someone sets the table. For feeding a big group without fuss, see “A New Year menu for a group in a cottage: a plan for 10–14”.",
            "The cottages sleep 8–14 guests and are rented as a whole, and after a hearty dinner you can sink into a warm pool or the wood-fired hot tub. Leave a request with your dates and number of guests — we will call you back, find a cottage and tell you where best to buy local produce on the way.",
          ],
        },
      ],
    },
  },
  {
    slug: "solonets-history",
    date: "2026-12-07",
    cover: "/assets/cottage-5-exterior-2.jpg",
    uk: {
      title: "Урочище Солонець у Мигове: історія місця і солоного джерела",
      excerpt:
        "Урочище Солонець у Мигове: звідки назва, легенда про солоне джерело, мінеральні води, австрійські пошуки солі на Буковині та історія села.",
      body: [
        {
          p: [
            "Урочище Солонець у Мигове — тиха лісова місцевість на околиці села, де сьогодні стоїть «Хутір Солонець». Назва тут старша за будь-які котеджі: так цей куточок здавна називають місцеві жителі. Розповідаємо, звідки вона взялася, що означає слово «солонець», як на Буковині шукали сіль ще за Австрії і що відомо про історію самого Мигового.",
          ],
        },
        {
          h: "Легенда про солоне джерело",
          p: [
            "За місцевими переказами, своєю назвою урочище завдячує природному джерелу з характерно солонуватою на смак водою. Саме воно стало прикметою місця, за якою його відрізняли від сусідніх схилів і долин. Звідси і назва вулиці, на якій розташований хутір, — Солоницька.",
            "Про цю місцевість згадують і туристичні довідники. Портал karpaty.rocks пише, що урочище Солонець здавна відоме своїми джерелами мінеральної води, а саме Мигове — село, яке славиться мінеральними джерелами. Тож легенда про незвичайну воду має цілком реальне підґрунтя.",
          ],
        },
        {
          h: "Мінеральні джерела: що варто знати гостям",
          p: [
            "Карпатські джерела різні: в одних вода м’яка й прісна, в інших — насичена солями й мінералами, з виразним присмаком. Саме такі джерела здавна давали назви урочищам і селам. Але вода з неперевіреного джерела — не те саме, що лікувальна мінеральна вода в пляшці: її склад ніхто не аналізував, і після дощів він може змінюватися.",
            "Тому милуйтеся джерелами на прогулянці, а для пиття беріть бутильовану воду. Якщо цікавить лікування мінеральними водами, краще порадитися з лікарем і обирати воду з відомим складом. А для відновлення після прогулянок у горах на хуторі є басейни, сауна і чан.",
          ],
        },
        {
          h: "Що означає слово «солонець»",
          p: [
            "Корінь тут прозорий — «солоний». У ґрунтознавстві солонцем називають засолений ґрунт. А лісники й мисливці знають інше значення: солонці — це місця, де викладають сіль для диких тварин. Сіль потрібна козулям, оленям, зайцям і кабанам для обміну речовин, а взимку, в морози, вона їм потрібна ще більше. Природні солоні джерела й виходи солі звірі знаходять самі і приходять до них роками.",
            "Назв, пов’язаних із сіллю, на Буковині чимало. Румунський історик Васіле Дякон, який досліджував такі «галотопоніми» краю, пише, що їхня різноманітність і походження з різних мов свідчать: джерела солі тут були поширеними, а самі назви часом підказують, як люди ними користувалися.",
          ],
        },
        {
          h: "Сіль у Карпатах: товар, який охороняла держава",
          p: [
            "Сіль століттями була одним із найцінніших товарів Карпат. У Галичині цілі міста виросли довкола солоних джерел: солеварня в Дрогобичі відома з XIII століття, у Болехові — з 1546 року. Ропу, тобто насичену сіллю воду, черпали з криниць і виварювали в широких панвах, доки не лишалися кристали.",
            "Держава тримала на сіль монополію і постійно полювала на нелегальних солеварів. На межі XIX–XX століть в Австро-Угорщині працювали солеварні в Болехові, Долині, Дрогобичі, Косові, Делятині, Стебнику, Калуші, а на Буковині — у Качиці, яка нині належить Румунії.",
          ],
        },
        {
          h: "1783 рік: австрійці шукають сіль біля Берегомета",
          p: [
            "Найцікавіший факт для нашого урочища знайшовся в архівах. Восени 1783 року, невдовзі після того, як Буковина відійшла до Австрії, адміністрація у Львові відправила сюди експедицію на чолі з Йоганном Таддеусом Пайтнером фон Ліхтенфельсом разом із геологом. Мета — дослідити солоні джерела краю, щоб не купувати сіль у Молдови.",
            "Експерти визначали концентрацію солі в кожному джерелі трьома способами, і серед досліджених місць були Вижниця й Берегомет — найближчі сусіди Мигового. Історія закінчилася указом імператора Франца II від 1798 року, який заборонив ввозити сіль на Буковину. Чи потрапило до списку саме джерело в урочищі Солонець, невідомо, але воно було частиною тієї самої «солоної» карти краю.",
          ],
        },
        {
          h: "Мигове: коротка історія села",
          p: [
            "За даними туристичного порталу karpaty.rocks, перша згадка про Мигове датується 1775 роком. Спершу село було частиною сусідніх Луківців і відокремилося від них у 1776 році. Назву пов’язують із річкою Мигівкою, а старожили досі кажуть «Нигово». Румунською село називається Mihova.",
            "Як і вся Буковина, Мигове пережило кілька держав: Габсбурзьку монархію, з 1918 року — Румунію, з 1940-го — радянську владу. Сьогодні село належить до Берегометської громади Вижницького району і відоме передусім гірськолижним курортом та тихими лісами довкола.",
          ],
        },
        {
          h: "Графи Васильки і сусідній Берегомет",
          p: [
            "Поруч, у Берегометі, була родова садиба Васильків — давнього молдовського боярського роду. Граф Георг Василько фон Серецький (1864–1940) народився і помер у Берегометі, а його сини народилися в берегометському замку. Титул графа Георг і його брати отримали від імператора Карла I в 1918 році, а сам Георг, як і барон Олександр Василько, був крайовим президентом Буковини.",
            "Пам’ять про рід збереглася в назві короткої стежки біля Мигового — «Слідами графа Василька»: 3,3 км і близько години ходу. Про неї та інші маршрути ми писали в статті «Маршрути біля Мигового: короткі походи, нацпарк і водоспади».",
          ],
        },
        {
          h: "Солонець сьогодні",
          p: [
            "Сьогодні в урочищі Солонець — сім котеджів «Хутора Солонець» серед лісу, два криті й відкритий басейни, джакузі, сауна і чан на дровах. Ми бережемо стару назву як данину місцю, його традиціям і людям, які зберегли її крізь покоління. До Чернівців звідси близько 60 км.",
            "Якщо цікаво дізнатися про край більше, почніть зі статей «Відпочинок у Мигове: що робити в будь-яку пору року» та «Вижницький нацпарк і зубри в Берегометі: що побачити». А побачити урочище на власні очі найпростіше, приїхавши в гості. Котеджі на 8–14 гостей орендуються повністю; залиште заявку з датами й кількістю гостей — ми передзвонимо й підберемо будинок.",
          ],
        },
      ],
    },
    en: {
      title: "The Solonets tract in Myhove: the story of a salty spring",
      excerpt:
        "The Solonets tract in Myhove: where the name comes from, the legend of the salty spring, mineral waters, Austria’s salt survey and the village’s past.",
      body: [
        {
          p: [
            "The Solonets tract in Myhove is a quiet wooded spot on the edge of the village, where Hutir Solonets stands today. The name is older than any of the cottages: local people have called this corner Solonets for generations. Here is where the name comes from, what the word “solonets” means, how salt was sought in Bukovyna under Austrian rule and what is known about the history of Myhove itself.",
          ],
        },
        {
          h: "The legend of the salty spring",
          p: [
            "According to local tradition, the tract owes its name to a natural spring with noticeably salty water. It became the landmark that set this place apart from the neighbouring slopes and valleys. That is also where the farmstead’s street gets its name — Solonytska Street.",
            "Travel guides mention the place too. The karpaty.rocks portal says the Solonets tract has long been known for its mineral water springs, and that Myhove itself is famous for mineral springs. So the legend of the unusual water has a very real basis.",
          ],
        },
        {
          h: "Mineral springs: what guests should know",
          p: [
            "Carpathian springs vary: some have soft, fresh water, others are rich in salts and minerals with a distinct taste. It is springs like these that gave their names to tracts and villages. But water from an untested spring is not the same as bottled therapeutic mineral water: nobody has analysed its composition, and it can change after rain.",
            "So admire the springs on your walks, and bring bottled water for drinking. If you are interested in mineral-water treatments, talk to a doctor and choose water with a known composition. And for recovering after mountain walks, the farmstead has pools, a sauna and a hot tub.",
          ],
        },
        {
          h: "What “solonets” means",
          p: [
            "The root is simple — “solonyi” means salty. In soil science a solonets is a saline soil. Foresters and hunters know another meaning: solontsi are salt licks, places where salt is put out for wild animals. Roe deer, red deer, hares and boar need salt for their metabolism, and in frosty weather they need even more. Animals find natural salt springs and outcrops on their own and return to them for years.",
            "Bukovyna has many salt-related place names. Romanian historian Vasile Diacon, who studied these “halotoponyms”, writes that their variety and their roots in several languages show that salt sources were widespread here, and that the names sometimes hint at how people used them.",
          ],
        },
        {
          h: "Salt in the Carpathians: a state-guarded treasure",
          p: [
            "For centuries salt was one of the most valuable goods in the Carpathians. In Galicia whole towns grew up around salt springs: the saltworks in Drohobych dates from the 13th century, the one in Bolekhiv from 1546. Brine was drawn from wells and boiled in wide pans until only crystals remained.",
            "The state held a monopoly on salt and constantly hunted illegal salt boilers. Around the turn of the 20th century, Austria-Hungary ran saltworks in Bolekhiv, Dolyna, Drohobych, Kosiv, Deliatyn, Stebnyk and Kalush, and in Bukovyna at Cacica, which now belongs to Romania.",
          ],
        },
        {
          h: "1783: Austria looks for salt near Berehomet",
          p: [
            "The most intriguing fact for our tract turned up in the archives. In autumn 1783, shortly after Bukovyna passed to Austria, the administration in Lviv sent an expedition led by Johann Thaddäus Peithner von Lichtenfels, together with a geologist. The aim was to survey the region’s salt springs so that salt no longer had to be bought from Moldavia.",
            "The experts measured the salt concentration of each spring by three methods, and the places they surveyed included Vyzhnytsia and Berehomet — Myhove’s nearest neighbours. The story ended with Emperor Franz II’s decree of 1798 banning salt imports into Bukovyna. Whether the spring in the Solonets tract itself was on the list is unknown, but it was part of the same “salt map” of the region.",
          ],
        },
        {
          h: "Myhove: a short village history",
          p: [
            "According to the karpaty.rocks travel portal, Myhove was first mentioned in 1775. It was originally part of neighbouring Lukivtsi and became separate in 1776. The name is linked to the Myhivka river, and older residents still say “Nihovo”. In Romanian the village is called Mihova.",
            "Like all of Bukovyna, Myhove has lived under several states: the Habsburg monarchy, Romania from 1918 and Soviet rule from 1940. Today it belongs to the Berehomet community in Vyzhnytsia district and is known above all for its ski resort and the quiet forests around it.",
          ],
        },
        {
          h: "The Wassilko counts and neighbouring Berehomet",
          p: [
            "Next door, in Berehomet, was the family seat of the Wassilkos, an old Moldavian boyar family. Count Georg Wassilko von Serecki (1864–1940) was born and died in Berehomet, and his sons were born at Berehomet castle. Georg and his brothers were made counts by Emperor Karl I in 1918, and Georg, like Baron Alexander Wassilko before him, served as governor of Bukovyna.",
            "The family is remembered in the name of a short trail near Myhove — “In the Footsteps of Count Wassilko”: 3.3 km and about an hour on foot. We wrote about it and other routes in “Trails near Myhove: short hikes, a national park and waterfalls”.",
          ],
        },
        {
          h: "Solonets today",
          p: [
            "Today the Solonets tract is home to the seven forest cottages of Hutir Solonets, with two indoor pools, an outdoor pool, a jacuzzi, a sauna and a wood-fired hot tub. We keep the old name as a tribute to the place, its traditions and the people who carried it through the generations. Chernivtsi is about 60 km away.",
            "To learn more about the area, start with “A holiday in Myhove: what to do in every season” and “Vyzhnytsia National Park and the bison of Berehomet”. And the easiest way to see the tract for yourself is to come and stay. Cottages for 8–14 guests are rented as a whole; leave a request with your dates and number of guests — we will call you back and find the right house.",
          ],
        },
      ],
    },
  },
  {
    slug: "myhove-winter-without-skiing",
    date: "2026-11-30",
    cover: "/assets/home-spa.jpg",
    uk: {
      title: "Мигове взимку без лиж: ковзанка, тюбінг, ліс і SPA",
      excerpt:
        "Чим зайнятися в Мигове взимку, якщо не катаєшся на лижах: ковзанка, тюбінг, зимові стежки, зубри, крижані водоспади й вечір у басейні та чані.",
      body: [
        {
          p: [
            "Чим зайнятися в Мигове взимку, якщо не катаєшся на лижах? Це питання ставить мало не кожна компанія, де лижники їдуть на схил, а решта лишається «на господарстві». Добра новина: у Мигове зимовий відпочинок не зводиться до трас. Тут є ковзанка й тюбінг, засніжені лісові стежки, давнє святилище на горі, зубри в сусідньому Берегометі, а ввечері — теплі басейни й чан на дровах. Зібрали план, з яким не нудно буде нікому.",
          ],
        },
        {
          h: "Ковзанка біля підніжжя схилу",
          p: [
            "На курорті Мигове працює ковзанка, на якій одночасно можуть кататися до 100 людей. Це найпростіший спосіб провести пару годин на свіжому повітрі разом із тими, хто зранку був на лижах: поки одні відпочивають після схилу, інші вчаться тримати рівновагу або згадують, як каталися в дитинстві.",
            "Розклад сеансів, вартість входу і прокату ковзанів щосезону змінюються, тож уточнюйте їх на місці. Якщо маєте власні ковзани — беріть: так не доведеться чекати в черзі на прокат у пікові дні свят. Для дітей зручно взяти тонкі рукавички під теплі й наколінники: падіння на льоду неминучі, а з ними їх ніхто не помітить.",
          ],
        },
        {
          h: "Тюбінг: спуск без жодної підготовки",
          p: [
            "Для тюбінгу на курорті облаштована окрема траса. Спуск на надувній «ватрушці» не потребує ні вміння, ні спорядження: сідаєте, тримаєтеся за ручки — і летите вниз зі сміхом. Це, мабуть, найдемократичніша зимова розвага: її однаково люблять підлітки, батьки і бабусі, які вирішили «тільки подивитися».",
            "Кілька практичних моментів: вдягайте непромокальні штани, бо сніг неодмінно потрапить усюди, а маленьких дітей садіть лише з дорослим. Ціни на спуски, як і на ковзанку, уточнюйте на місці — на святкові дні вони можуть відрізнятися від буденних.",
          ],
        },
        {
          h: "Зимовий ліс: короткі стежки поруч",
          p: [
            "Довкола Мигового прокладено марковані стежки, які взимку перетворюються на тихі засніжені прогулянки. Найлегша — «Слідами графа Василька»: близько 3,3 км, приблизно година ходьби і лише 112 метрів набору висоти. Еко-стежка «Стіжок» довша за підйомом — 3,5 км і близько 330 метрів вгору, на неї варто закласти півтори години.",
            "Взимку все займає більше часу, ніж улітку: сніг сповільнює крок, а в грудні сутеніє вже до п’ятої вечора. Тож виходьте зранку, беріть термос із чаєм, ліхтарик і, якщо стежка обледеніла, накладки-шипи на взуття. Детальніше про маршрути ми писали в статті «Маршрути біля Мигового: короткі походи, нацпарк і водоспади».",
          ],
        },
        {
          h: "«Вартові Недеї» на вершині Стіжка",
          p: [
            "Якщо хочеться прогулянки з історією, підніміться до «Вартових Недеї». Це музей просто неба, створений у 2024 році на горі Малий Стіжок (782 м) на території Вижницького національного природного парку. Тут стоять піщаникові скелі-мегаліти з вирізьбленими сонячними знаками й петрогліфами; їх пов’язують із давнім культом Сонця. Слово «недея» гуцули вживали на позначення дикої гірської вершини.",
            "До музею веде еко-стежка «До вартових Недеї» — залежно від точки старту це 4–5,4 км і до двох годин ходу з набором понад 400 метрів. Взимку це вже серйозна прогулянка, тож перевірте прогноз і не виходьте пізно. На вершині є ще й печера Довбуша, завдовжки понад 10 метрів, — діти точно захочуть зазирнути всередину.",
          ],
        },
        {
          h: "Зубри й крижані водоспади",
          p: [
            "За кілька кілометрів від Мигового, у Берегометі, працює центр відтворення зубрів Вижницького нацпарку. Побачити тварину завбільшки з невеликий автомобіль серед засніженого вольєра — враження на всю зиму. Розклад роботи центру міг змінитися, тому перед поїздкою обов’язково його уточніть. Про парк і зубрів ми розповіли окремо в статті «Вижницький нацпарк і зубри в Берегометі: що побачити».",
            "Ще одна зимова ідея — водоспади. У морози Сіручок, Сич і Середній Гук часто перетворюються на крижані скульптури, і це зовсім інша картина, ніж улітку. Але стежки до них узимку слизькі, а біля води лід ненадійний, тож обирайте нижні, ближчі до дороги каскади. Як спланувати такий день, читайте в статті «Водоспади Буковини за один день: Сіручок, Сич і Гуки».",
          ],
        },
        {
          h: "SPA-день на хуторі",
          p: [
            "Для тих, хто приїхав саме відпочивати, найкращий зимовий план — нікуди не їхати. На «Хуторі Солонець» два криті басейни працюють щодня з 08:00 до 22:00, а ще є джакузі, сауна і чан на дровах. Поки лижники на схилі, можна неспішно поплавати, погрітися в сауні й повернутися в котедж до обіду.",
            "Ввечері настає черга чану: гаряча вода, сніг довкола і пара над лісом — це той самий момент, заради якого їдуть у гори взимку. Про чан домовляйтеся заздалегідь, щоб вода була готова до потрібної години. Як правильно паритися і скільки часу проводити в гарячій воді, ми розповіли в статті «Чан на дровах у Карпатах: що це і як правильно паритися».",
          ],
        },
        {
          h: "Вечори в котеджі",
          p: [
            "Взимку вечір у горах починається рано, і тут виручає власний будинок. Котеджі хутора орендуються повністю: обладнана кухня, великий стіл на всю компанію, тераса й мангал. Шашлик на морозі, глінтвейн із прянощами, настільні ігри та довгі розмови — для багатьох це найтепліша частина поїздки.",
            "Пам’ятайте про тиху годину з 23:00 до 08:00: гучні пісні краще перенести в будинок, а на терасі говорити тихіше. А якщо ви плануєте зимові свята, загляньте в статтю «Різдво та Маланка на Буковині: де побачити свято і що варто знати» — народні гуляння неподалік стануть ще однією розвагою без лиж.",
          ],
        },
        {
          h: "Як спланувати поїздку без лиж",
          p: [
            "Зручний ритм на два-три дні виглядає так. День перший: дорога, заселення з 14:00, прогулянка територією і вечір у басейні. День другий: ранок на ковзанці чи тюбінгу, обід у котеджі, прогулянка стежкою «Слідами графа Василька» і чан увечері. День третій: поїздка до зубрів або водоспаду, виїзд до 11:00 — тож другу активність краще перенести на ранок перед дорогою. Більше ідей — у статті «Вихідні в Карпатах: план на 2–3 дні в Мигове».",
            "Котеджі розраховані на 8–14 гостей, тож лижники й нелижники спокійно вміщаються під одним дахом. Орієнтовна вартість — від 14 000 грн за добу за весь будинок; постільна білизна, рушники й паркінг уже входять у ціну. Вартість на свята й зимові вихідні уточнюйте під час бронювання. Залиште заявку з датами й кількістю гостей — ми передзвонимо, перевіримо вільні котеджі й підкажемо, як найкраще провести зиму в Мигове.",
          ],
        },
      ],
    },
    en: {
      title: "Myhove in winter without skiing: skating, tubing and a spa",
      excerpt:
        "What to do in Myhove in winter if you don’t ski: ice skating, snow tubing, winter trails, bison, frozen waterfalls and evenings in the pool and hot tub.",
      body: [
        {
          p: [
            "What to do in Myhove in winter if you don’t ski? Almost every group asks this when the skiers head for the slopes and everyone else is left at the cottage. The good news is that a winter break in Myhove is about much more than the runs. There is an ice rink and snow tubing, snowy forest trails, an ancient sanctuary on a hilltop, bison in neighbouring Berehomet and, in the evening, warm pools and a wood-fired hot tub. Here is a plan that keeps everyone happy.",
          ],
        },
        {
          h: "An ice rink at the foot of the slope",
          p: [
            "Myhove resort has an ice rink where up to 100 people can skate at once. It is the easiest way to spend a couple of hours outdoors with the people who skied in the morning: while some rest after the slope, others learn to keep their balance or remember how they skated as children.",
            "Session times, entry prices and skate hire change every season, so check them on site. If you have your own skates, bring them: you will not have to queue for hire on busy holiday days. For children, thin gloves under warm mittens and knee pads help: falls on the ice are inevitable, but with these nobody will mind.",
          ],
        },
        {
          h: "Snow tubing: no experience needed",
          p: [
            "The resort has a separate snow tubing run. Sliding down on an inflatable ring needs neither skill nor kit: sit down, hold the handles and fly down laughing. It is probably the most inclusive winter activity there is, loved equally by teenagers, parents and grandparents who came “just to watch”.",
            "A few practical points: wear waterproof trousers, because the snow will get everywhere, and only let small children ride with an adult. As with the rink, check tubing prices on site — they may differ on holidays and weekdays.",
          ],
        },
        {
          h: "The winter forest: short trails nearby",
          p: [
            "Waymarked trails around Myhove become quiet snowy walks in winter. The easiest is “In the Footsteps of Count Wassilko”: about 3.3 km, roughly an hour on foot and only 112 metres of ascent. The Stizhok nature trail climbs more — 3.5 km with about 330 metres up; allow an hour and a half.",
            "Everything takes longer in winter than in summer: snow slows you down, and in December it gets dark before five in the evening. So set off in the morning with a flask of tea, a torch and, if the path is icy, traction spikes for your boots. We described the routes in more detail in “Trails near Myhove: short hikes, a national park and waterfalls”.",
          ],
        },
        {
          h: "The Guardians of Nedeia on Stizhok",
          p: [
            "For a walk with a story, climb to the Guardians of Nedeia. This open-air museum was created in 2024 on Malyi Stizhok (782 m) in Vyzhnytsia National Nature Park. It features sandstone megaliths carved with solar signs and petroglyphs, linked to an ancient cult of the Sun. The Hutsuls used the word “nedeia” for a wild mountain peak.",
            "The “To the Guardians of Nedeia” nature trail leads there — 4–5.4 km depending on where you start, up to two hours on foot and over 400 metres of ascent. In winter that is a proper walk, so check the forecast and do not start late. There is also Dovbush Cave at the summit, more than 10 metres long, which children will definitely want to peek into.",
          ],
        },
        {
          h: "Bison and frozen waterfalls",
          p: [
            "A few kilometres from Myhove, in Berehomet, is the European bison breeding centre of Vyzhnytsia National Park. Seeing an animal the size of a small car in a snowy enclosure is an impression that lasts all winter. The centre’s opening hours may have changed, so be sure to check them before you go. We wrote about the park and the bison in “Vyzhnytsia National Park and the bison of Berehomet”.",
            "Another winter idea is the waterfalls. In frosty weather Siruchok, Sych and Serednii Huk often turn into ice sculptures, a completely different picture from summer. But the paths are slippery in winter and the ice near the water is unreliable, so choose the lower cascades close to the road. Read how to plan such a day in “Bukovyna waterfalls in one day: Siruchok, Sych and the Huks”.",
          ],
        },
        {
          h: "A spa day at the farmstead",
          p: [
            "For those who came to rest, the best winter plan is to go nowhere at all. Hutir Solonets has two indoor pools open daily from 08:00 to 22:00, plus a jacuzzi, a sauna and a wood-fired hot tub. While the skiers are on the slope, you can swim at leisure, warm up in the sauna and be back at the cottage for lunch.",
            "In the evening it is the hot tub’s turn: hot water, snow all around and steam rising over the forest — exactly the moment people come to the mountains for in winter. Arrange the hot tub in advance so the water is ready at the time you want. How to enjoy it and how long to stay in the hot water is explained in “A wood-fired hot tub in the Carpathians: what it is and how to enjoy it”.",
          ],
        },
        {
          h: "Evenings at the cottage",
          p: [
            "Winter evenings in the mountains start early, and that is when having your own house helps. The farmstead’s cottages are rented as a whole: a fully equipped kitchen, a big table for the whole group, a terrace and a barbecue. Grilling in the frost, spiced mulled wine, board games and long conversations are, for many, the warmest part of the trip.",
            "Remember the quiet hours from 23:00 to 08:00: loud singing is best moved indoors, and voices on the terrace kept low. If you are planning the winter holidays, have a look at “Christmas and Malanka in Bukovyna: where to see the festival and what to know” — folk celebrations nearby make another great outing without skis.",
          ],
        },
        {
          h: "How to plan a trip without skiing",
          p: [
            "A comfortable rhythm for two or three days looks like this. Day one: the drive, check-in from 14:00, a stroll around the grounds and an evening in the pool. Day two: a morning at the rink or on the tubing run, lunch at the cottage, a walk on the Count Wassilko trail and the hot tub in the evening. Day three: a trip to the bison or a waterfall; check-out is by 11:00, so plan this outing for the morning before you leave. More ideas are in “A weekend in the Carpathians: a 2–3 day plan for Myhove”.",
            "The cottages sleep 8–14 guests, so skiers and non-skiers fit comfortably under one roof. The indicative price is from UAH 14,000 per night for the whole cottage; bed linen, towels and parking are included. Please confirm holiday and winter weekend prices when you book. Leave a request with your dates and number of guests — we will call you back, check which cottages are free and suggest how to make the most of winter in Myhove.",
          ],
        },
      ],
    },
  },
  {
    slug: "vyzhnytsia-national-park-bison",
    date: "2026-11-30",
    cover: "/assets/home-form.jpg",
    uk: {
      title: "Вижницький нацпарк і зубри в Берегометі: що побачити",
      excerpt:
        "Вижницький нацпарк і центр зубрів у Берегометі: що це за парк, як відвідати зубрів, які стежки пройти поруч із Мигове і що варто знати перед поїздкою.",
      body: [
        {
          p: [
            "Вижницький нацпарк і центр зубрів у Берегометі — мабуть, найближча до Мигового «дика» природа, яку легко побачити за пів дня. Буково-ялицеві ліси, рідкісні орхідеї, стежки з краєвидами і зубр — найбільший наземний ссавець Європи — за кілька кілометрів від котеджу. Розповідаємо, що це за парк, як відвідати зубрів і як вписати таку поїздку у відпочинок у Карпатах із сім’єю чи друзями.",
          ],
        },
        {
          h: "Що таке Вижницький національний парк",
          p: [
            "Національний природний парк «Вижницький» створили 30 серпня 1995 року. Він розташований у Вижницькому районі на заході Чернівецької області, а його адміністрація працює в селищі Берегомет. Парк тягнеться смугою між річками Черемош і Серет у Буковинських Карпатах; за даними різних джерел, його площа — від приблизно 8 до понад 11 тисяч гектарів, бо межі з часом розширювали.",
            "Мигове лежить практично на краю парку, тож частина стежок, якими гуляють гості курорту, проходить його територією. Це не заповідник за парканом, а живий гірський ліс, у який можна вийти просто з села.",
          ],
        },
        {
          h: "Ліси, орхідеї і рись",
          p: [
            "Понад 95% території парку вкриті лісами, з них близько 60% — буково-ялицеві. Подекуди дерева сягають 40 метрів заввишки і 70–90 см у діаметрі, тож прогулянка тут нагадує похід старим храмом із колон.",
            "У парку описано близько 960 видів судинних рослин, із них 40 занесені до Червоної книги України. Особлива гордість — орхідеї, зокрема надбородник безлистий, одна з найрідкісніших орхідей країни. Серед тварин — рись, бурий ведмідь, лісовий кіт, глухар, довгохвоста сова, вогняна саламандра і полоз лісовий. Загалом тут налічують 141 вид птахів і 52 види ссавців, а 62 види тварин парку є червонокнижними.",
          ],
        },
        {
          h: "Центр відтворення зубрів у Берегометі",
          p: [
            "Найпопулярніша точка парку для родин — центр відтворення зубрів у Берегометі, на вулиці Центральній. Це еколого-просвітницький і науковий центр, який займається відновленням популяції зубра на Буковині. Тварин тримають у вольєрі площею 1,6 гектара, обгородженому двометровим парканом.",
            "Перший самець, вагою близько 800 кг, приїхав сюди з Хмільника на Вінниччині, згодом до нього придбали самицю. За даними путівника karpaty.rocks (оновлення 2025 року), самець на ім’я Лютий загинув, і в центрі залишилася зубриця Марта. У планах парку — вольєр на 80–100 гектарів для 10–15 тварин. Скільки зубрів живе в центрі саме зараз, краще уточнити перед поїздкою: інформація в путівниках швидко застаріває.",
          ],
        },
        {
          h: "Як відвідати зубрів",
          p: [
            "За даними того ж путівника, центр приймає відвідувачів з понеділка по п’ятницю з 9:00 до 18:00, а у вихідні екскурсії проводять за попередньою домовленістю. Квитки коштували символічні 10 грн для дорослих і 5 грн для дітей. Ці дані могли змінитися, тож перед поїздкою зателефонуйте до адміністрації парку в Берегометі.",
            "Дістатися можна власним автомобілем або рейсовими автобусами з Чернівців. Поводьтеся біля вольєра спокійно: не годуйте тварину, не стукайте по огорожі й не підходьте ближче, ніж дозволяють працівники. Зубр виглядає флегматичним, але це дика тварина вагою з легковик. Найкращий час для візиту — ранок, коли тварини активніші, а відвідувачів менше.",
          ],
        },
        {
          h: "Зубри на Буковині: трохи історії",
          p: [
            "Зубрів завезли в буковинські ліси в 1960-х роках, і в середині 1990-х лісівники нараховували в дикій природі близько 200 тварин. Але браконьєрство й втрата спокійних місць зробили своє: станом на 2008 рік у регіоні лишалося близько 32 зубрів.",
            "Відтоді на Буковині з’явилося кілька проєктів відновлення. Крім центру в Берегометі, Сторожинецьке лісове господарство облаштувало у заказнику «Зубровиця» вольєр на 80 гектарів: станом на 2021 рік там жили 10 дорослих тварин і 3 телят, які народилися вже у вольєрі. Тож розповідь про зубрів для дітей — це ще й історія про те, як люди виправляють власні помилки.",
          ],
        },
        {
          h: "Стежки парку поблизу Мигового",
          p: [
            "Поруч із Мигове парк має кілька коротких маркованих стежок. «Слідами графа Василька» — близько 3,3 км і година ходьби, підходить для дітей і старших родичів. Еко-стежка «Стіжок» — 3,5 км і близько 330 метрів набору висоти. «До вартових Недеї» веде на гору Малий Стіжок (782 м), до створеного у 2024 році музею просто неба: піщаникових мегалітів із сонячними знаками та петрогліфами й печери Довбуша.",
            "Усі три стежки ми детально описали в статті «Маршрути біля Мигового: короткі походи, нацпарк і водоспади». А якщо їдете взимку, зазирніть у статтю «Мигове взимку без лиж: ковзанка, тюбінг, ліс і SPA» — там є поради, як гуляти засніженим лісом.",
          ],
        },
        {
          h: "Екоцентр і Музей природи",
          p: [
            "У Берегометі працює регіональний еколого-просвітницький центр парку, а в селі Зеленів — Музей природи. Це гарний варіант на дощовий день: діти побачать тварин і птахів, яких у лісі зустріти майже неможливо, і дізнаються, хто живе довкола хутора.",
            "Графік роботи музеїв і центру може змінюватися, особливо у вихідні та свята, тож телефонуйте заздалегідь. Під час екскурсії не соромтеся питати працівників парку про сезонні маршрути: вони найкраще знають, куди варто піти саме зараз.",
          ],
        },
        {
          h: "Поради для поїздки й де зупинитися",
          p: [
            "Найзручніше поєднати зубрів і стежку в один день: зранку — центр у Берегометі, потім коротка прогулянка «Слідами графа Василька» чи «Стіжком», обід — уже в котеджі. Дотримуйтеся правил парку: не сходьте з маркованих стежок, не розпалюйте вогнищ поза облаштованими місцями і забирайте сміття з собою. Взимку беріть термос і накладки-шипи на взуття, а влітку — засіб від кліщів.",
            "Після дня на природі приємно повернутися в тепло. На «Хуторі Солонець» два криті басейни працюють щодня з 08:00 до 22:00, є джакузі, сауна і чан на дровах — про чан домовляйтеся заздалегідь. Котеджі орендуються повністю й розраховані на 8–14 гостей, орієнтовна вартість — від 14 000 грн за добу за весь будинок; ціни на свята уточнюйте. Залиште заявку з датами й кількістю гостей — ми передзвонимо, підберемо котедж і підкажемо, як найкраще спланувати поїздку до зубрів.",
          ],
        },
      ],
    },
    en: {
      title: "Vyzhnytsia National Park and the bison of Berehomet",
      excerpt:
        "Vyzhnytsia National Park and the bison centre in Berehomet: what the park is, how to visit the bison, which trails to walk near Myhove and what to know.",
      body: [
        {
          p: [
            "Vyzhnytsia National Park and the bison centre in Berehomet are probably the closest wild nature to Myhove that you can see in half a day. Beech and fir forests, rare orchids, trails with views and the European bison — Europe’s largest land mammal — just a few kilometres from your cottage. Here is what the park is, how to visit the bison and how to fit the trip into a Carpathian holiday with family or friends.",
          ],
        },
        {
          h: "What Vyzhnytsia National Park is",
          p: [
            "Vyzhnytskyi National Nature Park was established on 30 August 1995. It lies in Vyzhnytsia district in the west of Chernivtsi region, and its administration is based in the town of Berehomet. The park stretches as a belt between the Cheremosh and Siret rivers in the Bukovynian Carpathians; sources give its area as anything from about 8,000 to over 11,000 hectares, as its boundaries have been extended over time.",
            "Myhove sits practically on the edge of the park, so some of the trails resort guests walk pass through it. This is not a nature reserve behind a fence, but a living mountain forest you can walk into straight from the village.",
          ],
        },
        {
          h: "Forests, orchids and lynx",
          p: [
            "More than 95% of the park is forest, about 60% of it beech and fir. In places the trees reach 40 metres in height and 70–90 cm in diameter, so a walk here feels like strolling through an old temple of columns.",
            "Around 960 species of vascular plants have been recorded in the park, 40 of them listed in the Red Book of Ukraine. Its particular pride is orchids, including the ghost orchid, one of the rarest orchids in the country. Animals include the lynx, brown bear, wildcat, capercaillie, Ural owl, fire salamander and Aesculapian snake. In total there are 141 bird species and 52 mammal species, and 62 of the park’s animal species are in the Red Book.",
          ],
        },
        {
          h: "The bison breeding centre in Berehomet",
          p: [
            "The park’s most popular spot for families is the European bison breeding centre in Berehomet, on Tsentralna Street. It is an environmental education and research centre working to restore the bison population in Bukovyna. The animals live in a 1.6-hectare enclosure behind a two-metre fence.",
            "The first bull, weighing about 800 kg, came from Khmilnyk in Vinnytsia region, and a cow was bought later. According to the karpaty.rocks guide (updated in 2025), the bull, Liutyi, has died, and the cow Marta remains at the centre. The park plans an 80–100-hectare enclosure for 10–15 animals. How many bison live at the centre right now is best checked before your trip: guidebook information goes out of date quickly.",
          ],
        },
        {
          h: "How to visit the bison",
          p: [
            "According to the same guide, the centre welcomes visitors Monday to Friday from 9:00 to 18:00, with weekend tours by prior arrangement. Tickets cost a symbolic UAH 10 for adults and UAH 5 for children. This may have changed, so call the park administration in Berehomet before you go.",
            "You can get there by car or by regular bus from Chernivtsi. Stay calm by the enclosure: do not feed the animal, do not bang on the fence and do not go closer than the staff allow. A bison looks placid, but it is a wild animal as heavy as a car. The best time to visit is the morning, when the animals are more active and there are fewer visitors.",
          ],
        },
        {
          h: "Bison in Bukovyna: a little history",
          p: [
            "Bison were brought to the Bukovynian forests in the 1960s, and in the mid-1990s foresters counted about 200 animals in the wild. But poaching and the loss of quiet habitat took their toll: by 2008 only about 32 bison remained in the region.",
            "Since then several restoration projects have appeared in Bukovyna. Besides the Berehomet centre, the Storozhynets forestry enterprise set up an 80-hectare enclosure in the Zubrovytsia reserve: as of 2021 it held 10 adult animals and 3 calves born in the enclosure. So the bison story for children is also a story about people putting their own mistakes right.",
          ],
        },
        {
          h: "Park trails near Myhove",
          p: [
            "Near Myhove the park has several short waymarked trails. “In the Footsteps of Count Wassilko” is about 3.3 km and an hour’s walk, suitable for children and older relatives. The Stizhok nature trail is 3.5 km with about 330 metres of ascent. “To the Guardians of Nedeia” leads up Malyi Stizhok (782 m) to an open-air museum created in 2024: sandstone megaliths with solar signs and petroglyphs, plus Dovbush Cave.",
            "We described all three trails in detail in “Trails near Myhove: short hikes, a national park and waterfalls”. If you are travelling in winter, see “Myhove in winter without skiing: skating, tubing and a spa” for tips on walking in the snowy forest.",
          ],
        },
        {
          h: "The eco-centre and the Nature Museum",
          p: [
            "Berehomet is home to the park’s regional environmental education centre, and the village of Zeleniv has a Nature Museum. It is a good option for a rainy day: children will see animals and birds that are almost impossible to meet in the forest and learn who lives around the farmstead.",
            "Opening hours of the museums and the centre may change, especially at weekends and on holidays, so call ahead. On a tour, do not hesitate to ask park staff about seasonal routes: they know best where it is worth going right now.",
          ],
        },
        {
          h: "Tips for the trip and where to stay",
          p: [
            "It is easiest to combine the bison and a trail in one day: the Berehomet centre in the morning, then a short walk on the Count Wassilko or Stizhok trail, and lunch back at the cottage. Follow the park rules: stay on marked trails, do not light fires outside designated places and take your rubbish with you. In winter bring a flask and traction spikes for your boots; in summer, tick repellent.",
            "After a day outdoors it is lovely to come back to the warmth. Hutir Solonets has two indoor pools open daily from 08:00 to 22:00, a jacuzzi, a sauna and a wood-fired hot tub — arrange the hot tub in advance. The cottages are rented as a whole and sleep 8–14 guests; the indicative price is from UAH 14,000 per night for the whole cottage; please confirm holiday prices. Leave a request with your dates and number of guests — we will call you back, choose a cottage and help you plan your trip to the bison.",
          ],
        },
      ],
    },
  },
  {
    slug: "bukovyna-waterfalls-day-trip",
    date: "2026-11-30",
    cover: "/assets/form-bg.jpg",
    uk: {
      title: "Водоспади Буковини за один день: Сіручок, Сич і Гуки",
      excerpt:
        "Водоспади Буковини за один день із Мигового: Сіручок у Товарниці, Сич, Середній і Великий Гук у Розтоках. Маршрут, відстані, поради взимку й улітку.",
      body: [
        {
          p: [
            "Водоспади Буковини за один день — одна з найкращих поїздок, яку можна вписати у відпочинок у Мигове. За якихось пів години дороги на вас чекає ціла долина водоспадів: невеликий затишний Сіручок і каскад Смугарських водоспадів у Розтоках, де Сич, Середній і Великий Гук розташовані на одній стежці. Розповідаємо, як скласти маршрут, скільки часу закласти і що взяти з собою.",
          ],
        },
        {
          h: "Де це і як доїхати",
          p: [
            "Обидві локації лежать на південний захід від Мигового, у бік Путили. Водоспад Сіручок — у селі Товарниця, приблизно за 13–16 км від Мигового залежно від точки старту. Смугарські, або Буковинські, водоспади — у селі Розтоки, близько 17 км від Вижниці та 32 км від Путили; від Сіручка до них трохи більше 3 км.",
            "Найзручніше їхати власним автомобілем. Початок стежки до Смугарських водоспадів — у східній частині Розток, біля мосту через річку Смугар на трасі Р-62. Якщо ви без машини, Розтоки лежать на маршруті автобусів Чернівці — Путила, але з дітьми й рюкзаками автомобіль або таксі значно зручніші.",
          ],
        },
        {
          h: "Сіручок у Товарниці",
          p: [
            "Сіручок — невеликий водоспад, заввишки близько 2,5 метра, але саме цим він і добрий: до нього легко дійти, а сама місцина тиха й мальовнича. Це гарна перша зупинка дня, особливо з малими дітьми чи старшими родичами, яким не хочеться довго йти вгору.",
            "Закладайте на Сіручок близько години разом із фотографіями. Пам’ятайте, що це дикий ліс: у довколишніх лісах живуть бурі ведмеді й гадюки, тож тримайтеся стежки, не відпускайте дітей далеко і не залишайте їжу.",
          ],
        },
        {
          h: "Смугарські водоспади: що входить у каскад",
          p: [
            "Річка Смугар — права притока Черемошу. На її відрізку завдовжки близько 3 км, де стежка піднімається приблизно на 240 метрів, розташовані вісім водоспадів заввишки від 3 до 19 метрів: Ковбер, Сич, Нижній Гук, Ворота, Середній Гук, Великий Гук, Підверхній і Верхній Гук. Після сильних дощів місцеві налічують і понад десять.",
            "Кільцевий маршрут Розтоки — водоспади — Розтоки займає близько 6 км із набором і спуском по 200 метрів, на нього варто закласти 2–3 години. Стежка позначена жовтим маркуванням: спершу йде гравійною дорогою, далі — лісовою стежкою з переходами через річку. Каскад входить до місцевого ландшафтного заказника площею 38,5 гектара, тож поводьтеся тут як у гостях.",
          ],
        },
        {
          h: "Сич і Середній Гук",
          p: [
            "Перший водоспад — лише за 5 хвилин від дороги, тож навіть коротка зупинка вже дає враження. Сич, заввишки близько 10–11 метрів, стоїть на лівій притоці Смугару, приблизно за 200 метрів від її гирла, — це, мабуть, найфотогенічніший водоспад каскаду.",
            "Середній Гук спадає трьома каскадами загальною висотою близько 11 метрів і лежить менш ніж за кілометр від Сича. До нього доводиться підніматися крутим схилом, тож саме тут варто оцінити сили: якщо хтось утомився, цілком можна зробити привал і повернутися вниз.",
          ],
        },
        {
          h: "Великий Гук — для витривалих",
          p: [
            "Великий Гук — найвищий водоспад каскаду, майже 19 метрів. Він розташований приблизно за 3 км від дороги з набором висоти близько 130 метрів, тож це вже повноцінна прогулянка, а не «вийти з машини і подивитися». Нагорода — справді вражаюча стіна води, особливо навесні.",
            "Для тих, хто хоче цілий день у горах, є довша петля завдовжки близько 12 км через скелі Протяте каміння і Соколине око: 5–6 годин і близько 460 метрів набору. Такий маршрут плануйте лише в сухий день, зі світлом у запасі і з кимось, хто вже ходив у Карпатах.",
          ],
        },
        {
          h: "Коли їхати: весна, літо, зима",
          p: [
            "Найповноводніші водоспади навесні, під час танення снігу, і після рясних дощів. Влітку тут приємно сховатися від спеки, а восени жовто-червоний ліс робить кожне фото листівкою. Взимку в морози водоспади часто замерзають у крижані скульптури — це зовсім інша, казкова картина.",
            "Але кожен сезон має свої ризики. Під час повеней і злив переходи через річку стають небезпечними, а взимку каміння біля води вкривається льодом. Узимку обирайте нижні водоспади біля дороги, не ступайте на лід над водою і повертайтеся засвітла: у грудні темніє ще до п’ятої вечора.",
          ],
        },
        {
          h: "Що взяти з собою",
          p: [
            "Непромокальне взуття з глибоким протектором — головне. Узимку додайте накладки-шипи, у будь-який сезон — запасні шкарпетки, дощовик, воду, перекус і заряджений телефон. Трекінгові палиці дуже допомагають на переходах через річку і на крутому підйомі до Середнього Гука.",
            "Плату за вхід у джерелах, якими ми користувалися, не згадано, але на місці можуть діяти збори чи платний паркінг — майте при собі готівку. Скажіть рідним, куди йдете, і не покладайтеся лише на мобільний зв’язок: у долинах він буває слабким.",
          ],
        },
        {
          h: "План дня з Мигового",
          p: [
            "Виїжджайте після сніданку: спершу Сіручок, далі Розтоки — Ковбер, Сич і Середній Гук. Якщо сили є, продовжте до Великого Гука, якщо ні — пообідайте дорогою і повертайтеся на хутір. Увечері найкраще відновлюють сили теплий басейн і чан: на «Хуторі Солонець» два криті басейни працюють щодня з 08:00 до 22:00, а ще є джакузі, сауна і чан на дровах, про який варто домовитися заздалегідь. Про інші прогулянки поруч читайте в статті «Маршрути біля Мигового: короткі походи, нацпарк і водоспади».",
            "Котеджі хутора орендуються повністю й розраховані на 8–14 гостей, орієнтовна вартість — від 14 000 грн за добу за весь будинок; ціни на свята й сезонні дати уточнюйте під час бронювання. Залиште заявку з датами й кількістю гостей — ми передзвонимо, підберемо котедж і підкажемо, як найкраще поєднати водоспади з відпочинком у Карпатах.",
          ],
        },
      ],
    },
    en: {
      title: "Bukovyna waterfalls in one day: Siruchok, Sych and the Huks",
      excerpt:
        "Bukovyna waterfalls in one day from Myhove: Siruchok in Tovarnytsia, Sych, Middle and Great Huk in Roztoky. Route, distances, winter and summer tips.",
      body: [
        {
          p: [
            "The Bukovyna waterfalls in one day are one of the best trips to fit into a holiday in Myhove. About half an hour’s drive away is a whole valley of waterfalls: the small, cosy Siruchok and the cascade of the Smuharski waterfalls in Roztoky, where Sych, the Middle Huk and the Great Huk lie on a single trail. Here is how to plan the route, how much time to allow and what to bring.",
          ],
        },
        {
          h: "Where they are and how to get there",
          p: [
            "Both spots lie south-west of Myhove, towards Putyla. Siruchok waterfall is in the village of Tovarnytsia, about 13–16 km from Myhove depending on where you start. The Smuharski, or Bukovynian, waterfalls are in the village of Roztoky, about 17 km from Vyzhnytsia and 32 km from Putyla; from Siruchok it is just over 3 km.",
            "A car is the easiest option. The trail to the Smuharski waterfalls starts in the eastern part of Roztoky, by the bridge over the Smuhar river on the R-62 road. Without a car, Roztoky is on the Chernivtsi–Putyla bus route, but with children and backpacks a car or taxi is much more convenient.",
          ],
        },
        {
          h: "Siruchok in Tovarnytsia",
          p: [
            "Siruchok is a small waterfall, about 2.5 metres high, but that is exactly its charm: it is easy to reach and the spot is quiet and picturesque. It makes a good first stop of the day, especially with small children or older relatives who do not want a long climb.",
            "Allow about an hour for Siruchok, photos included. Remember that this is wild forest: brown bears and adders live in the surrounding woods, so stay on the path, keep children close and do not leave food behind.",
          ],
        },
        {
          h: "The Smuharski waterfalls: what the cascade includes",
          p: [
            "The Smuhar is a right tributary of the Cheremosh. Along a stretch of about 3 km, where the trail climbs about 240 metres, there are eight waterfalls from 3 to 19 metres high: Kovber, Sych, Lower Huk, Vorota, Middle Huk, Great Huk, Pidverkhnii Huk and Upper Huk. After heavy rain locals count more than ten.",
            "The loop from Roztoky to the waterfalls and back is about 6 km with 200 metres up and down; allow 2–3 hours. The trail is marked in yellow: first a gravel road, then a forest path with river crossings. The cascade is part of a 38.5-hectare local landscape reserve, so behave as a guest here.",
          ],
        },
        {
          h: "Sych and the Middle Huk",
          p: [
            "The first waterfall is only 5 minutes from the road, so even a short stop is rewarding. Sych, about 10–11 metres high, is on a left tributary of the Smuhar, around 200 metres from its mouth, and is probably the most photogenic waterfall in the cascade.",
            "The Middle Huk falls in three cascades with a total height of about 11 metres and is less than a kilometre from Sych. Reaching it means climbing a steep slope, so this is the place to judge your energy: if someone is tired, it is perfectly fine to rest and head back down.",
          ],
        },
        {
          h: "The Great Huk, for the fit",
          p: [
            "The Great Huk is the highest waterfall of the cascade, almost 19 metres. It is about 3 km from the road with roughly 130 metres of ascent, so this is a proper walk rather than “hop out of the car and look”. The reward is a truly impressive wall of water, especially in spring.",
            "For a full day in the mountains there is a longer loop of about 12 km via the Protiate Kaminnia and Sokoline Oko rocks: 5–6 hours and about 460 metres of ascent. Plan it only for a dry day, with daylight to spare and with someone who has hiked in the Carpathians before.",
          ],
        },
        {
          h: "When to go: spring, summer, winter",
          p: [
            "The waterfalls are fullest in spring, when the snow melts, and after heavy rain. In summer they are a pleasant escape from the heat, and in autumn the yellow and red forest turns every photo into a postcard. In frosty winter weather the falls often freeze into ice sculptures — a completely different, fairy-tale picture.",
            "Every season has its risks, though. During floods and downpours the river crossings become dangerous, and in winter the stones by the water are covered in ice. In winter choose the lower waterfalls near the road, do not step onto ice over water and head back in daylight: in December it gets dark before five in the evening.",
          ],
        },
        {
          h: "What to bring",
          p: [
            "Waterproof footwear with a deep tread is the key item. In winter add traction spikes; in any season bring spare socks, a rain jacket, water, snacks and a charged phone. Trekking poles help a lot on the river crossings and on the steep climb to the Middle Huk.",
            "The sources we used do not mention an entrance fee, but there may be local charges or paid parking, so carry some cash. Tell someone where you are going and do not rely on mobile signal alone: it can be weak in the valleys.",
          ],
        },
        {
          h: "A day plan from Myhove",
          p: [
            "Set off after breakfast: Siruchok first, then Roztoky — Kovber, Sych and the Middle Huk. If you have energy left, continue to the Great Huk; if not, stop for lunch on the way and head back to the farmstead. In the evening nothing restores you like a warm pool and the hot tub: Hutir Solonets has two indoor pools open daily from 08:00 to 22:00, plus a jacuzzi, a sauna and a wood-fired hot tub, which is best arranged in advance. For other walks nearby, see “Trails near Myhove: short hikes, a national park and waterfalls”.",
            "The farmstead’s cottages are rented as a whole and sleep 8–14 guests; the indicative price is from UAH 14,000 per night for the whole cottage; please confirm holiday and seasonal prices when you book. Leave a request with your dates and number of guests — we will call you back, choose a cottage and help you combine the waterfalls with a relaxing Carpathian break.",
          ],
        },
      ],
    },
  },
  {
    slug: "constitution-day-summer-carpathians",
    date: "2026-11-23",
    cover: "/assets/pool-outdoor-1.jpg",
    uk: {
      title: "День Конституції в Карпатах 2027: літні вихідні в Мигове",
      excerpt:
        "День Конституції в Карпатах 2027: чи буде вихідний 28 червня, як скласти довгий вікенд і чим зайнятися влітку в Мигове — басейн, стежки, водоспади.",
      body: [
        {
          p: [
            "День Конституції в Карпатах — гарний привід відкрити літній сезон у горах. У 2027 році 28 червня припадає на понеділок, тож разом із суботою й неділею може вийти три дні відпочинку. Розповідаємо, чи буде цей день вихідним, як спланувати червневі вікенди і чим зайнятися влітку в Мигове на Буковині, щоб і діти, і дорослі повернулися відпочилими.",
          ],
        },
        {
          h: "Чи буде вихідний 28 червня 2027 року",
          p: [
            "28 червня 2027 року — понеділок. У мирний час це був би святковий вихідний, і вікенд автоматично розтягнувся б до трьох днів. Але поки діє воєнний стан, стаття 73 Кодексу законів про працю, яка визначає святкові вихідні, не застосовується: так було й у 2026 році, коли додаткового вихідного після 28 червня не дали.",
            "Наразі воєнний стан продовжено до 29 січня 2027 року. Якщо його продовжуватимуть і далі, День Конституції, найімовірніше, буде звичайним робочим днем. Тому найнадійніший спосіб отримати три дні в горах — заздалегідь узяти один день відпустки. Графік роботи в кожній компанії визначає роботодавець, тож уточніть його ближче до дати.",
          ],
        },
        {
          h: "Як скласти довгі червневі вихідні",
          p: [
            "Червень у 2027 році взагалі зручний для коротких поїздок. 20 червня — Трійця, вона припадає на неділю, тож вихідні 19–20 червня теж мають святковий настрій. А вікенд 26–28 червня з одним днем відпустки дає повноцінні три ночі в горах.",
            "Ще один варіант — поїхати посеред тижня. Влітку в будні на стежках і біля води помітно тихіше, а дорога займає менше часу. Якщо їдете з дітьми, зручно виїхати в п’ятницю зранку: дорогою можна зупинитися пообідати, а заселитися — з 14:00, саме коли малеча вже втомиться від машини. Як доїхати з різних міст, ми розповіли в статті «Як дістатися до Мигового: з Чернівців, Києва, Львова та Івано-Франківська».",
          ],
        },
        {
          h: "Відкритий басейн і SPA влітку",
          p: [
            "Влітку головне місце на «Хуторі Солонець» — відкритий басейн із шезлонгами, сонцем і запахом смерек довкола. Сезон його роботи залежить від погоди, тож чи працюватиме він саме на ваші дати, уточнюйте під час бронювання.",
            "Якщо погода зіпсується, відпочинок не зірветься: два криті басейни працюють щодня з 08:00 до 22:00, а ще є джакузі, сауна і чан на дровах. Літній чан — це окреме задоволення: пізно ввечері, коли спадає спека і над лісом з’являються зорі. Як правильно паритися і скільки часу проводити в гарячій воді, читайте в статті «Чан на дровах у Карпатах: що це і як правильно паритися».",
          ],
        },
        {
          h: "Чим зайнятися в Мигове влітку",
          p: [
            "Мигове відоме як гірськолижний курорт, але влітку тут не менш цікаво. На курорті працюють мотузковий парк і скеледром, популярні волейбол, гірські велосипеди та поїздки на квадроциклах, а ковзанка влітку перетворюється на ролердром. Для найменших є дитячий майданчик.",
            "Поблизу є місця, де можна покататися верхи, зокрема кінний клуб у Мигове. Розклад, ціни й вікові обмеження для таких розваг щосезону змінюються, тож уточнюйте їх напряму в організаторів перед поїздкою. На території хутора теж є дитячий і спортивний майданчики, тож для активного дня не обов’язково кудись їхати.",
          ],
        },
        {
          h: "Стежки й водоспади поруч",
          p: [
            "Довкола Мигового є короткі марковані маршрути, які легко вписати в літній день. «Слідами графа Василька» — найлегший, близько 3,3 км і приблизно годину ходьби. Еко-стежка «Стіжок» — 3,5 км із набором висоти близько 329 метрів, на неї варто закласти півтори години. «До вартових Недеї» — 5,4 км для тих, хто хоче відчути справжній підйом.",
            "Влітку краще виходити зранку, поки не спекотно, а в рюкзак класти воду, головні убори й засіб від комах. Після обіду в горах нерідко збираються грози, тож дивіться прогноз і не залишайтеся на відкритих вершинах, якщо небо темніє. Для прохолодної прогулянки підійдуть водоспади: найближчий, Сіручок, — приблизно за 16 км, а в Розтоках поруч розташовані Сич висотою близько 10 метрів, Середній Гук і каскад Буковинських водоспадів. Детальніше — у статті «Маршрути біля Мигового: короткі походи, нацпарк і водоспади».",
          ],
        },
        {
          h: "Зубри в Берегометі",
          p: [
            "За кілька кілометрів від Мигового, у Берегометі, працює центр відтворення зубрів Вижницького національного природного парку. Тварини живуть у вольєрі площею 1,6 гектара, і для дітей це зазвичай одна з найяскравіших подій поїздки.",
            "За даними путівника karpaty.rocks, центр приймає відвідувачів у будні з 9:00 до 18:00, а у вихідні екскурсії — за попередньою домовленістю; квитки коштували символічні 10 грн для дорослих і 5 грн для дітей. Ці дані могли змінитися, тож перед поїздкою обов’язково уточніть розклад і умови відвідування.",
          ],
        },
        {
          h: "План на три дні",
          p: [
            "День перший: дорога, заселення з 14:00, прогулянка територією і вечір у критому басейні або в джакузі. Вечерю зручно приготувати на мангалі біля будинку — гриль-вечір на терасі одразу задає ритм відпустки.",
            "День другий: ранок на стежці «Слідами графа Василька» або «Стіжок», обід у котеджі, після обіду — відкритий басейн чи мотузковий парк, а ввечері — чан під зорями. День третій: неспішний сніданок на терасі, поїздка до зубрів чи водоспаду і виїзд. Якщо ви залишаєтеся до понеділка 28 червня, пам’ятайте, що виїзд — до 11:00, тож останню прогулянку краще запланувати на ранок.",
          ],
        },
        {
          h: "Як забронювати літні вихідні",
          p: [
            "Котеджі на хуторі орендуються повністю і розраховані на 8–14 гостей. Орієнтовна вартість — від 14 000 грн за добу за весь будинок; постільна білизна, рушники й паркінг уже входять у вартість. Ціни на літній сезон і святкові дати уточнюйте під час бронювання.",
            "Червневі вікенди бронюють заздалегідь, особливо великими компаніями. Залиште заявку з датами, кількістю гостей і побажаннями щодо чану — ми зателефонуємо, перевіримо вільні будинки й допоможемо обрати той, що найкраще підійде вашій родині чи друзям.",
          ],
        },
      ],
    },
    en: {
      title: "Constitution Day 2027 in the Carpathians: summer in Myhove",
      excerpt:
        "Constitution Day in the Carpathians 2027: is 28 June a day off, how to plan a long weekend and what to do in Myhove in summer — pool, trails, waterfalls.",
      body: [
        {
          p: [
            "Constitution Day in the Carpathians is a lovely way to open the summer season in the mountains. In 2027, 28 June falls on a Monday, so together with Saturday and Sunday it can make three days away. Here is whether the day will be a holiday, how to plan your June weekends and what to do in summer in Myhove in Bukovyna, so that both children and adults come home rested.",
          ],
        },
        {
          h: "Is 28 June 2027 a day off",
          p: [
            "28 June 2027 is a Monday. In peacetime it would be a public holiday and the weekend would automatically stretch to three days. But while martial law is in force, Article 73 of the Labour Code, which sets public holidays as days off, does not apply: that was the case in 2026 too, when no extra day off was given after 28 June.",
            "Martial law has currently been extended until 29 January 2027. If it keeps being extended, Constitution Day will most likely be an ordinary working day. So the most reliable way to get three days in the mountains is to book a day of leave in advance. Every employer sets its own schedule, so check yours closer to the date.",
          ],
        },
        {
          h: "How to plan long June weekends",
          p: [
            "June 2027 is convenient for short trips in general. 20 June is Trinity Sunday, so the weekend of 19–20 June also has a festive feel. And the weekend of 26–28 June plus one day of leave gives you three full nights in the mountains.",
            "Another option is to travel midweek. In summer the trails and waterside spots are noticeably quieter on weekdays, and the drive takes less time. If you are travelling with children, it works well to leave on Friday morning: you can stop for lunch on the way and check in from 14:00, just as the little ones are tired of the car. We explained how to get here from different cities in our article “How to get to Myhove from Chernivtsi, Kyiv, Lviv and Ivano-Frankivsk”.",
          ],
        },
        {
          h: "The outdoor pool and spa in summer",
          p: [
            "In summer the heart of Hutir Solonets is the outdoor pool, with sun loungers, sunshine and the scent of spruce all around. Its season depends on the weather, so ask when you book whether it will be open on your dates.",
            "If the weather turns, your holiday will not be spoiled: two indoor pools are open daily from 08:00 to 22:00, and there is also a jacuzzi, a sauna and a wood-fired hot tub. A summer hot tub is a treat of its own — late in the evening, when the heat fades and stars appear over the forest. Read how to enjoy it properly and how long to stay in the hot water in our article “A wood-fired hot tub in the Carpathians: what it is and how to enjoy it”.",
          ],
        },
        {
          h: "What to do in Myhove in summer",
          p: [
            "Myhove is known as a ski resort, but summer here is just as interesting. The resort has a rope park and a climbing wall; volleyball, mountain biking and quad bike rides are popular, and the ice rink turns into a roller park in summer. There is a playground for the youngest guests.",
            "There are places nearby to go horse riding, including an equestrian club in Myhove. Schedules, prices and age limits for these activities change every season, so check them directly with the organisers before your trip. The farmstead itself has a playground and a sports ground, so you do not have to go anywhere for an active day.",
          ],
        },
        {
          h: "Trails and waterfalls nearby",
          p: [
            "Around Myhove there are short waymarked trails that fit easily into a summer day. “In the Footsteps of Count Wassilko” is the easiest, about 3.3 km and roughly an hour’s walk. The Stizhok nature trail is 3.5 km with about 329 metres of ascent; allow an hour and a half. “To the Guardians of Nedeia” is 5.4 km for those who want a proper climb.",
            "In summer it is best to set off in the morning before the heat, with water, hats and insect repellent in your backpack. Afternoon thunderstorms are common in the mountains, so check the forecast and do not stay on open summits if the sky darkens. For a cool walk, choose a waterfall: the nearest, Siruchok, is about 16 km away, while in Roztoky the Sych waterfall, about 10 metres high, the Middle Huk and the cascade of the Bukovynian waterfalls are close together. More in our article “Trails near Myhove: short hikes, a national park and waterfalls”.",
          ],
        },
        {
          h: "The bison in Berehomet",
          p: [
            "A few kilometres from Myhove, in Berehomet, is the European bison breeding centre of Vyzhnytsia National Nature Park. The animals live in a 1.6-hectare enclosure, and for children this is usually one of the highlights of the trip.",
            "According to the karpaty.rocks guide, the centre welcomes visitors on weekdays from 9:00 to 18:00, with weekend tours by prior arrangement; tickets cost a symbolic UAH 10 for adults and UAH 5 for children. This information may have changed, so be sure to check the opening hours and visiting terms before you go.",
          ],
        },
        {
          h: "A three-day plan",
          p: [
            "Day one: the drive, check-in from 14:00, a stroll around the grounds and an evening in the indoor pool or jacuzzi. Dinner is easy on the barbecue next to the cottage — a grill night on the terrace sets the holiday rhythm straight away.",
            "Day two: a morning on the Count Wassilko or Stizhok trail, lunch at the cottage, the outdoor pool or the rope park in the afternoon, and the hot tub under the stars in the evening. Day three: an unhurried breakfast on the terrace, a trip to the bison or a waterfall, and departure. If you are staying until Monday 28 June, remember that check-out is by 11:00, so plan your last walk for the morning.",
          ],
        },
        {
          h: "How to book a summer weekend",
          p: [
            "The cottages are rented as a whole and sleep 8–14 guests. The indicative price is from UAH 14,000 per night for the whole cottage; bed linen, towels and parking are included. Please confirm summer and holiday-date prices when you book.",
            "June weekends get booked early, especially by large groups. Leave a request with your dates, the number of guests and any wishes about the hot tub — we will call you back, check which cottages are free and help you choose the one that suits your family or friends best.",
          ],
        },
      ],
    },
  },
  {
    slug: "hen-party-carpathians",
    date: "2026-11-23",
    cover: "/assets/pool-indoor-4.jpg",
    uk: {
      title: "Дівич-вечір у Карпатах: котедж із басейном для подруг",
      excerpt:
        "Дівич-вечір у Карпатах: як обрати котедж для компанії, спланувати SPA-день, вечерю й розваги, що врахувати в правилах і як розділити бюджет.",
      body: [
        {
          p: [
            "Дівич-вечір у Карпатах — це не одна гучна ніч, а кілька днів із подругами: басейн, чан на дровах, довгі розмови на терасі й ранкова кава з видом на ліс. Котедж, який повністю належить вашій компанії, дає свободу, якої немає в ресторані. Розповідаємо, як обрати будинок, скласти програму, не забути про правила і чесно розділити бюджет. І так, усе це так само працює для парубоцького.",
          ],
        },
        {
          h: "Чому котедж, а не ресторан",
          p: [
            "У ресторані свято закінчується, щойно приносять рахунок. У котеджі воно триває стільки, скільки вам хочеться: можна прикрасити вітальню, увімкнути свій плейлист, організувати фотозону і не перейматися, що хтось за сусіднім столиком дивиться косо.",
            "До того ж не потрібно домовлятися, хто кого везе додому. Усі ночують під одним дахом, а зранку спільний сніданок плавно переходить у басейн. На «Хуторі Солонець» котедж орендується повністю, тож будинок, тераса й мангал біля нього — тільки ваші.",
          ],
        },
        {
          h: "Як обрати будинок під компанію",
          p: [
            "Котеджі на хуторі розраховані на 8–14 гостей, тож почніть із точної кількості людей. Для компанії до 8 подруг підійде затишний будинок на три-чотири спальні, для 10–12 — просторіший. У котеджах 5 і 6 велика вітальня площею 51 м² зі столом на 12 гостей, а кожна спальня має власний санвузол — вранці ніхто не стоїть у черзі до душу.",
            "Якщо хочеться більше тиші й приватності, зверніть увагу на котедж 3: він розташований у найвищій точці комплексу, майже серед лісу. Котедж 7 — з панорамним краєвидом на гори і єдиний з однорівневим плануванням, а критий басейн розташований просто на першому поверсі тієї ж будівлі. Більше порад — у статті «Як обрати котедж на хуторі: короткий путівник».",
          ],
        },
        {
          h: "SPA-день для подруг",
          p: [
            "Найкраще, що можна подарувати нареченій перед весіллям, — день без поспіху. Два криті басейни працюють щодня з 08:00 до 22:00, а ще є джакузі, сауна і чан на дровах. Влітку до цього додається відкритий басейн, але його сезон залежить від погоди — уточнюйте під час бронювання.",
            "Чан варто замовити заздалегідь, щоб вода була готова саме тоді, коли ви плануєте. Найгарніше в ньому ввечері: пара над водою, темний ліс довкола і келих чогось легкого. Тільки не зловживайте алкоголем у гарячій воді й не сидіть у чані довше 20–30 хвилин поспіль — так задоволення не перетвориться на запаморочення.",
          ],
        },
        {
          h: "Вечеря, тераса і мангал",
          p: [
            "Святкову вечерю зручно готувати разом: у котеджах обладнані кухні з великим столом, за яким уміщається вся компанія, а біля будинків є мангал. Розподіліть обов’язки заздалегідь — хтось відповідає за м’ясо чи овочі на грилі, хтось за салати й десерти, хтось за декор.",
            "Корисна ідея — скласти спільний список покупок у месенджері й закупитися в місті дорогою. Не забудьте про лід, запас питної води й щось на сніданок наступного дня: після свята ніхто не захоче їхати до магазину. Як спланувати меню на велику компанію, ми розповідали в статті «Новорічне меню для компанії в котеджі: план на 10–14 людей» — більшість порад підходить і для дівич-вечора.",
          ],
        },
        {
          h: "Правила, про які варто знати заздалегідь",
          p: [
            "Щоб свято не зіпсувало відпочинок іншим гостям, на хуторі діє тиха година з 23:00 до 08:00. Це не означає, що вечір має закінчитися о 23:00 — просто далі гучну музику краще вимкнути, а розмови перенести в будинок. Паління в будинках заборонене.",
            "Поки діє воєнний стан, запускати феєрверки заборонено; бенгальські вогні та хлопавки для фото зазвичай дозволені, але використовуйте їх просто неба і подалі від дерев. Якщо частина подруг приїде лише на вечір без ночівлі, перебування кожного додаткового гостя коштує 800 грн незалежно від тривалості візиту — у вартість входять басейни й рушники. А якщо хтось хоче взяти з собою маленького улюбленця, попередьте нас заздалегідь.",
          ],
        },
        {
          h: "Якщо це парубоцький",
          p: [
            "Для чоловічої компанії програма зазвичай активніша. Влітку в Мигове можна покататися на квадроциклах, гірських велосипедах чи верхи, пройти мотузковий парк, а взимку — стати на лижі або сноуборд на місцевому курорті. Розклад і ціни цих розваг уточнюйте в організаторів перед поїздкою.",
            "Увечері — мангал, сауна і чан, а для тих, хто прокинеться найраніше, — коротка стежка «Слідами графа Василька» довжиною близько 3,3 км. Ідеї на кожен день є у статті «Вихідні в Карпатах: план на 2–3 дні в Мигове».",
          ],
        },
        {
          h: "Як розділити бюджет",
          p: [
            "Орієнтовна вартість котеджу — від 14 000 грн за добу за весь будинок; постільна білизна, рушники й паркінг уже входять у ціну. Для компанії з 12 людей це приблизно від 1 170 грн з кожної за ніч — часто дешевше, ніж окремий номер у готелі. Ціни на конкретні та святкові дати уточнюйте під час бронювання.",
            "Бронювання підтверджується передоплатою 2000 грн за кожну добу. Зручно, коли одна людина збирає гроші й вносить передоплату, а витрати на продукти й декор ведуться в спільній таблиці. Важливо знати й умови скасування: за 14 і більше днів до заїзду повертається 90% передоплати, за 7–13 днів — 50%, менш ніж за 7 днів передоплата не повертається.",
          ],
        },
        {
          h: "Як забронювати дівич-вечір",
          p: [
            "Почніть із дат: дівич-вечір зазвичай планують за кілька тижнів до весілля, а популярні вихідні бронюють заздалегідь. Якщо хочете зробити нареченій сюрприз, запитайте про подарунковий сертифікат — умови уточнимо під час дзвінка.",
            "Залиште заявку з датами, кількістю гостей і побажаннями щодо чану чи джакузі. Ми зателефонуємо, підтвердимо вільні будинки й підкажемо, який котедж найкраще підійде вашій компанії. Заїзд — з 14:00, виїзд — до 11:00.",
          ],
        },
      ],
    },
    en: {
      title: "A hen party in the Carpathians: a cottage with a pool",
      excerpt:
        "A hen party in the Carpathians: how to choose a cottage for your group, plan a spa day, dinner and fun, the house rules and how to split costs.",
      body: [
        {
          p: [
            "A hen party in the Carpathians is not one loud night but a few days with your friends: the pool, a wood-fired hot tub, long talks on the terrace and morning coffee overlooking the forest. A cottage that belongs entirely to your group gives you a freedom no restaurant can. Here is how to choose a house, build a programme, keep the rules in mind and split the budget fairly. And yes, all of it works just as well for a stag do.",
          ],
        },
        {
          h: "Why a cottage rather than a restaurant",
          p: [
            "In a restaurant the party ends as soon as the bill arrives. In a cottage it lasts as long as you like: you can decorate the living room, play your own playlist, set up a photo corner and not worry about the people at the next table.",
            "Besides, nobody has to work out who drives whom home. Everyone sleeps under one roof, and in the morning a shared breakfast flows straight into the pool. At Hutir Solonets the cottage is rented as a whole, so the house, the terrace and the barbecue next to it are yours alone.",
          ],
        },
        {
          h: "How to choose a cottage for your group",
          p: [
            "The cottages sleep 8–14 guests, so start with an exact headcount. For up to 8 friends a cosy house with three or four bedrooms works well; for 10–12 you will want more space. Cottages 5 and 6 have a large 51 m² living room with a table for 12, and every bedroom has its own bathroom — nobody queues for the shower in the morning.",
            "If you want more quiet and privacy, look at cottage 3: it stands at the highest point of the grounds, almost in the forest. Cottage 7 has panoramic mountain views and is the only one on a single level, with an indoor pool right on the ground floor of the same building. More tips in our article “How to choose a cottage at the farmstead: a short guide”.",
          ],
        },
        {
          h: "A spa day for the girls",
          p: [
            "The best gift for a bride-to-be is a day without rushing. Two indoor pools are open daily from 08:00 to 22:00, and there is also a jacuzzi, a sauna and a wood-fired hot tub. In summer the outdoor pool joins them, but its season depends on the weather — please ask when you book.",
            "Book the hot tub in advance so the water is ready exactly when you want it. It is loveliest in the evening: steam over the water, the dark forest all around and a glass of something light. Just go easy on alcohol in the hot water and do not stay in for more than 20–30 minutes at a time, so the pleasure does not turn into dizziness.",
          ],
        },
        {
          h: "Dinner, the terrace and the barbecue",
          p: [
            "The party dinner is easy to cook together: the cottages have equipped kitchens with a big table that seats the whole group, and there is a barbecue next to the houses. Share out the jobs in advance — someone is in charge of meat or vegetables on the grill, someone of salads and desserts, someone of the decorations.",
            "A useful trick is to keep a shared shopping list in your group chat and stock up in town on the way. Do not forget ice, plenty of drinking water and something for the next morning’s breakfast: after the party nobody will want to drive to the shop. We covered menu planning for a large group in our article “A New Year menu for a group in a cottage: a plan for 10–14” — most of the tips work for a hen party too.",
          ],
        },
        {
          h: "House rules worth knowing in advance",
          p: [
            "So that your celebration does not spoil other guests’ rest, quiet hours at the farmstead are from 23:00 to 08:00. That does not mean the evening has to end at 23:00 — just turn the loud music off and move the conversation indoors. Smoking inside the cottages is not allowed.",
            "While martial law is in force, fireworks are banned; sparklers and party poppers for photos are generally allowed, but use them outdoors and away from trees. If some friends are coming just for the evening without staying overnight, each extra guest costs UAH 800 regardless of how long they stay — this includes the pools and towels. And if someone wants to bring a small pet, let us know in advance.",
          ],
        },
        {
          h: "If it is a stag do",
          p: [
            "For a group of men the programme is usually more active. In summer Myhove offers quad bikes, mountain bikes, horse riding and a rope park, and in winter you can ski or snowboard at the local resort. Check schedules and prices for these activities with the organisers before your trip.",
            "In the evening — the barbecue, the sauna and the hot tub, and for the early risers a short walk on the “In the Footsteps of Count Wassilko” trail, about 3.3 km long. You will find ideas for every day in our article “A weekend in the Carpathians: a 2–3 day plan for Myhove”.",
          ],
        },
        {
          h: "How to split the budget",
          p: [
            "The indicative price of a cottage is from UAH 14,000 per night for the whole house; bed linen, towels and parking are included. For a group of 12 that is roughly from UAH 1,170 per person per night — often cheaper than a separate hotel room. Please confirm prices for specific and holiday dates when you book.",
            "A booking is confirmed with a prepayment of UAH 2,000 per night. It helps when one person collects the money and makes the prepayment, while spending on food and decorations is tracked in a shared spreadsheet. It is also worth knowing the cancellation terms: 14 or more days before arrival, 90% of the prepayment is refunded; 7–13 days before, 50%; less than 7 days before, the prepayment is not refunded.",
          ],
        },
        {
          h: "How to book your hen party",
          p: [
            "Start with the dates: hen parties are usually planned a few weeks before the wedding, and popular weekends get booked early. If you want to surprise the bride, ask about a gift certificate — we will go over the terms on the phone.",
            "Leave a request with your dates, the number of guests and any wishes about the hot tub or jacuzzi. We will call you back, confirm which cottages are free and suggest the one that suits your group best. Check-in is from 14:00, check-out by 11:00.",
          ],
        },
      ],
    },
  },
  {
    slug: "multigenerational-holiday-carpathians",
    date: "2026-11-23",
    cover: "/assets/cottage-4-terrace.jpg",
    uk: {
      title: "Відпочинок у Карпатах з батьками: поїздка трьох поколінь",
      excerpt:
        "Відпочинок у Карпатах з батьками й бабусями: як обрати котедж зі зручними спальнями, спланувати дорогу, прогулянки, SPA і розпорядок для всіх поколінь.",
      body: [
        {
          p: [
            "Відпочинок у Карпатах з батьками, бабусями й дітьми — рідкісна нагода побути разом довше, ніж за святковим обідом. Але три покоління мають різний темп: онуки хочуть у басейн, дорослі — на стежку, а старшим важливі тиша, зручне ліжко й ванна поруч зі спальнею. Розповідаємо, як спланувати таку поїздку в Мигове, щоб кожен отримав свій відпочинок і ніхто не втомився від інших.",
          ],
        },
        {
          h: "Чому котедж зручний для кількох поколінь",
          p: [
            "У готелі велика родина розходиться по окремих номерах і збирається хіба що в ресторані. У котеджі є спільна вітальня, кухня й тераса, де можна снідати всім разом, і водночас окремі спальні, куди кожен може піти відпочити.",
            "На «Хуторі Солонець» будинки орендуються повністю й розраховані на 8–14 гостей, тож бабусі й дідусі, батьки та онуки поміщаються під одним дахом. Котедж 4 так і задуманий — для великої родини чи двох сімей, а поруч із ним окрема мангальна зона. Якщо ж вас більше, можна взяти два сусідні будинки на одній території.",
          ],
        },
        {
          h: "Як обрати будинок: спальні й сходи",
          p: [
            "Для старших найважливіше — щоб не доводилося часто ходити сходами і щоб санвузол був поруч. Більшість котеджів на хуторі двоповерхові. У котеджах 5 і 6 одна зі спалень розташована на першому поверсі й має власний санвузол — це найзручніший варіант для бабусі чи дідуся. До того ж там кожна спальня зі своєю ванною кімнатою, а за великим столом у вітальні вміщується 12 людей.",
            "Котедж 7 — єдиний з однорівневим плануванням, без сходів усередині, але сам він розташований на другому поверсі будівлі з окремим входом. Якщо для когось у родині сходи — проблема, скажіть про це під час бронювання: ми підкажемо, який будинок буде найзручнішим саме для вас.",
          ],
        },
        {
          h: "Дорога без зайвої втоми",
          p: [
            "Мигове розташоване приблизно за 60 км від Чернівців, тож із обласного центру дорога займає небагато часу. Якщо їдете здалеку, розбийте шлях на частини: зупинка кожні дві години, обід дорогою і виїзд так, щоб приїхати до заселення з 14:00 і не поспішати.",
            "Для старших зручніше їхати на передньому сидінні й мати під рукою воду, ліки та теплу кофту. Варіанти маршрутів із різних міст ми зібрали в статті «Як дістатися до Мигового: з Чернівців, Києва, Львова та Івано-Франківська». А паркінг на хуторі безкоштовний і розташований біля будинків, тож валізи не доведеться нести далеко.",
          ],
        },
        {
          h: "Вода для всіх поколінь",
          p: [
            "Басейни — те, що об’єднує родину незалежно від віку. Два криті басейни працюють щодня з 08:00 до 22:00, тож старші можуть спокійно поплавати зранку, поки діти ще сплять, а онуки — вдосталь нахлюпатися після обіду. Є також джакузі, сауна, а влітку — відкритий басейн, сезон якого залежить від погоди.",
            "З чаном на дровах для літніх людей варто бути обережнішими. Вода в ньому зазвичай має 40–45 °C, і навіть здоровим людям не радять сидіти довше 20–30 хвилин. Людям із серцево-судинними захворюваннями, гіпертонією чи іншими хронічними хворобами перед таким відпочинком краще порадитися з лікарем. Детальніше — у статті «Чан на дровах у Карпатах: що це і як правильно паритися».",
          ],
        },
        {
          h: "Прогулянки на будь-які сили",
          p: [
            "Курорт Мигове лежить на висоті близько 500 метрів над рівнем моря, тож гори тут м’які й не виснажують. Найлегший маршрут поруч — «Слідами графа Василька»: близько 3,3 км і приблизно година ходьби. Для активніших членів родини є еко-стежка «Стіжок» із підйомом близько 329 метрів і «До вартових Недеї» довжиною 5,4 км.",
            "Хороша ідея — розділитися: молодші йдуть на стежку, а старші з онуками неспішно гуляють територією чи їдуть подивитися на зубрів у Берегомет, приблизно за 4 км. За даними путівника karpaty.rocks, центр приймає відвідувачів у будні з 9:00 до 18:00, а у вихідні — за домовленістю; перед поїздкою обов’язково уточніть розклад. Більше маршрутів — у статті «Маршрути біля Мигового: короткі походи, нацпарк і водоспади».",
          ],
        },
        {
          h: "Спільна кухня і довгий стіл",
          p: [
            "Найтепліші моменти таких поїздок зазвичай трапляються за столом. Кухні в котеджах обладнані всім необхідним, тож можна разом зліпити вареники за бабусиним рецептом, а ввечері засмажити щось на мангалі біля будинку.",
            "Щоб господарські справи не лягли на одну людину, домовтеся про черговість: один день готують старші, інший — молодші, а діти накривають на стіл. Постільна білизна й рушники вже входять у вартість, тож прання й прибирання не забиратимуть ваш час відпочинку.",
          ],
        },
        {
          h: "Розпорядок, щоб усім було добре",
          p: [
            "Старші зазвичай прокидаються рано, діти — лягають спати пізно, тож заздалегідь обговоріть, коли в будинку тихо. На хуторі діє тиха година з 23:00 до 08:00, і це зручна точка відліку для всієї родини. Для онуків на території є дитячий і спортивний майданчики, тож у дорослих буде час на каву на терасі.",
            "Якщо хтось із рідних не може залишитися на ночівлю, але хоче приїхати на день, перебування кожного додаткового гостя коштує 800 грн незалежно від тривалості візиту — у вартість входять басейни й рушники. Беручи з собою домашнього улюбленця вагою до 5 кг, врахуйте доплату 300 грн; деталі — у статті «Відпочинок із домашнім улюбленцем: що варто знати». Ще один плюс для старших: у котеджах автономне живлення, тож світло й тепло не залежать від графіків відключень.",
          ],
        },
        {
          h: "Як забронювати відпочинок для всієї родини",
          p: [
            "Орієнтовна вартість — від 14 000 грн за добу за весь котедж; постільна білизна, рушники й паркінг уже входять у вартість. Ціни на конкретні та святкові дати уточнюйте під час бронювання. Заїзд — з 14:00, виїзд — до 11:00.",
            "Залиште заявку з датами, кількістю гостей і коротким коментарем: скільки дітей, чи є в родині люди, яким складно підніматися сходами, і чи потрібен чан. Ми зателефонуємо, підтвердимо дати й підкажемо будинок, у якому зручно буде і найменшим, і найстаршим.",
          ],
        },
      ],
    },
    en: {
      title: "A Carpathian holiday with parents: a three-generation trip",
      excerpt:
        "A Carpathian holiday with your parents and grandparents: choosing a cottage with handy bedrooms, planning the drive, walks, spa and a routine for everyone.",
      body: [
        {
          p: [
            "A holiday in the Carpathians with your parents, grandparents and children is a rare chance to spend more time together than a festive lunch allows. But three generations move at different speeds: the grandchildren want the pool, the adults want a trail, and the eldest care about quiet, a comfortable bed and a bathroom next to the bedroom. Here is how to plan such a trip to Myhove so that everyone gets their own kind of rest and nobody gets tired of the others.",
          ],
        },
        {
          h: "Why a cottage suits several generations",
          p: [
            "In a hotel a big family scatters into separate rooms and meets only in the restaurant. A cottage has a shared living room, kitchen and terrace where everyone can have breakfast together, and at the same time separate bedrooms where anyone can retreat for a rest.",
            "At Hutir Solonets the houses are rented as a whole and sleep 8–14 guests, so grandparents, parents and grandchildren all fit under one roof. Cottage 4 is designed exactly for this — for a large family or two families — with its own barbecue area next to it. If there are more of you, you can take two neighbouring houses on the same grounds.",
          ],
        },
        {
          h: "Choosing a cottage: bedrooms and stairs",
          p: [
            "For older relatives the key things are not having to climb stairs often and having a bathroom close by. Most cottages at the farmstead have two floors. In cottages 5 and 6 one of the bedrooms is on the ground floor and has its own bathroom — the most convenient option for a grandparent. What is more, every bedroom there has an en-suite, and the big living-room table seats 12.",
            "Cottage 7 is the only one on a single level, with no stairs inside, but the cottage itself is on the first floor of the building, with a separate entrance. If stairs are a problem for someone in your family, mention it when you book: we will suggest the house that will be most comfortable for you.",
          ],
        },
        {
          h: "A drive without the fatigue",
          p: [
            "Myhove is about 60 km from Chernivtsi, so the drive from the regional centre is short. If you are coming from further away, break the journey up: a stop every two hours, lunch on the way, and timing that gets you there for the 14:00 check-in without rushing.",
            "Older passengers are usually more comfortable in the front seat with water, medicines and a warm cardigan to hand. We collected routes from different cities in our article “How to get to Myhove from Chernivtsi, Kyiv, Lviv and Ivano-Frankivsk”. Parking at the farmstead is free and right by the houses, so nobody has to carry suitcases far.",
          ],
        },
        {
          h: "Water for every generation",
          p: [
            "Pools bring a family together whatever their age. Two indoor pools are open daily from 08:00 to 22:00, so the eldest can swim in peace in the morning while the children are still asleep, and the grandchildren can splash to their heart’s content after lunch. There is also a jacuzzi, a sauna and, in summer, an outdoor pool whose season depends on the weather.",
            "Older people should take more care with the wood-fired hot tub. The water is usually 40–45 °C, and even healthy people are advised not to stay in for more than 20–30 minutes. Anyone with heart or circulation problems, high blood pressure or other chronic conditions should check with a doctor first. More in our article “A wood-fired hot tub in the Carpathians: what it is and how to enjoy it”.",
          ],
        },
        {
          h: "Walks for every fitness level",
          p: [
            "The Myhove resort lies at about 500 metres above sea level, so the mountains here are gentle rather than exhausting. The easiest trail nearby is “In the Footsteps of Count Wassilko”: about 3.3 km and roughly an hour’s walk. For the more active family members there is the Stizhok nature trail with about 329 metres of ascent and “To the Guardians of Nedeia”, 5.4 km long.",
            "A good idea is to split up: the younger ones head for a trail while the elders and grandchildren stroll around the grounds or drive to see the bison in Berehomet, about 4 km away. According to the karpaty.rocks guide, the centre welcomes visitors on weekdays from 9:00 to 18:00 and at weekends by arrangement; be sure to check the schedule before you go. More routes in our article “Trails near Myhove: short hikes, a national park and waterfalls”.",
          ],
        },
        {
          h: "A shared kitchen and a long table",
          p: [
            "The warmest moments of trips like this usually happen at the table. The cottage kitchens have everything you need, so you can make varenyky together from grandma’s recipe and grill something on the barbecue by the house in the evening.",
            "So that the chores do not fall on one person, agree on a rota: one day the elders cook, the next the younger adults, and the children lay the table. Bed linen and towels are included, so laundry and tidying will not eat into your holiday.",
          ],
        },
        {
          h: "A routine that works for everyone",
          p: [
            "Older relatives tend to wake early and children go to bed late, so agree in advance when the house should be quiet. Quiet hours at the farmstead are from 23:00 to 08:00, which is a handy reference point for the whole family. The grandchildren have a playground and a sports ground on site, so the adults get time for coffee on the terrace.",
            "If a relative cannot stay overnight but wants to come for the day, each extra guest costs UAH 800 regardless of how long they stay — this includes the pools and towels. If you bring a pet weighing up to 5 kg, there is a UAH 300 supplement; details in our article “Holidays with a pet: what you should know”. One more plus for the elders: the cottages have an independent power supply, so light and heating do not depend on outage schedules.",
          ],
        },
        {
          h: "How to book a holiday for the whole family",
          p: [
            "The indicative price is from UAH 14,000 per night for the whole cottage; bed linen, towels and parking are included. Please confirm prices for specific and holiday dates when you book. Check-in is from 14:00, check-out by 11:00.",
            "Leave a request with your dates, the number of guests and a short note: how many children, whether anyone in the family finds stairs difficult, and whether you would like the hot tub. We will call you back, confirm the dates and suggest a house that will suit both the youngest and the eldest.",
          ],
        },
      ],
    },
  },
  {
    slug: "may-holidays-carpathians",
    date: "2026-11-16",
    cover: "/assets/pool-outdoor-2.jpg",
    uk: {
      title: "Травневі вихідні в Карпатах 2027: відпочинок у Мигове",
      excerpt:
        "Травневі вихідні в Карпатах 2027: Великдень, День матері, весняний ліс, водоспади на повній воді й SPA. Як спланувати поїздку в Мигове.",
      body: [
        {
          p: [
            "Травневі вихідні в Карпатах — одна з найкращих нагод вибратися в гори: ліс уже зелений, водоспади повноводні, а літнього натовпу ще немає. У 2027 році травень особливий — на його початок припадає Великдень, а за тиждень українці відзначають День матері. Розповідаємо, коли саме вихідні, яка погода чекає в горах і як провести кілька весняних днів у Мигове на Буковині.",
          ],
        },
        {
          h: "Коли травневі вихідні у 2027 році",
          p: [
            "1 травня 2027 року припадає на суботу, а 2 травня — Великдень. 8 травня, День пам’яті та перемоги над нацизмом у Другій світовій війні, теж субота, а 9 травня, у другу неділю місяця, — День матері. Тож у травні є два «святкові» вікенди поспіль.",
            "Важливо: поки діє воєнний стан, автоматичного перенесення вихідних не передбачено, тож додаткових вихідних понеділків не буде. Якщо хочеться довшої поїздки, найпростіше взяти один день відпустки — п’ятницю або понеділок — і отримати три дні в горах. Графік роботи на свята в кожній компанії визначає роботодавець, тож уточніть його заздалегідь.",
          ],
        },
        {
          h: "Яка погода в Карпатах у травні",
          p: [
            "Травень у горах мінливий. Удень може бути по-літньому тепло, а вночі — прохолодно. На високих вершинах сніг інколи тримається довше: наприклад, 8 травня 2025 року на Чорногірському хребті випав сніг, а на Піп Івані було −2 °C. Мигове лежить значно нижче, тож тут таке трапляється рідко, але різкі зміни погоди й дощі в травні — звична справа.",
            "Тому збирайте речі «шарами»: футболки, теплий светр чи фліс, непромокальна куртка і взуття з протектором. Перед кожною прогулянкою дивіться прогноз, а якщо плануєте похід на вершину — виходьте зранку, щоб повернутися до вечора.",
          ],
        },
        {
          h: "Великдень у горах",
          p: [
            "Великдень 2 травня — гарний привід поїхати на Буковину всією родиною. Свячене можна підготувати вдома або купити паски дорогою, а святковий сніданок накрити на кухні котеджу, де є все необхідне. Після сніданку — прогулянка лісом, а ввечері — басейн або чан.",
            "Про буковинські великодні традиції, писанки та паски ми детально розповіли в статті «Великдень у Карпатах 2027: буковинські традиції». Там же — поради, як спланувати святкові дні, щоб вони не перетворилися на марафон справ.",
          ],
        },
        {
          h: "Весняний ліс і короткі маршрути",
          p: [
            "У травні ліс біля Мигового найгарніший: свіже листя, цвітіння, спів птахів і стежки, які вже просохли після зими. Довкола села є марковані маршрути на годину-дві: «Слідами графа Василька» — найлегший, близько 3,3 км, еко-стежка «Стіжок» — 3,5 км із помірним підйомом, а «До вартових Недеї» — 5,4 км для тих, хто хоче відчути справжній гірський підйом.",
            "Детальніше про кожен маршрут читайте в статті «Маршрути біля Мигового: короткі походи, нацпарк і водоспади». Після дощу стежки можуть бути слизькими, тож не забудьте про зручне взуття й палиці для ходьби, якщо звикли з ними.",
          ],
        },
        {
          h: "Водоспади на повній воді",
          p: [
            "Весна — найкращий час для водоспадів: після танення снігу й травневих дощів вони найповноводніші. Найближчий до Мигового — Сіручок, приблизно за 16 км. Для поїздки на пів дня варто обрати Розтоки, де поруч розташовані водоспад Сич висотою близько 10 метрів, Середній Гук і каскад Буковинських (Смугарських) водоспадів.",
            "Біля води завжди прохолодніше, а каміння мокре й слизьке, тож тримайте дітей за руку й не підходьте впритул до потоку. Термос із чаєм і запасні шкарпетки в рюкзаку зроблять таку прогулянку набагато приємнішою.",
          ],
        },
        {
          h: "Вижницький нацпарк і зубри",
          p: [
            "Ще одна ідея для травневого дня — Вижницький національний природний парк. Його офіс розташований у Берегометі, за кілька кілометрів від Мигового, а поруч працює центр відтворення зубрів. Діти зазвичай у захваті від зустрічі з цими велетнями.",
            "Перед поїздкою обов’язково уточніть години роботи центру: у вихідні й святкові дні вони можуть відрізнятися. Також перевірте, чи немає обмежень на відвідування лісів і заповідних територій у вашому регіоні.",
          ],
        },
        {
          h: "SPA після прогулянок",
          p: [
            "Після дня на свіжому повітрі найприємніше — тепла вода. На «Хуторі Солонець» два криті басейни, які працюють щодня з 08:00 до 22:00, джакузі, сауна і чан на дровах. Прохолодний травневий вечір — ідеальний час для чану: домовтеся про нього заздалегідь, щоб вода була готова, коли ви повернетеся з прогулянки.",
            "На хуторі є й відкритий басейн, але сезон його роботи залежить від погоди — чи працюватиме він на травневі вихідні, уточнюйте під час бронювання. Як влаштувати собі повноцінний SPA-день, ми розповіли в статті «Карпати з басейном і чаном: котедж із SPA у Мигове».",
          ],
        },
        {
          h: "Подарунок до Дня матері",
          p: [
            "9 травня 2027 року — День матері, і поїздка в гори може стати найкращим подарунком. Замість чергового букета — вихідні без кухонної рутини й побутових справ: ранкова кава на терасі з видом на гори, тепла вода в басейні й вечір у чані, поки хтось інший готує вечерю.",
            "Котеджі на хуторі орендуються повністю і розраховані на 8–14 гостей, тож можна поїхати кількома поколіннями — з бабусями, дітьми й онуками. Якщо хочеться зробити сюрприз, запитайте про подарунковий сертифікат: умови уточнимо під час дзвінка.",
          ],
        },
        {
          h: "Як забронювати травневі вихідні",
          p: [
            "Травневі свята та Великдень — популярні дати, тож будинки на них бронюють заздалегідь. Орієнтовна вартість — від 9 000 грн за добу за весь котедж; постільна білизна, рушники й паркінг уже входять у вартість, а ціни на святкові дати уточнюйте під час бронювання. Заїзд — з 14:00, виїзд — до 11:00.",
            "Залиште заявку з датами, кількістю гостей і побажаннями щодо чану чи джакузі. Ми зателефонуємо, підтвердимо дати й підкажемо, який будинок найкраще підійде вашій компанії.",
          ],
        },
      ],
    },
    en: {
      title: "May holidays in the Carpathians 2027: a getaway to Myhove",
      excerpt:
        "May holidays in the Carpathians 2027: Easter, Mother’s Day, a spring forest, waterfalls in full flow and a spa. How to plan a trip to Myhove.",
      body: [
        {
          p: [
            "The May holidays in the Carpathians are one of the best chances to get away to the mountains: the forest is already green, the waterfalls are in full flow and the summer crowds have not arrived yet. In 2027 May is special — Easter falls at the very start of the month, and a week later Ukraine celebrates Mother’s Day. Here is when the long weekends are, what weather to expect in the mountains and how to spend a few spring days in Myhove in Bukovyna.",
          ],
        },
        {
          h: "When the May holidays fall in 2027",
          p: [
            "1 May 2027 is a Saturday, and 2 May is Easter Sunday. 8 May, the Day of Remembrance and Victory over Nazism in World War II, is also a Saturday, and 9 May, the second Sunday of the month, is Mother’s Day. So May brings two “holiday” weekends in a row.",
            "Keep in mind: while martial law is in force, holidays that fall on a weekend are not automatically moved, so there will be no extra Mondays off. If you want a longer trip, the easiest option is to take a single day of leave — Friday or Monday — and get three days in the mountains. Every employer sets its own holiday schedule, so check yours in advance.",
          ],
        },
        {
          h: "What the weather is like in May",
          p: [
            "May in the mountains is changeable. Days can feel like summer, while nights stay cool. On the high peaks snow sometimes lingers: on 8 May 2025, for example, snow fell on the Chornohora ridge and it was −2 °C on Pip Ivan. Myhove lies much lower, so this rarely happens here, but sudden changes and rain are perfectly normal in May.",
            "So pack in layers: T-shirts, a warm jumper or fleece, a waterproof jacket and shoes with a good tread. Check the forecast before every walk, and if you are planning a summit hike, set off in the morning so you are back before evening.",
          ],
        },
        {
          h: "Easter in the mountains",
          p: [
            "Easter on 2 May is a lovely reason to bring the whole family to Bukovyna. You can prepare your Easter basket at home or buy paska on the way, and lay out the festive breakfast in the cottage kitchen, which has everything you need. After breakfast — a walk in the forest, and in the evening — the pool or the hot tub.",
            "We covered Bukovynian Easter traditions, pysanky and paska in detail in our article “Easter in the Carpathians 2027: Bukovynian traditions”. It also has tips on planning the holiday so it does not turn into a marathon of chores.",
          ],
        },
        {
          h: "A spring forest and short trails",
          p: [
            "In May the forest around Myhove is at its loveliest: fresh leaves, blossom, birdsong and paths that have dried out after the winter. There are waymarked trails of an hour or two around the village: “In the Footsteps of Count Wassilko” is the easiest, about 3.3 km; the Stizhok nature trail is 3.5 km with a moderate climb; and “To the Guardians of Nedeia” is 5.4 km for those who want a proper mountain ascent.",
            "You will find details on each route in our article “Trails near Myhove: short hikes, a national park and waterfalls”. After rain the paths can be slippery, so bring comfortable footwear and walking poles if you are used to them.",
          ],
        },
        {
          h: "Waterfalls in full flow",
          p: [
            "Spring is the best time for waterfalls: after the snowmelt and the May rains they carry the most water. The closest to Myhove is Siruchok, about 16 km away. For a half-day trip, choose Roztoky, where the Sych waterfall, about 10 metres high, the Middle Huk and the cascade of the Bukovynian (Smuharski) waterfalls are all close together.",
            "It is always cooler near the water, and the rocks are wet and slippery, so hold children’s hands and do not go right up to the stream. A thermos of tea and spare socks in your backpack will make the walk far more pleasant.",
          ],
        },
        {
          h: "Vyzhnytsia National Park and the bison",
          p: [
            "Another idea for a May day is Vyzhnytsia National Nature Park. Its office is in Berehomet, a few kilometres from Myhove, and next to it is a European bison breeding centre. Children are usually thrilled to meet these giants.",
            "Be sure to check the centre’s opening hours before you go: they may differ at weekends and on holidays. Also check whether there are any restrictions on visiting forests and protected areas in the region.",
          ],
        },
        {
          h: "A spa after your walks",
          p: [
            "After a day outdoors, nothing beats warm water. Hutir Solonets has two indoor pools open daily from 08:00 to 22:00, a jacuzzi, a sauna and a wood-fired hot tub. A cool May evening is the perfect time for the hot tub: arrange it in advance so the water is ready when you get back from your walk.",
            "There is also an outdoor pool, but its season depends on the weather — ask when you book whether it will be open for the May holidays. We explained how to plan a full spa day in our article “The Carpathians with a pool and hot tub: a spa cottage in Myhove”.",
          ],
        },
        {
          h: "A Mother’s Day gift",
          p: [
            "9 May 2027 is Mother’s Day, and a trip to the mountains can be the best present. Instead of another bouquet — a weekend without kitchen routine and household chores: morning coffee on a terrace overlooking the mountains, warm water in the pool and an evening in the hot tub while someone else cooks dinner.",
            "The cottages are rented as a whole and sleep 8–14 guests, so several generations can travel together — grandparents, children and grandchildren. If you want to make it a surprise, ask about a gift certificate: we will go over the terms on the phone.",
          ],
        },
        {
          h: "How to book the May holidays",
          p: [
            "The May holidays and Easter are popular dates, so cottages get booked early. The indicative price is from UAH 9,000 per night for the whole cottage; bed linen, towels and parking are included, and holiday-date prices are confirmed when you book. Check-in is from 14:00, check-out by 11:00.",
            "Leave a request with your dates, the number of guests and any wishes about the hot tub or jacuzzi. We will call you back, confirm the dates and suggest the cottage that suits your group best.",
          ],
        },
      ],
    },
  },
  {
    slug: "carpathians-pool-and-chan",
    date: "2026-11-16",
    cover: "/assets/pool-indoor-3.jpg",
    uk: {
      title: "Карпати з басейном і чаном: котедж із SPA у Мигове",
      excerpt:
        "Котедж у Карпатах з басейном і чаном: криті басейни, відкритий басейн, джакузі, сауна й чан на дровах. Як спланувати SPA-відпочинок у Мигове.",
      body: [
        {
          p: [
            "Котедж у Карпатах з басейном і чаном — саме те, що шукають, коли хочеться не лише гір, а й справжнього відновлення. Можна вдень гуляти лісом, а ввечері сидіти в гарячій воді під зорями, і для цього не потрібно нікуди їхати. Розповідаємо, що є в SPA-зоні «Хутора Солонець» у Мигове, як поєднувати басейн, джакузі, сауну й чан і про що варто пам’ятати, щоб відпочинок був і приємним, і безпечним.",
          ],
        },
        {
          h: "Що є в SPA-зоні хутора",
          p: [
            "На хуторі два криті басейни, відкритий басейн, джакузі, сауна і чан на дровах. Усе це — за кілька кроків від котеджів, тож не потрібно одягатися й кудись їхати: вийшли з будинку в халаті й за хвилину вже у воді.",
            "SPA-зона відкрита для гостей комплексу, а погода на неї майже не впливає: коли надворі дощ чи мороз, криті басейни й гаряча вода стають головною розвагою дня. Саме тому такий відпочинок однаково добрий і в січні, і в листопаді, і в травні.",
          ],
        },
        {
          h: "Криті басейни: плавати навіть у мороз",
          p: [
            "Теплі криті басейни працюють щодня з 08:00 до 22:00. Великі вікна дивляться на ліс, тож можна плавати й спостерігати, як за склом падає сніг чи змінюються пори року. Увечері вмикається м’яка підсвітка — дітям це особливо подобається.",
            "Найспокійніше в басейнах уранці та в будні дні. Якщо хочеться тиші, плануйте запливи до сніданку або ближче до обіду, коли більшість гостей на прогулянках.",
          ],
        },
        {
          h: "Відкритий басейн улітку",
          p: [
            "Влітку головне місце дня — відкритий басейн: шезлонги вздовж дерев’яної тераси, сонце й запах смерек довкола. Котеджі 01 і 02 розташовані поруч, тож до води буквально кілька кроків. Сезон роботи відкритого басейну залежить від погоди, тому, якщо він для вас важливий, уточнюйте це під час бронювання.",
          ],
        },
        {
          h: "Чан на дровах: головний вечірній ритуал",
          p: [
            "Чан — великий металевий казан, у якому воду нагрівають на відкритому вогні. Зазвичай її доводять приблизно до 40–45 °C, і саме в такій воді найкраще відчувається контраст із прохолодним гірським повітрям. Особливо гарно в чані ввечері та в перший сніг, коли над водою піднімається пара.",
            "Рекомендований час в одному заході — до 20–30 хвилин, а краще робити перерви: вийти, вдихнути свіжого повітря, випити трав’яного чаю — і знову у воду. Про чан на хуторі домовляйтеся заздалегідь, щоб вода була готова до потрібної години. Більше про традицію й правила читайте в статті «Чан на дровах у Карпатах: що це і як правильно паритися».",
          ],
        },
        {
          h: "Кому варто бути обережними",
          p: [
            "Гаряча вода — навантаження на організм. Людям із серцево-судинними захворюваннями, цукровим діабетом, сечокам’яною хворобою, цирозом печінки чи онкологічними захворюваннями перед чаном і сауною варто порадитися з лікарем. Вагітним і тим, хто має проблеми з тиском, теж краще спершу отримати дозвіл лікаря.",
            "Кілька простих правил для всіх: не поєднуйте чан з алкоголем, заходьте у воду й виходьте з неї без різких рухів, не купайтеся з відкритими ранами й подряпинами. Дітей не залишайте біля води без нагляду — ні в басейні, ні в джакузі, ні біля чану — і стежте, щоб вони не перегрівалися.",
          ],
        },
        {
          h: "Джакузі та сауна: контрастний вечір",
          p: [
            "Після прогулянки лісом приємно почати з джакузі: тепла вода з гідромасажем розслаблює втомлені ноги й спину. Сауна із сухим жаром і запахом дерева добре поєднується з контрастом: кілька хвилин у парній, потім прохолодніша вода чи свіже повітря — і знову в тепло.",
            "Головне — не поспішати і не намагатися «встигнути все» за один вечір. Два-три кола з відпочинком між ними дадуть набагато більше, ніж година безперервного жару.",
            "Не забудьте взяти з собою все для води: купальники на кожного, капці, які не ковзають, шапку для чану в мороз і зручний халат, щоб дійти до будинку в теплі. Окуляри для плавання знадобляться тим, хто любить довгі запливи, а для дітей — нарукавники чи жилет, якщо вони ще погано тримаються на воді.",
          ],
        },
        {
          h: "Як спланувати SPA-день",
          p: [
            "Ось простий план, який подобається більшості гостей. Ранок — легкий сніданок і неспішний заплив, поки в басейні тихо. День — прогулянка лісом або поїздка до водоспадів; кілька коротких маршрутів біля села ми зібрали в статті «Маршрути біля Мигового: короткі походи, нацпарк і водоспади». Після обіду — джакузі й відпочинок на терасі.",
            "Вечір — головна частина: сауна, потім чан на дровах, а після нього — вечеря в котеджі. Пийте достатньо води чи трав’яного чаю протягом дня і не плануйте важку вечерю одразу перед гарячою водою.",
          ],
        },
        {
          h: "Який котедж обрати",
          p: [
            "Усі шість котеджів хутора орендуються повністю і розраховані на компанії — від 8 до 14 гостей. Якщо влітку для вас головне — відкритий басейн, зверніть увагу на котеджі 01 і 02: вони стоять поруч із ним. Для великої родини або двох сімей підійде котедж 07 — до 14 гостей, або котедж 06 — найпросторіший, 200 м².",
            "Котеджі 05 і 06 мають по п’ять спалень, кожна з власним санвузлом, і велику вітальню зі столом на 12 гостей — зручно, коли після SPA всі збираються на спільну вечерю. Детальніше про вибір читайте в статті «Як обрати котедж на хуторі: короткий путівник».",
          ],
        },
        {
          h: "Як забронювати відпочинок із SPA",
          p: [
            "Орієнтовна вартість — від 9 000 грн за добу за весь котедж; постільна білизна, рушники й паркінг уже входять у вартість, а актуальні ціни на ваші дати уточнюйте під час бронювання. Залиште заявку з датами, кількістю гостей і побажаннями щодо чану чи джакузі — ми зателефонуємо, підтвердимо дати й підкажемо, як найкраще спланувати ваш SPA-відпочинок у горах.",
          ],
        },
      ],
    },
    en: {
      title: "The Carpathians with a pool and hot tub: a spa cottage in Myhove",
      excerpt:
        "A Carpathian cottage with a pool and hot tub: indoor pools, an outdoor pool, a jacuzzi, a sauna and a wood-fired chan. How to plan a spa stay in Myhove.",
      body: [
        {
          p: [
            "A cottage in the Carpathians with a pool and a hot tub is exactly what people look for when they want more than mountains — they want proper rest. You can walk in the forest by day and sit in hot water under the stars in the evening, without driving anywhere. Here is what the spa area at Hutir Solonets in Myhove offers, how to combine the pool, jacuzzi, sauna and wood-fired hot tub, and what to keep in mind so your break is both enjoyable and safe.",
          ],
        },
        {
          h: "What the farmstead’s spa area offers",
          p: [
            "The farmstead has two indoor pools, an outdoor pool, a jacuzzi, a sauna and a wood-fired hot tub, known locally as a chan. All of it is a few steps from the cottages, so there is no need to get dressed and go anywhere: step out of the house in a robe and a minute later you are in the water.",
            "The spa area is open to guests of the complex, and the weather hardly affects it: when it rains or freezes outside, the indoor pools and hot water become the main event of the day. That is why this kind of holiday works just as well in January as in November or May.",
          ],
        },
        {
          h: "Indoor pools: swimming even in a frost",
          p: [
            "The warm indoor pools are open daily from 08:00 to 22:00. Large windows look out onto the forest, so you can swim and watch snow falling beyond the glass or the seasons changing. In the evening soft lighting comes on — children love it.",
            "The pools are quietest in the morning and on weekdays. If you want peace and quiet, plan your swim before breakfast or around lunchtime, when most guests are out walking.",
          ],
        },
        {
          h: "The outdoor pool in summer",
          p: [
            "In summer the outdoor pool is the heart of the day: loungers along the wooden deck, sunshine and the scent of spruce all around. Cottages 01 and 02 stand right next to it, literally a few steps from the water. The outdoor pool’s season depends on the weather, so if it matters to you, ask about it when you book.",
          ],
        },
        {
          h: "The wood-fired hot tub: the evening ritual",
          p: [
            "A chan is a large metal tub in which the water is heated over an open fire. The water is usually brought to about 40–45 °C, and that is when the contrast with the cool mountain air feels best. It is especially lovely in the evening and at the first snow, when steam rises above the water.",
            "The recommended time for a single soak is up to 20–30 minutes, and it is better to take breaks: step out, breathe fresh air, sip some herbal tea — and back into the water. Arrange the hot tub at the farmstead in advance so the water is ready at the time you want. Read more about the tradition and the rules in our article “A wood-fired hot tub in the Carpathians: what it is and how to enjoy it”.",
          ],
        },
        {
          h: "Who should be careful",
          p: [
            "Hot water puts a strain on the body. People with cardiovascular disease, diabetes, kidney stones, liver cirrhosis or cancer should talk to their doctor before using the hot tub or sauna. Pregnant women and anyone with blood pressure problems should also get their doctor’s approval first.",
            "A few simple rules for everyone: do not combine the hot tub with alcohol, get in and out of the water without sudden movements, and do not bathe with open wounds or scratches. Never leave children unattended near water — in the pool, the jacuzzi or by the hot tub — and make sure they do not overheat.",
          ],
        },
        {
          h: "Jacuzzi and sauna: an evening of contrasts",
          p: [
            "After a forest walk it is nice to start in the jacuzzi: warm hydromassage water relaxes tired legs and back. The sauna, with its dry heat and smell of wood, pairs well with contrast: a few minutes in the heat, then cooler water or fresh air — and back into the warmth.",
            "The key is not to rush or try to “do it all” in one evening. Two or three rounds with rest in between will give you far more than an hour of non-stop heat.",
            "Remember to bring everything you need for the water: swimwear for everyone, non-slip slippers, a hat for the hot tub on frosty nights and a cosy robe to walk back to the house in comfort. Goggles help if you like long swims, and armbands or a swim vest for children who are not yet confident in the water.",
          ],
        },
        {
          h: "How to plan a spa day",
          p: [
            "Here is a simple plan most guests enjoy. Morning — a light breakfast and an unhurried swim while the pool is quiet. Daytime — a forest walk or a trip to the waterfalls; we collected several short routes near the village in our article “Trails near Myhove: short hikes, a national park and waterfalls”. After lunch — the jacuzzi and some rest on the terrace.",
            "The evening is the main part: the sauna, then the wood-fired hot tub, and dinner in the cottage afterwards. Drink plenty of water or herbal tea throughout the day and avoid a heavy meal right before the hot water.",
          ],
        },
        {
          h: "Which cottage to choose",
          p: [
            "All six cottages are rented as a whole and are designed for groups of 8 to 14 guests. If the outdoor pool is your summer priority, look at cottages 01 and 02: they stand right next to it. For a large family or two families, cottage 07 sleeps up to 14, and cottage 06 is the most spacious at 200 m².",
            "Cottages 05 and 06 each have five bedrooms, every one with its own bathroom, and a large living room with a table for 12 — handy when everyone gathers for dinner after the spa. Read more in our article “How to choose a cottage at the farmstead: a short guide”.",
          ],
        },
        {
          h: "How to book a spa break",
          p: [
            "The indicative price is from UAH 9,000 per night for the whole cottage; bed linen, towels and parking are included, and current prices for your dates are confirmed when you book. Leave a request with your dates, the number of guests and any wishes about the hot tub or jacuzzi — we will call you back, confirm the dates and help you plan your spa break in the mountains.",
          ],
        },
      ],
    },
  },
  {
    slug: "birthday-in-carpathians",
    date: "2026-11-16",
    cover: "/assets/cottage-5-dining-2.jpg",
    uk: {
      title: "День народження в Карпатах: котедж із басейном для свята",
      excerpt:
        "День народження в Карпатах: котедж для 8–14 гостей, басейн і чан, вечеря з мангалу та розваги в будь-який сезон. Як організувати свято в Мигове.",
      body: [
        {
          p: [
            "День народження в Карпатах — це свято, яке запам’ятовується не тостами в ресторані, а цілими вихідними з близькими: ранок у горах, басейн, вечеря за великим столом і чан під зорями. Розповідаємо, як організувати день народження в котеджі в Мигове на Буковині: який будинок обрати, як скласти програму на два дні, що взяти з собою і про що домовитися заздалегідь.",
          ],
        },
        {
          h: "Чому котедж, а не ресторан",
          p: [
            "У ресторані свято триває кілька годин і закінчується, щойно настає час розходитися. У котеджі воно розтягується на вихідні: можна приїхати вдень, спокійно накрити стіл, не стежити за годинником, а наступного ранку снідати всією компанією й згадувати вчорашній вечір.",
            "Котеджі на «Хуторі Солонець» орендуються повністю, тож поруч не буде чужих людей. Ви самі обираєте музику, меню й темп свята — від тихої родинної вечері до веселої зустрічі друзів.",
            "Є й практична перевага: нікому не потрібно шукати таксі після вечері чи думати, як дістатися додому. Усі ночують під одним дахом, у кожного своє ліжко, а в будинку тепло й світло незалежно від графіків відключень — котеджі мають автономне живлення. Тож свято можна спокійно продовжити біля мангалу чи в чані.",
          ],
        },
        {
          h: "Скільки гостей і який будинок",
          p: [
            "На хуторі шість котеджів, розрахованих на 8–14 гостей. Для великої компанії підійде котедж 07 — до 14 гостей, або котедж 06 — найпросторіший, 200 м². Котеджі 05 і 06 мають по п’ять спалень, кожна з власним санвузлом, і велику вітальню зі столом на 12 гостей — ідеально для святкової вечері, коли всі хочуть сидіти разом.",
            "Орієнтовна вартість — від 9 000 грн за добу за весь котедж; постільна білизна, рушники й паркінг уже входять у вартість. Ціни на конкретні дати, особливо святкові, уточнюйте під час бронювання. Якщо компанія більша, ніж уміщує один будинок, запитайте про сусідні котеджі. Більше про вибір — у статті «Котедж у Карпатах для великої компанії на 10–12 осіб».",
          ],
        },
        {
          h: "Програма на два дні",
          p: [
            "Заїзд у котеджі — з 14:00, виїзд — до 11:00, тож найзручніший формат — дві ночі. Перший день: приїзд, заселення, басейн, поки готується стіл, і святкова вечеря. Другий день — головний: неспішний сніданок, прогулянка лісом чи активність за сезоном, а ввечері — чан і торт.",
            "Третій ранок — без поспіху: кава на терасі, останній заплив і дорога додому. Якщо хочеться більше ідей, як розподілити час, подивіться статтю «Вихідні в Карпатах: план на 2–3 дні в Мигове».",
          ],
        },
        {
          h: "Святкова вечеря: кухня і мангал",
          p: [
            "У кожному котеджі повністю обладнана кухня, обідній стіл і мангал, тож меню можна продумати самостійно. Найпростіше розподілити обов’язки між гостями: хтось відповідає за салати, хтось — за м’ясо на вугіллі, хтось — за десерти й напої. Що можна, приготуйте вдома: замаринуйте м’ясо, наріжте овочі, складіть усе в контейнери.",
            "Торт краще замовити заздалегідь у Чернівцях або Вижниці й забрати дорогою — і не забудьте свічки та запальничку. Великі закупи теж зручніше зробити в місті: у селі вибір продуктів скромніший.",
            "Порахуйте заздалегідь, скільки потрібно вугілля, напоїв і посуду для сервірування, щоб не їхати по них увечері. Якщо в компанії є вегетаріанці чи діти, додайте в меню овочі на грилі, сирну тарілку й прості закуски. А останній тост залиште для тераси: вечірні гори в тиші — найкращий фон для побажань іменинникові.",
          ],
        },
        {
          h: "Басейн і чан для іменинника",
          p: [
            "Найкращий подарунок після святкової вечері — тепла вода. Криті басейни працюють щодня з 08:00 до 22:00, а ще є джакузі, сауна й чан на дровах. Чан для свята домовляйтеся заздалегідь, щоб вода була готова саме на ваш вечір.",
            "Одне важливе правило: алкоголь і гаряча вода не поєднуються. Краще спершу чан, а потім келих за іменинника, ніж навпаки. А як правильно паритися, читайте в статті «Чан на дровах у Карпатах: що це і як правильно паритися».",
          ],
        },
        {
          h: "Розваги залежно від сезону",
          p: [
            "Узимку в селі працює гірськолижний курорт Мигове з пологими трасами, лижною школою, вечірнім катанням і ковзанкою — чудова розвага для іменинника й гостей, навіть якщо хтось стає на лижі вперше. Ціни на скіпаси на новий сезон уточнюйте на курорті; торік денний скіпас коштував від 850 грн у будні.",
            "Навесні, влітку й восени — короткі марковані маршрути біля села, водоспади Буковини й Вижницький національний парк із центром зубрів у Берегометі. Улітку працює ще й відкритий басейн на хуторі; сезон його роботи залежить від погоди, тож уточнюйте під час бронювання.",
          ],
        },
        {
          h: "Декор, подарунки й сюрпризи",
          p: [
            "Святкову атмосферу легко створити власними руками: кульки, гірлянда, банер з іменем, свічки на стіл і плейлист, складений гостями заздалегідь. Якщо плануєте щось масштабніше — феєрверки, гучну музику допізна чи особливе оформлення, — обов’язково узгодьте це під час бронювання, щоб уникнути незручностей для інших гостей.",
            "Ще одна ідея — подарувати саму поїздку. Якщо хочете зробити сюрприз іменинникові, запитайте про подарунковий сертифікат: умови уточнимо під час дзвінка.",
          ],
        },
        {
          h: "Якщо свято з дітьми",
          p: [
            "Дитячий день народження в горах — це квест, прогулянка лісом і басейн замість аніматорів у торговому центрі. Продумайте кілька простих ігор на свіжому повітрі, візьміть настільні ігри на вечір і пам’ятайте, що біля води діти мають бути під наглядом дорослих.",
            "Що покласти у валізу для всієї родини, ми зібрали в статті «Що взяти в Карпати взимку: чекліст для сім’ї». А якщо з вами приїде невеликий улюбленець, попередьте нас про нього під час бронювання.",
          ],
        },
        {
          h: "Як забронювати котедж для свята",
          p: [
            "Вихідні — найпопулярніші дати, тож котедж для дня народження краще бронювати заздалегідь. Залиште заявку з датами, кількістю гостей і побажаннями щодо чану чи джакузі, а в коментарі вкажіть, що це день народження. Ми зателефонуємо, підтвердимо дати й допоможемо обрати будинок, у якому вашій компанії буде найзручніше святкувати.",
          ],
        },
      ],
    },
    en: {
      title: "A birthday in the Carpathians: a cottage with a pool",
      excerpt:
        "A birthday in the Carpathians: a cottage for 8–14 guests, pools and a hot tub, a barbecue dinner and fun in any season. How to plan a party in Myhove.",
      body: [
        {
          p: [
            "A birthday in the Carpathians is a celebration remembered not for toasts in a restaurant but for a whole weekend with the people you love: a morning in the mountains, the pool, dinner at a big table and a hot tub under the stars. Here is how to plan a birthday in a cottage in Myhove in Bukovyna: which house to choose, how to put together a two-day programme, what to bring and what to agree on in advance.",
          ],
        },
        {
          h: "Why a cottage rather than a restaurant",
          p: [
            "In a restaurant a party lasts a few hours and ends as soon as it is time to go home. In a cottage it stretches over the weekend: you can arrive in the afternoon, lay the table at your own pace, forget about the clock, and the next morning have breakfast together and relive the evening.",
            "The cottages at Hutir Solonets are rented as a whole, so there are no strangers around. You choose the music, the menu and the pace — from a quiet family dinner to a lively get-together with friends.",
            "There is a practical advantage too: nobody has to look for a taxi after dinner or work out how to get home. Everyone sleeps under one roof, each in their own bed, and the house stays warm and lit regardless of power-cut schedules — the cottages have their own backup power. So the party can carry on by the barbecue or in the hot tub.",
          ],
        },
        {
          h: "How many guests and which house",
          p: [
            "The farmstead has six cottages for 8–14 guests. For a large group, cottage 07 sleeps up to 14, and cottage 06 is the most spacious at 200 m². Cottages 05 and 06 each have five bedrooms, every one with its own bathroom, and a large living room with a table for 12 — perfect for a birthday dinner when everyone wants to sit together.",
            "The indicative price is from UAH 9,000 per night for the whole cottage; bed linen, towels and parking are included. Prices for specific dates, especially holidays, are confirmed when you book. If your group is bigger than one house, ask about neighbouring cottages. More on choosing in our article “A Carpathian cottage for a large group of 10–12 people”.",
          ],
        },
        {
          h: "A two-day programme",
          p: [
            "Check-in is from 14:00 and check-out by 11:00, so two nights is the most comfortable format. Day one: arrival, settling in, a swim while the table is being laid, and the birthday dinner. Day two is the main one: a leisurely breakfast, a forest walk or a seasonal activity, and in the evening the hot tub and the cake.",
            "The third morning is unhurried: coffee on the terrace, a last swim and the drive home. For more ideas on how to split your time, see our article “A weekend in the Carpathians: a 2–3 day plan for Myhove”.",
          ],
        },
        {
          h: "The birthday dinner: kitchen and barbecue",
          p: [
            "Every cottage has a fully equipped kitchen, a dining table and a barbecue, so you can plan the menu yourselves. The easiest approach is to share the tasks among guests: someone takes the salads, someone the grilled meat, someone desserts and drinks. Prepare what you can at home: marinate the meat, chop the vegetables and pack everything into containers.",
            "It is best to order the cake in advance in Chernivtsi or Vyzhnytsia and pick it up on the way — and do not forget candles and a lighter. Big grocery runs are also easier in town: the choice in the village is more modest.",
            "Work out in advance how much charcoal, drinks and tableware you need, so nobody has to drive out for them in the evening. If there are vegetarians or children in the group, add grilled vegetables, a cheese board and simple snacks to the menu. And save the last toast for the terrace: the mountains in the evening quiet are the best backdrop for birthday wishes.",
          ],
        },
        {
          h: "The pool and hot tub for the birthday star",
          p: [
            "The best present after a birthday dinner is warm water. The indoor pools are open daily from 08:00 to 22:00, and there is also a jacuzzi, a sauna and a wood-fired hot tub. Arrange the hot tub in advance so the water is ready for your evening.",
            "One important rule: alcohol and hot water do not mix. Better the hot tub first and a toast to the birthday star afterwards, not the other way round. Read how to enjoy it properly in our article “A wood-fired hot tub in the Carpathians: what it is and how to enjoy it”.",
          ],
        },
        {
          h: "Activities by season",
          p: [
            "In winter the village has the Myhove ski resort with gentle slopes, a ski school, evening skiing and an ice rink — great fun for the birthday star and guests, even if someone is putting on skis for the first time. Check ski pass prices for the new season with the resort; last season a day pass cost from UAH 850 on weekdays.",
            "In spring, summer and autumn there are short waymarked trails near the village, the waterfalls of Bukovyna and Vyzhnytsia National Park with its European bison centre in Berehomet. In summer the farmstead’s outdoor pool is open too; its season depends on the weather, so ask when you book.",
          ],
        },
        {
          h: "Decorations, gifts and surprises",
          p: [
            "A festive atmosphere is easy to create yourself: balloons, a garland, a banner with the name, candles on the table and a playlist the guests put together in advance. If you are planning something bigger — fireworks, loud music late into the night or special decorations — be sure to agree on it when you book, so other guests are not disturbed.",
            "Another idea is to give the trip itself as the gift. If you want to surprise the birthday star, ask about a gift certificate: we will go over the terms on the phone.",
          ],
        },
        {
          h: "If the party includes children",
          p: [
            "A child’s birthday in the mountains means a treasure hunt, a forest walk and a pool instead of entertainers at a shopping centre. Plan a few simple outdoor games, bring board games for the evening and remember that children must be supervised by adults near water.",
            "We put together what to pack for the whole family in our article “What to pack for the Carpathians in winter: a family checklist”. And if a small pet is coming with you, let us know when you book.",
          ],
        },
        {
          h: "How to book a cottage for the party",
          p: [
            "Weekends are the most popular dates, so it is best to book a birthday cottage early. Leave a request with your dates, the number of guests and any wishes about the hot tub or jacuzzi, and mention in the comment that it is a birthday. We will call you back, confirm the dates and help you choose the house where your group will be most comfortable celebrating.",
          ],
        },
      ],
    },
  },
  {
    slug: "new-year-cottage-with-pool",
    date: "2026-11-09",
    cover: "/assets/spa-chan-3.jpg",
    uk: {
      title: "Котедж на Новий рік з басейном і чаном у Карпатах",
      excerpt:
        "Котедж на Новий рік у Карпатах: свій будинок для компанії, теплі басейни, чан на дровах і план свята з 31 грудня до 3 січня в Мигове.",
      body: [
        {
          p: [
            "Котедж на Новий рік у Карпатах — це коли свято повністю ваше: свій будинок, свій стіл, своя музика і жодних сусідів за стіною. А якщо поруч ще й теплий басейн та чан на дровах, новорічні дні перетворюються на справжній відпочинок, а не на марафон біля плити. Розповідаємо, як спланувати новорічні вихідні 2026/2027 у котеджі «Хутора Солонець» у Мигове — від заїзду 31 грудня до неспішного 3 січня.",
          ],
        },
        {
          h: "Новорічний календар 2026/2027",
          p: [
            "31 грудня 2026 року припадає на четвер, 1 січня 2027 року — на п’ятницю. Тож найзручніший формат — чотири дні: заїзд 31 грудня і виїзд у неділю, 3 січня. Хто може, приїжджає ще 30 грудня, щоб зустріти свято вже без дорожньої втоми.",
            "Зважайте: поки діє воєнний стан, святкові дні автоматично не стають вихідними, і графік роботи визначає роботодавець. Тож про вільні дні краще домовитися на роботі заздалегідь.",
          ],
        },
        {
          h: "Чому для Нового року краще свій котедж",
          p: [
            "Новий рік — свято для своїх. В окремому будинку можна накрити один великий стіл, засидітися до ранку й не підлаштовуватися під розклад ресторану. На хуторі котедж орендується повністю: усередині кухня з усім необхідним, обідній стіл на всю компанію, тераса з видом на гори й мангал.",
            "Є ще одна причина, суто практична. Під час воєнного стану комендантська година зазвичай діє і в новорічну ніч, а гуляння в громадських місцях не проводять. Коли все свято — вечеря, опівнічні тости, тепла вода — відбувається на території, де ви живете, нікуди не треба йти і ні про що не треба хвилюватися.",
          ],
        },
        {
          h: "Басейни і чан: як вписати SPA у святковий день",
          p: [
            "На хуторі два криті басейни, які працюють щодня з 08:00 до 22:00, а також відкритий басейн, джакузі та чан на дровах. 31 грудня найкраще поплавати вдень або ввечері до вечері: поки хтось нарізає салати, інші гріються у воді, а потім міняються.",
            "Чан — головна зимова атракція. Гаряча вода, мороз, пара і сніг на смереках довкола — так новорічний вечір запам’ятовується надовго. Про час, коли розтопити чан, домовтеся заздалегідь: у святкові дні охочих багато. А як правильно паритися, ми розповіли в статті «Чан на дровах у Карпатах: що це і як правильно паритися».",
            "Одна важлива порада: не поєднуйте гарячу воду з алкоголем. Шампанське — за столом, у чані — трав’яний чай.",
          ],
        },
        {
          h: "Опівніч без феєрверків",
          p: [
            "Під час воєнного стану феєрверки, салюти й петарди в Україні заборонені, і за них можна отримати штраф. Торік поліція нагадувала, що хлопавки й бенгальські вогні дозволені, тож для опівнічного настрою візьміть саме їх. Правила на цей Новий рік уточнюйте ближче до свята.",
            "Без салюту свято нічого не втрачає. Гірлянди на терасі, свічки на столі, зоряне небо над лісом і тиша, якої в місті не почуєш, — цього цілком достатньо. А котеджі мають автономне живлення, тож ялинка світиться незалежно від графіків відключень.",
          ],
        },
        {
          h: "1 січня: повільний ранок і зимові розваги",
          p: [
            "Перший день року — для неспішності. Пізній сніданок із залишками святкового столу, басейн, що відкривається о 08:00, коротка прогулянка засніженим лісом, який починається просто біля хутора.",
            "Хто хоче активності — у селі працює гірськолижний курорт Мигове з пологими трасами для новачків, лижною школою, тюбінгом і ковзанкою. Орієнтовна ціна денного скіпаса в основний сезон — 950 грн для дорослих і 475 грн для дітей, але актуальні ціни на свята уточнюйте на місці. Детальніше про курорт — у статті «Мигове взимку: лижі, ковзанка і SPA в Буковинських Карпатах».",
          ],
        },
        {
          h: "Який котедж обрати і скільки ночей",
          p: [
            "Котеджі хутора розраховані на 8–14 гостей. Найбільший — котедж 04 на 14 осіб з окремою мангальною зоною, а в котеджах 05 і 06 п’ять спалень, кожна з власним санвузлом, і стіл на 12 гостей у вітальні. Якщо компанія більша, можна забронювати кілька будинків поруч: разом вони вміщують до 72 гостей.",
            "Друзі, які приїдуть лише на святкову вечерю без ночівлі, можуть приєднатися за окрему плату, у яку входять басейни й рушники. Постільна білизна, рушники й паркінг для тих, хто живе в котеджі, уже входять у вартість.",
            "Щодо тривалості: одна ніч на Новий рік — це завжди поспіх. Дві-три ночі дають змогу і відсвяткувати, і відпочити після свята.",
          ],
        },
        {
          h: "Ціни й умови на новорічні дати",
          p: [
            "Звичайна вартість — від 14 000 грн за добу за будинок, але на новорічні дати діють окремі ціни та умови бронювання й скасування. Їх ми повідомляємо під час дзвінка, тож уточнюйте перед тим, як збирати компанію.",
            "Новорічні дати — найпопулярніші за весь рік, і найкращі будинки бронюють ще восени. Якщо ви вже знаєте, з ким їдете, не відкладайте.",
          ],
        },
        {
          h: "Забронюйте котедж на Новий рік",
          p: [
            "Залиште заявку: вкажіть дати, скільки буде дорослих і дітей та чи хочете ви чан у певний вечір. Ми зателефонуємо, підтвердимо бронювання й підкажемо, який будинок найкраще підійде вашій компанії. Ще кілька ідей для свята шукайте в статті «Новий рік у Карпатах 2027: як обрати котедж для компанії».",
          ],
        },
      ],
    },
    en: {
      title: "A New Year cottage with pools and a hot tub in the Carpathians",
      excerpt:
        "A New Year cottage in the Carpathians: a house of your own, warm pools, a wood-fired hot tub and a holiday plan from 31 December to 3 January in Myhove.",
      body: [
        {
          p: [
            "A New Year cottage in the Carpathians means the celebration is entirely yours: your own house, your own table, your own music and no neighbours behind the wall. Add a warm pool and a wood-fired hot tub next door, and the holidays become a real rest rather than a marathon at the stove. Here is how to plan the 2026/2027 New Year break at a Hutir Solonets cottage in Myhove — from check-in on 31 December to an unhurried 3 January.",
          ],
        },
        {
          h: "The 2026/2027 New Year calendar",
          p: [
            "31 December 2026 falls on a Thursday and 1 January 2027 on a Friday. So the most convenient option is four days: arrive on 31 December and leave on Sunday, 3 January. Those who can come on 30 December to see in the new year without the tiredness of the road.",
            "Keep in mind that while martial law is in force, public holidays do not automatically become days off, and employers set the work schedule. So it is best to agree on your days off at work in advance.",
          ],
        },
        {
          h: "Why your own cottage is better for New Year",
          p: [
            "New Year is a celebration for your own people. In a separate house you can set one big table, stay up until morning and not adjust to a restaurant’s schedule. At the farmstead the cottage is rented as a whole: inside there is a fully equipped kitchen, a dining table for the whole group, a terrace with a mountain view and a barbecue.",
            "There is another, purely practical reason. Under martial law the curfew usually applies on New Year’s night as well, and public celebrations are not held. When the whole party — dinner, midnight toasts, warm water — happens where you are staying, there is nowhere to go and nothing to worry about.",
          ],
        },
        {
          h: "Pools and the hot tub: fitting the spa into the holiday",
          p: [
            "The farmstead has two indoor pools open daily from 08:00 to 22:00, plus an outdoor pool, a jacuzzi and a wood-fired hot tub. On 31 December it is best to swim during the day or in the evening before dinner: while some people make the salads, others warm up in the water, and then you swap.",
            "The hot tub is the main winter attraction. Hot water, frost, steam and snow on the spruces around you — that is how a New Year’s evening stays in your memory. Agree on a time to heat the hot tub in advance, as many guests want it over the holidays. We explained how to enjoy it in “A wood-fired hot tub in the Carpathians: what it is and how to enjoy it”.",
            "One important tip: don’t combine hot water with alcohol. Champagne belongs at the table; in the hot tub, herbal tea.",
          ],
        },
        {
          h: "Midnight without fireworks",
          p: [
            "Under martial law, fireworks, salutes and firecrackers are banned in Ukraine, and using them can bring a fine. Last year the police reminded people that party poppers and sparklers are allowed, so bring those for the midnight mood. Check this year’s rules closer to the holiday.",
            "The celebration loses nothing without a salute. Fairy lights on the terrace, candles on the table, a starry sky above the forest and a silence you never hear in the city are more than enough. And the cottages have backup power, so the tree stays lit regardless of outage schedules.",
          ],
        },
        {
          h: "1 January: a slow morning and winter fun",
          p: [
            "The first day of the year is for taking it slow. A late breakfast from the leftovers of the festive table, the pool that opens at 08:00, a short walk through the snowy forest that starts right by the farmstead.",
            "If you want some activity, the Myhove ski resort in the village has gentle beginner runs, a ski school, tubing and an ice rink. A main-season day pass costs roughly 950 UAH for adults and 475 UAH for children, but check the current holiday prices on site. Read more about the resort in “Myhove in winter: skiing, skating and a spa in the Bukovynian Carpathians”.",
          ],
        },
        {
          h: "Which cottage to choose and how many nights",
          p: [
            "The farmstead’s cottages sleep 8 to 14 guests. The largest is cottage 04 for 14 people with its own barbecue area, while cottages 05 and 06 have five bedrooms, each with its own bathroom, and a table for 12 guests in the living room. If your group is bigger, you can book several houses next to each other: together they sleep up to 72 guests.",
            "Friends who come only for the festive dinner without staying overnight can join for an extra fee, which includes the pools and towels. For those staying in the cottage, bed linen, towels and parking are already included.",
            "As for length: one night at New Year always feels rushed. Two or three nights let you both celebrate and rest afterwards.",
          ],
        },
        {
          h: "Prices and terms for New Year dates",
          p: [
            "The regular price is from 14,000 UAH per night for the house, but New Year dates have their own prices and booking and cancellation terms. We share them on the phone, so please check before you gather your group.",
            "New Year dates are the most popular of the whole year, and the best houses are booked in autumn. If you already know who is coming, don’t wait.",
          ],
        },
        {
          h: "Book a cottage for New Year",
          p: [
            "Send us a request with your dates, the number of adults and children and whether you would like the hot tub on a particular evening. We will call to confirm the booking and suggest the house that suits your group best. For more holiday ideas, see “New Year in the Carpathians 2027: how to choose a cottage for your group”.",
          ],
        },
      ],
    },
  },
  {
    slug: "new-year-with-kids-carpathians",
    date: "2026-11-09",
    cover: "/assets/pool-indoor-3.jpg",
    uk: {
      title: "Новий рік у Карпатах з дітьми: свято в котеджі",
      excerpt:
        "Новий рік у Карпатах з дітьми: як підготувати свято в котеджі, що робити, якщо малеча не дочекається опівночі, басейн, ковзанка й тюбінг у Мигове.",
      body: [
        {
          p: [
            "Новий рік у Карпатах з дітьми — це сніг, у якому можна валятися, ялинка в теплому будинку і відчуття справжньої зимової казки. Але щоб свято вдалося і дітям, і дорослим, його варто трохи продумати: режим, розваги, подарунки й безпеку. Розповідаємо, як зустріти Новий рік родиною в котеджі в Мигове, щоб ніхто не втомився і всі мали що згадати.",
          ],
        },
        {
          h: "Чому котедж зручніший за готель",
          p: [
            "З дітьми важливо, щоб був простір: де побігати, де поспати вдень, де розкласти іграшки й не переживати, що шумите. Котедж на хуторі орендується повністю, тож дитячий сміх о сьомій ранку нікому не заважає.",
            "У будинку повністю обладнана кухня, тож дитяче меню можна готувати самостійно, без пошуку закладу з відповідними стравами. А котеджі розраховані на 8–14 гостей, тому з вами легко поїдуть бабусі, дідусі чи ще одна родина з дітьми — малечі завжди веселіше разом.",
            "Ще один плюс — режим. У власному будинку дитина може поспати вдень у тиші, поки дорослі готують вечерю, а ввечері лягти у своє ліжко, не чекаючи, поки закінчиться свято в ресторані. Заїзд у котеджі з 14:00, тож навіть після довгої дороги буде час розкласти речі, погуляти й спокійно повечеряти.",
          ],
        },
        {
          h: "Опівніч для дітей: два «нові роки»",
          p: [
            "Більшість малюків не доживають до півночі, і це нормально. Популярна родинна ідея — влаштувати дитячий Новий рік раніше, наприклад о 20:00 чи 21:00: бій курантів із запису, бенгальські вогні, подарунки під ялинкою і тост дитячим шампанським. Діти щасливі, лягають спати вчасно, а дорослі зустрічають справжню опівніч уже спокійно.",
            "Для старших дітей, які хочуть дочекатися дванадцятої, підготуйте план на вечір: настільні ігри, квест з пошуком подарунків по будинку, новорічні листівки, які потім можна відкрити через рік. Гарна традиція — записати разом бажання на наступний рік і сховати їх у конверт, щоб прочитати наступного Нового року.",
          ],
        },
        {
          h: "Безпечне свято без феєрверків",
          p: [
            "Під час воєнного стану феєрверки, салюти й петарди в Україні заборонені. Торік поліція нагадувала, що хлопавки й бенгальські вогні дозволені, — і для дітей це навіть краще. Правила на цей Новий рік уточнюйте ближче до свята.",
            "Бенгальські вогні запалюйте надворі або на терасі, тримайте відро з водою чи сніг поруч, а малюкам давайте їх лише в руках дорослих. І пам’ятайте, що в новорічну ніч, найімовірніше, діятиме комендантська година, тож усе свято краще провести на території котеджу.",
          ],
        },
        {
          h: "Басейн, коли за вікном мороз",
          p: [
            "Теплий басейн узимку — найкраща розвага для дітей. На хуторі два криті басейни працюють щодня з 08:00 до 22:00, а ввечері в них вмикається м’яка підсвітка, яку діти особливо люблять. Поплавати перед святковою вечерею — гарний спосіб витратити енергію, щоб потім малеча спокійно сиділа за столом.",
            "Дорослі тим часом можуть по черзі вибратися в чан на дровах. Дітям гаряча вода чану підходить лише ненадовго й під наглядом, а краще обійтися теплим басейном.",
          ],
        },
        {
          h: "Ковзанка, тюбінг і перші лижі",
          p: [
            "У селі працює гірськолижний курорт Мигове, і для дітей тут чимало розваг. Пологі траси й лижна школа підходять для перших уроків, тюбінг — найвеселіша зимова пригода для всієї родини, а на ковзанці одночасно можуть кататися до 100 людей. Стан трас і роботу курорту в новорічні дні уточнюйте перед поїздкою.",
            "Плануйте активності на ранок і обід: узимку темніє рано, а втомлені діти ввечері важче налаштовуються на свято. Більше ідей — у статті «Карпати з дітьми взимку: чим зайнятися в Мигове».",
          ],
        },
        {
          h: "Ялинка, прикраси й подарунки",
          p: [
            "Візьміть із собою кілька улюблених прикрас, гірлянду й подарунки — так дитина відчує, що свято поїхало разом із родиною. Окрема радість — прикрашати будинок разом у перший вечір: паперові сніжинки, гірлянда на терасі, саморобні іграшки з шишок, зібраних у лісі.",
            "Подарунки зручно сховати заздалегідь, поки діти гуляють чи плавають. А для ранку 1 січня підготуйте маленький сюрприз — щоб перший день року почався з радості, а не з прибирання.",
          ],
        },
        {
          h: "Що взяти з собою",
          p: [
            "Для дітей — непромокальні комбінезони, дві пари рукавиць, теплі шкарпетки на зміну, купальники й шапочки для басейну, улюблені іграшки й нічник, якщо дитина звикла до нього. Постільна білизна та рушники вже входять у вартість, тож везти їх не потрібно. Повний список речей ми зібрали в статті «Що взяти в Карпати взимку: чекліст для сім’ї».",
            "Котеджі мають автономне живлення, тож світло й тепло не залежать від графіків відключень, а безкоштовний паркінг розташований поруч із будинками — зручно, коли машина повна речей і подарунків.",
          ],
        },
        {
          h: "Після Нового року — Різдво й Маланка",
          p: [
            "Зимові свята на Буковині тривають довго. Різдво тепер святкують 25 грудня, тож можна приїхати на обидва свята одразу. А 13–14 січня в селах і містечках краю, зокрема у Вашківцях, відбувається Маланка — яскраве дійство з ряджених, яке дітям точно запам’ятається. Детальніше — у статті «Різдво та Маланка на Буковині: де побачити свято і що варто знати».",
          ],
        },
        {
          h: "Забронюйте родинний Новий рік",
          p: [
            "Залиште заявку: вкажіть дати, скільки буде дорослих і дітей та їхній вік. Ми зателефонуємо, підтвердимо бронювання й підкажемо, який котедж найзручніший для родини. На новорічні дати діють окремі ціни та умови — уточнюйте їх під час дзвінка, а бронювати радимо якомога раніше.",
          ],
        },
      ],
    },
    en: {
      title: "New Year in the Carpathians with kids: a cottage celebration",
      excerpt:
        "New Year in the Carpathians with kids: preparing the celebration in a cottage, what to do if little ones can’t wait for midnight, pools, skating and tubing.",
      body: [
        {
          p: [
            "New Year in the Carpathians with kids means snow to roll in, a tree in a warm house and the feeling of a real winter fairy tale. But for the holiday to work for children and adults alike, it is worth planning a little: routine, activities, presents and safety. Here is how to celebrate New Year as a family in a cottage in Myhove so that nobody gets worn out and everyone has something to remember.",
          ],
        },
        {
          h: "Why a cottage beats a hotel",
          p: [
            "With children you need space: somewhere to run around, to nap during the day, to spread out toys without worrying about noise. A cottage at the farmstead is rented as a whole, so children’s laughter at seven in the morning bothers no one.",
            "The house has a fully equipped kitchen, so you can cook a children’s menu yourselves instead of searching for a place with suitable dishes. And the cottages sleep 8 to 14 guests, so grandparents or another family with children can easily come along — kids always have more fun together.",
            "Routine is another plus. In your own house a child can nap in quiet while the adults cook dinner, and go to bed in their own bed in the evening without waiting for a restaurant party to end. Check-in is from 14:00, so even after a long drive there is time to unpack, go for a walk and have a calm dinner.",
          ],
        },
        {
          h: "Midnight for kids: two “New Years”",
          p: [
            "Most little ones don’t make it to midnight, and that is fine. A popular family idea is to hold a children’s New Year earlier, say at 20:00 or 21:00: a recorded clock chime, sparklers, presents under the tree and a toast with children’s fizzy drink. The kids are happy and go to bed on time, and the adults greet the real midnight in peace.",
            "For older children who want to stay up until twelve, prepare a plan for the evening: board games, a treasure hunt for presents around the house, New Year cards to open a year later. A nice tradition is to write down wishes for the coming year together and seal them in an envelope to read next New Year.",
          ],
        },
        {
          h: "A safe celebration without fireworks",
          p: [
            "Under martial law, fireworks, salutes and firecrackers are banned in Ukraine. Last year the police reminded people that party poppers and sparklers are allowed — which is even better for children. Check this year’s rules closer to the holiday.",
            "Light sparklers outdoors or on the terrace, keep a bucket of water or some snow nearby, and let little ones hold them only together with an adult. Also remember that a curfew will most likely apply on New Year’s night, so it is best to spend the whole celebration at the cottage.",
          ],
        },
        {
          h: "A pool while it’s freezing outside",
          p: [
            "A warm pool in winter is the best fun for children. At the farmstead two indoor pools are open daily from 08:00 to 22:00, and in the evening soft lighting comes on, which children especially love. A swim before the festive dinner is a good way to burn off energy so the little ones sit calmly at the table later.",
            "Meanwhile the adults can take turns in the wood-fired hot tub. The hot water of the tub suits children only briefly and under supervision; the warm pool is a better choice for them.",
          ],
        },
        {
          h: "Skating, tubing and first skis",
          p: [
            "The Myhove ski resort operates in the village and has plenty for children. Gentle runs and a ski school suit first lessons, tubing is the most fun winter adventure for the whole family, and up to 100 people can skate on the ice rink at once. Check slope conditions and the resort’s holiday hours before the trip.",
            "Plan activities for the morning and early afternoon: it gets dark early in winter, and tired children find it harder to get into the festive mood in the evening. More ideas are in “The Carpathians with children in winter: what to do in Myhove”.",
          ],
        },
        {
          h: "The tree, decorations and presents",
          p: [
            "Bring a few favourite decorations, fairy lights and the presents — so your child feels the holiday travelled with the family. Decorating the house together on the first evening is a joy of its own: paper snowflakes, lights on the terrace, homemade ornaments from pine cones collected in the forest.",
            "It is easy to hide presents in advance while the children are out walking or swimming. And for the morning of 1 January, prepare a small surprise so the first day of the year starts with joy rather than tidying up.",
          ],
        },
        {
          h: "What to bring",
          p: [
            "For the children: waterproof snowsuits, two pairs of mittens, spare warm socks, swimwear and swim caps, favourite toys and a night light if your child is used to one. Bed linen and towels are included in the price, so there is no need to bring them. We put together a full list in “What to pack for the Carpathians in winter: a family checklist”.",
            "The cottages have backup power, so light and heat do not depend on outage schedules, and free parking is right next to the houses — handy when the car is full of bags and presents.",
          ],
        },
        {
          h: "After New Year: Christmas and Malanka",
          p: [
            "Winter holidays in Bukovyna last a long time. Christmas is now celebrated on 25 December, so you can come for both holidays at once. And on 13–14 January, villages and towns in the region, including Vashkivtsi, hold Malanka — a vivid masked celebration children are sure to remember. Read more in “Christmas and Malanka in Bukovyna: where to see the festival and what to know”.",
          ],
        },
        {
          h: "Book a family New Year",
          p: [
            "Send us a request with your dates, the number of adults and children and their ages. We will call to confirm the booking and suggest the most convenient cottage for your family. New Year dates have their own prices and terms — please check them on the call, and we recommend booking as early as possible.",
          ],
        },
      ],
    },
  },
  {
    slug: "new-year-menu-cottage",
    date: "2026-11-09",
    cover: "/assets/cottage-5-dining-2.jpg",
    uk: {
      title: "Новорічне меню для компанії в котеджі: план на 10–14 людей",
      excerpt:
        "Новорічне меню для компанії в котеджі в Карпатах: що приготувати на 10–14 людей, як поділити обов’язки й не провести свято біля плити.",
      body: [
        {
          p: [
            "Новорічне меню для компанії — мабуть, найбільша організаційна задача свята, особливо коли ви зустрічаєте Новий рік у котеджі в горах. Нагодувати 10–14 людей кілька днів поспіль і при цьому самим відпочити цілком реально, якщо все продумати заздалегідь. Ділимося планом, який допоможе провести новорічні дні в Мигове за великим столом, а не біля плити.",
          ],
        },
        {
          h: "Почніть з кількості прийомів їжі",
          p: [
            "Спершу порахуйте не страви, а прийоми їжі. Якщо ви приїжджаєте 31 грудня і їдете 3 січня, це три сніданки, кілька обідів і три вечері, одна з яких — святкова. Святкова вечеря забирає найбільше сил, а решту днів краще зробити максимально простими.",
            "Правило, яке рятує: одна велика страва на вечерю замість п’яти маленьких. Казан плову, запечене м’ясо з овочами чи велика каструля супу нагодують усіх і не потребують цілого дня на кухні.",
          ],
        },
        {
          h: "Поділіть обов’язки ще вдома",
          p: [
            "Найкраще працює схема «кожна пара чи сім’я відповідає за один прийом їжі». Одні готують святкову вечерю, інші — сніданок 1 січня, треті — мангал. Так ніхто не стоїть біля плити всі вихідні, а меню виходить різноманітним.",
            "Створіть спільний список у месенджері: хто що везе, хто купує напої, хто відповідає за десерт і ялинкові прикраси. Це займе десять хвилин, але позбавить від трьох однакових салатів і відсутності хліба.",
          ],
        },
        {
          h: "Святкова вечеря: що встигнути заздалегідь",
          p: [
            "Усе, що можна приготувати вдома, краще приготувати вдома: відварити овочі для салатів, замаринувати м’ясо, спекти торт чи печиво, нарізати сир і ковбаси та скласти в контейнери. На місці залишиться лише заправити, запекти й красиво подати.",
            "Для святкового столу на 12 людей зазвичай вистачає двох-трьох салатів, однієї гарячої страви, нарізок, закусок і десерту. Не варто готувати «як удома на тиждень»: зранку 1 січня все одно залишиться багато.",
            "У котеджах хутора повністю обладнана кухня, а в котеджах 05 і 06 у вітальні стоїть стіл на 12 гостей — компанія вміщується за одним столом.",
          ],
        },
        {
          h: "Мангал узимку: чому це гарна ідея",
          p: [
            "Шашлик на морозі — окреме карпатське задоволення. На терасі котеджу є мангал, а в котеджі 04 — ще й окрема мангальна зона. Узимку смажити м’ясо навіть приємніше, ніж улітку: тепло вогню, сніг довкола і чай у термосі.",
            "Кілька практичних порад: візьміть із собою вугілля й розпалювач, бо в новорічні дні магазини можуть працювати скорочено; подбайте про теплі рукавиці для того, хто біля мангалу; маринуйте м’ясо ще вдома в щільних контейнерах.",
          ],
        },
        {
          h: "Карпатські акценти на столі",
          p: [
            "Додайте до меню щось місцеве: банош із бринзою і шкварками, гриби, домашні сири чи карпатський мед. Частину продуктів можна купити дорогою, у Вижниці чи Чернівцях — заодно це гарний привід зупинитися й прогулятися.",
            "Великі закупи краще зробити до приїзду: ближче до 31 грудня в магазинах черги, а 1 січня частина з них може не працювати.",
          ],
        },
        {
          h: "Сніданок 1 січня та легкі дні",
          p: [
            "Найпростіший сніданок після святкової ночі — залишки зі столу, яєчня на всіх і велика турка кави. Якщо хочеться чогось особливого, заздалегідь замісіть тісто на млинці або сирники: зранку залишиться тільки посмажити.",
            "Решту днів тримайтеся простого меню: каша чи гранола на сніданок, суп на обід, мангал або паста на вечерю. Між прийомами їжі — басейн: на хуторі два криті басейни працюють щодня з 08:00 до 22:00, а ввечері можна розтопити чан на дровах. Тільки не поєднуйте гарячу воду з алкоголем — для чану візьміть трав’яний чай.",
          ],
        },
        {
          h: "Напої та дитяче меню",
          p: [
            "Напої — те, що найчастіше закінчується першим. Розраховуйте воду й соки з запасом, особливо якщо в компанії діти, і не забудьте про гарячі напої: глінтвейн, какао й трав’яний чай після прогулянки на морозі смакують найкраще. Спеції для глінтвейну й апельсини зручно привезти з дому.",
            "Якщо з вами діти, приготуйте для них окремі прості страви, які вони точно їдять: макарони, котлети, млинці. Святковий стіл для дорослих часто буває надто гострим чи жирним для малечі, а голодна дитина — найшвидший спосіб зіпсувати настрій усім. Дитяче шампанське й фрукти на опівнічний тост — маленька деталь, яку діти пам’ятають.",
          ],
        },
        {
          h: "Гості на вечерю і прибирання",
          p: [
            "Якщо до вас на святкову вечерю приїдуть друзі без ночівлі, вони можуть приєднатися за окрему плату, у яку входять басейни й рушники. Врахуйте їх у меню й кількості посуду.",
            "Прибирання після свята — ще один привід для графіка. Домовтеся, що посуд миє та сім’я, яка не готувала, і заведіть кілька великих пакетів для сміття вже в перший вечір. Тоді 1 січня почнеться з кави на терасі, а не з гори тарілок.",
          ],
        },
        {
          h: "Забронюйте котедж на новорічні дні",
          p: [
            "Залиште заявку: вкажіть дати, кількість гостей і побажання щодо чану. Ми зателефонуємо, підтвердимо бронювання й підкажемо, який котедж найкраще підійде для великої компанії. На новорічні дати діють окремі ціни та умови — уточнюйте їх під час дзвінка. Ще більше порад для великої групи — у статті «Котедж у Карпатах для великої компанії на 10–14 осіб».",
          ],
        },
      ],
    },
    en: {
      title: "A New Year menu for a group in a cottage: a plan for 10–14",
      excerpt:
        "A New Year menu for a group in a Carpathian cottage: what to cook for 10–14 people, how to share the work and avoid a holiday at the stove.",
      body: [
        {
          p: [
            "A New Year menu for a group is probably the biggest organisational task of the holiday, especially when you celebrate in a mountain cottage. Feeding 10 to 14 people for several days in a row while still getting some rest yourselves is entirely possible if you plan ahead. Here is a plan to help you spend the New Year days in Myhove around a big table rather than at the stove.",
          ],
        },
        {
          h: "Start by counting the meals",
          p: [
            "First count meals, not dishes. If you arrive on 31 December and leave on 3 January, that is three breakfasts, a few lunches and three dinners, one of them festive. The festive dinner takes the most effort, so keep the other days as simple as possible.",
            "A rule that saves the day: one big dish for dinner instead of five small ones. A pot of pilaf, roast meat with vegetables or a big pan of soup will feed everyone and won’t take the whole day in the kitchen.",
          ],
        },
        {
          h: "Share out the work before you leave",
          p: [
            "The scheme that works best is “each couple or family is responsible for one meal”. One cooks the festive dinner, another does breakfast on 1 January, a third handles the barbecue. That way nobody stands at the stove all weekend, and the menu stays varied.",
            "Create a shared list in your messenger: who brings what, who buys drinks, who is in charge of dessert and tree decorations. It takes ten minutes but saves you from three identical salads and no bread.",
          ],
        },
        {
          h: "The festive dinner: what to do in advance",
          p: [
            "Whatever can be made at home is best made at home: boil vegetables for salads, marinate the meat, bake a cake or cookies, slice cheese and cured meats and pack everything into containers. On site you only need to dress, bake and serve nicely.",
            "For a festive table of 12, two or three salads, one hot dish, platters, snacks and a dessert are usually enough. There is no need to cook as if for a week at home: there will be plenty left on the morning of 1 January anyway.",
            "The farmstead’s cottages have fully equipped kitchens, and cottages 05 and 06 have a table for 12 guests in the living room, so the whole group fits around one table.",
          ],
        },
        {
          h: "A winter barbecue: why it’s a good idea",
          p: [
            "Grilled meat in the frost is a special Carpathian pleasure. The cottage terrace has a barbecue, and cottage 04 also has a separate barbecue area. In winter, grilling is even nicer than in summer: the warmth of the fire, snow all around and tea in a thermos.",
            "A few practical tips: bring charcoal and firelighters, as shops may have shorter hours over the holidays; give whoever is at the grill warm gloves; marinate the meat at home in sealed containers.",
          ],
        },
        {
          h: "Carpathian touches on the table",
          p: [
            "Add something local to the menu: banosh with bryndza cheese and cracklings, mushrooms, local cheeses or Carpathian honey. You can buy some of it on the way, in Vyzhnytsia or Chernivtsi — a good excuse to stop and stretch your legs.",
            "Do the big shop before you arrive: close to 31 December the queues are long, and on 1 January some shops may be closed.",
          ],
        },
        {
          h: "Breakfast on 1 January and easy days",
          p: [
            "The simplest breakfast after the festive night is leftovers from the table, scrambled eggs for everyone and a big pot of coffee. If you want something special, mix pancake or syrnyky batter in advance: in the morning you only need to fry them.",
            "For the other days stick to a simple menu: porridge or granola for breakfast, soup for lunch, barbecue or pasta for dinner. Between meals, the pool: at the farmstead two indoor pools are open daily from 08:00 to 22:00, and in the evening you can heat the wood-fired hot tub. Just don’t combine hot water with alcohol — bring herbal tea for the hot tub.",
          ],
        },
        {
          h: "Drinks and a children’s menu",
          p: [
            "Drinks are what usually runs out first. Plan water and juice with a margin, especially if there are children in the group, and don’t forget hot drinks: mulled wine, cocoa and herbal tea taste best after a walk in the frost. Mulled-wine spices and oranges are easy to bring from home.",
            "If children are coming, prepare simple separate dishes you know they eat: pasta, meatballs, pancakes. A festive table for adults is often too spicy or rich for little ones, and a hungry child is the quickest way to spoil everyone’s mood. Children’s fizzy drink and fruit for the midnight toast is a small detail kids remember.",
          ],
        },
        {
          h: "Dinner guests and tidying up",
          p: [
            "If friends join you for the festive dinner without staying overnight, they can come for an extra fee, which includes the pools and towels. Count them in the menu and the number of plates.",
            "Tidying up after the party is another reason for a rota. Agree that the family that didn’t cook does the dishes, and put out a few large rubbish bags on the first evening. Then 1 January starts with coffee on the terrace, not a mountain of plates.",
          ],
        },
        {
          h: "Book a cottage for the New Year holidays",
          p: [
            "Send us a request with your dates, the number of guests and any wishes about the hot tub. We will call to confirm the booking and suggest the cottage that best suits a large group. New Year dates have their own prices and terms — please check them on the call. For more tips for big groups, see “A Carpathian cottage for a large group of 10–14 people”.",
          ],
        },
      ],
    },
  },
  {
    slug: "valentines-day-carpathians",
    date: "2026-11-09",
    cover: "/assets/spa-jacuzzi-1.jpg",
    uk: {
      title: "Романтичний відпочинок у Карпатах на День закоханих",
      excerpt:
        "Романтичний відпочинок у Карпатах на 14 лютого: чан на дровах під зорями, теплий басейн, зимовий ліс і вечеря вдвох. План вихідних у Мигове.",
      body: [
        {
          p: [
            "Романтичний відпочинок у Карпатах — мабуть, найкращий подарунок на День закоханих: без поспіху, без натовпу й без нескінченних справ. У 2027 році 14 лютого припадає на неділю, тож можна взяти цілі вихідні з 12 або 13 лютого і поїхати в гори вдвох. Розповідаємо, як спланувати такі дні в Мигове на Буковині, що робити й про що подбати заздалегідь, щоб замість метушні були тиша, тепло й час одне для одного.",
          ],
        },
        {
          h: "Чому саме Карпати в лютому",
          p: [
            "Лютий у горах — це сніг на смереках, рання темрява і довгі вечори, які самі просять камін, ковдру й теплу воду. Туристичний пік новорічних свят уже минув, тож навіть на вихідних спокійніше, ніж у січні. Саме в таку пору найлегше вимкнути «міський режим»: дні короткі, тож планів менше, а часу для розмов більше.",
            "Мигове лежить у Буковинських Карпатах, приблизно за 60 км від Чернівців. Тут немає шуму великого курорту, зате є все, що потрібно для романтичної поїздки: ліс, гори, невеликий гірськолижний курорт у селі й SPA просто біля будинку. Чим Мигове відрізняється від великих курортів, ми детально розповіли в статті «Мигове чи Буковель: де краще відпочити в Карпатах».",
          ],
        },
        {
          h: "Чан на дровах під зорями",
          p: [
            "Головний романтичний момент таких вихідних — вечір у чані. Гаряча вода, морозне повітря, пара над поверхнею і зорі над лісом: такі хвилини запам’ятовуються надовго. На «Хуторі Солонець» є чан на дровах — домовтеся про нього заздалегідь, щоб вода була готова саме тоді, коли вам зручно.",
            "Кілька порад: не беріть із собою в чан алкоголь, краще трав’яний чай у термосі; робіть перерви кожні 15–20 хвилин; підготуйте теплі халати й капці, щоб дійти до будинку без поспіху. Детальніше про те, як правильно паритися, читайте в статті «Чан на дровах у Карпатах: що це і як правильно паритися».",
          ],
        },
        {
          h: "Теплий басейн і джакузі вдень",
          p: [
            "Поки чан чекає на вечір, удень можна поплавати. На хуторі два криті басейни, які працюють щодня з 08:00 до 22:00, а також джакузі. Уранці, коли більшість гостей ще снідає, у басейні особливо тихо — гарний час, щоб просто полежати на воді й дивитися на засніжений ліс.",
            "Якщо погода зіпсується, план від цього не постраждає: SPA працює за будь-якої погоди. Про це ми писали окремо в статті «СПА в будь-яку погоду: басейни, джакузі та чан на дровах».",
          ],
        },
        {
          h: "Прогулянка засніженим лісом",
          p: [
            "Найпростіша романтика — прогулянка вдвох. Ліс починається одразу біля хутора, тож не потрібно нікуди їхати. Узимку обирайте короткі маршрути на годину-дві, виходьте після сніданку й повертайтеся засвітла: у лютому темніє рано.",
            "Для прогулянки знадобляться непромокальне взуття з протектором, термос і щось перекусити. Кілька коротких маршрутів біля села ми зібрали в статті «Маршрути біля Мигового: короткі походи, нацпарк і водоспади».",
          ],
        },
        {
          h: "Лижі, ковзанка чи нічого не робити",
          p: [
            "Якщо хочеться трохи активності, узимку в селі працює гірськолижний курорт Мигове: траси для новачків, лижна школа, вечірнє катання й ковзанка. Покататися на ковзанах удвох увечері, коли вмикаються ліхтарі, — дуже кінематографічна ідея для 14 лютого.",
            "А можна й нічого не планувати. Дозвольте собі прокинутися без будильника, довго снідати й не дивитися на годинник. Для багатьох пар саме цього найбільше не вистачає в місті.",
          ],
        },
        {
          h: "Вечеря вдвох у котеджі",
          p: [
            "У кожному котеджі хутора повністю обладнана кухня, обідній стіл і тераса з видом на гори, тож романтичну вечерю можна приготувати самостійно. Візьміть із собою улюблене вино, свічки, сир і фрукти, а продукти для вечері купіть дорогою — у Вижниці чи Чернівцях.",
            "Ще одна ідея — мангал. Стейк чи овочі на вугіллі під легким снігом смакують інакше, ніж удома. А після вечері — знову тепло будинку: котеджі мають автономне живлення, тож світло й тепло не залежать від графіків відключень.",
            "Щоб не провести вечір біля плити, обирайте прості страви: паста з грибами, запечені овочі, сирна тарілка й фондю, глінтвейн чи гарячий шоколад на десерт. Усе, що можна, підготуйте ще вдома — нарізати, замаринувати, скласти в контейнери. Тоді на кухні ви будете разом, а не по черзі.",
          ],
        },
        {
          h: "Що взяти з собою",
          p: [
            "Романтичні вихідні тримаються на дрібницях, тож їх варто покласти в сумку заздалегідь. Купальники для басейну й чану, теплі шкарпетки, шапки й рукавиці для вечора надворі, зручні светри для будинку. Для настрою — свічки, плейлист, улюблена настільна гра чи книжка, яку давно хотіли почитати вголос.",
            "Якщо готуєте сюрприз, продумайте його наперед: маленький подарунок під подушкою, листівка, написана від руки, сніданок, приготований поки інша половинка ще спить. Такі речі не потребують бюджету, але саме їх згадують через роки.",
            "І ще одне: залиште ноутбук удома, а телефон хоча б на вечір покладіть подалі. Карпати найкраще працюють тоді, коли їм не заважають сповіщення.",
          ],
        },
        {
          h: "Удвох чи з друзями",
          p: [
            "Важливо знати: котеджі на хуторі орендуються повністю, і вони розраховані на компанії — від 8 до 14 гостей. Для пари це означає багато простору й повну приватність: ніяких сусідів за стіною. Орієнтовна вартість — від 9 000 грн за добу за будинок; ціни й умови на святкові дати уточнюйте під час дзвінка.",
            "Якщо хочеться розділити вихідні з близькими, поїдьте кількома парами. Кожна має свою спальню, вечеряти можна разом, а в чані й басейні вистачить місця всім. Такий формат часто виходить навіть затишнішим, ніж поїздка вдвох.",
          ],
        },
        {
          h: "Як забронювати вихідні на 14 лютого",
          p: [
            "Вихідні навколо Дня закоханих бронюють заздалегідь, тож краще не відкладати. Залиште заявку з датами, кількістю гостей і побажаннями щодо чану чи джакузі — ми зателефонуємо, підтвердимо дати й підкажемо, який будинок підійде найкраще. Якщо хочете зробити сюрприз, запитайте про подарунковий сертифікат: умови уточнимо під час дзвінка.",
          ],
        },
      ],
    },
    en: {
      title: "A romantic Valentine’s Day getaway in the Carpathians",
      excerpt:
        "A romantic getaway in the Carpathians for 14 February: a wood-fired hot tub under the stars, warm pools, a snowy forest and dinner for two in Myhove.",
      body: [
        {
          p: [
            "A romantic getaway in the Carpathians is perhaps the best Valentine’s Day gift: no rush, no crowds and no endless to-do lists. In 2027, 14 February falls on a Sunday, so you can take the whole weekend from 12 or 13 February and head to the mountains together. Here is how to plan those days in Myhove in Bukovyna, what to do and what to arrange in advance, so that instead of fuss you get quiet, warmth and time for each other.",
          ],
        },
        {
          h: "Why the Carpathians in February",
          p: [
            "February in the mountains means snow on the spruces, early dusk and long evenings that call for a blanket and warm water. The New Year peak is over, so even at weekends it is calmer than in January. This is exactly when it is easiest to switch off “city mode”: the days are short, so there are fewer plans and more time to talk.",
            "Myhove sits in the Bukovynian Carpathians, about 60 km from Chernivtsi. There is none of the noise of a big resort, yet everything you need for a romantic trip is here: forest, mountains, a small ski resort in the village and a spa right next to your house. We compared Myhove with the big resorts in our article “Myhove or Bukovel: where to holiday in the Carpathians”.",
          ],
        },
        {
          h: "A wood-fired hot tub under the stars",
          p: [
            "The most romantic moment of the weekend is an evening in the hot tub. Hot water, frosty air, steam rising and stars above the forest — moments like these stay with you for a long time. Hutir Solonets has a wood-fired hot tub; arrange it in advance so the water is ready exactly when you want it.",
            "A few tips: skip the alcohol in the tub and bring herbal tea in a thermos instead; take a break every 15–20 minutes; have warm robes and slippers ready so you can walk back to the house slowly. Read more in our article “A wood-fired hot tub in the Carpathians: what it is and how to enjoy it”.",
          ],
        },
        {
          h: "Warm pools and a jacuzzi by day",
          p: [
            "While the hot tub waits for the evening, you can swim during the day. The farmstead has two indoor pools open daily from 08:00 to 22:00, plus a jacuzzi. In the morning, when most guests are still at breakfast, the pool is especially quiet — a lovely time to simply float and look out at the snowy forest.",
            "If the weather turns, the plan still works: the spa is open whatever the weather. We wrote about that in “Spa in any weather: pools, jacuzzi and a wood-fired hot tub”.",
          ],
        },
        {
          h: "A walk through the snowy forest",
          p: [
            "The simplest romance is a walk for two. The forest begins right by the farmstead, so you don’t need to drive anywhere. In winter, choose short routes of an hour or two, set off after breakfast and come back while it is still light: it gets dark early in February.",
            "You will need waterproof shoes with a good tread, a thermos and a snack. We collected several short trails near the village in “Trails near Myhove: short hikes, a national park and waterfalls”.",
          ],
        },
        {
          h: "Skiing, skating or doing nothing",
          p: [
            "If you want a little activity, the Myhove ski resort operates in the village in winter, with beginner runs, a ski school, evening skiing and an ice rink. Skating together in the evening, when the lights come on, is a very cinematic idea for 14 February.",
            "Or plan nothing at all. Let yourselves wake up without an alarm, linger over breakfast and ignore the clock. For many couples this is exactly what city life is missing.",
          ],
        },
        {
          h: "Dinner for two in the cottage",
          p: [
            "Every cottage at the farmstead has a fully equipped kitchen, a dining table and a terrace with a mountain view, so you can cook a romantic dinner yourselves. Bring your favourite wine, candles, cheese and fruit, and pick up groceries on the way — in Vyzhnytsia or Chernivtsi.",
            "Another idea is the barbecue. Steak or vegetables cooked over charcoal in light snow taste different from those at home. After dinner, it’s back to the warmth of the house: the cottages have backup power, so light and heat do not depend on outage schedules.",
            "To avoid spending the evening at the stove, choose simple dishes: pasta with mushrooms, roasted vegetables, a cheese board or fondue, mulled wine or hot chocolate for dessert. Prepare whatever you can at home — chop, marinate and pack into containers. Then you will be in the kitchen together rather than taking turns.",
          ],
        },
        {
          h: "What to bring",
          p: [
            "A romantic weekend rests on little things, so pack them in advance. Swimwear for the pool and hot tub, warm socks, hats and gloves for the evening outdoors, comfy jumpers for the house. For the mood: candles, a playlist, a favourite board game or a book you have long wanted to read aloud.",
            "If you are planning a surprise, think it through ahead of time: a small gift under the pillow, a handwritten card, breakfast made while your partner is still asleep. None of this needs a budget, yet these are the things people remember years later.",
            "And one more thing: leave the laptop at home and put your phone away, at least for the evening. The Carpathians work best when notifications don’t get in the way.",
          ],
        },
        {
          h: "Just the two of you or with friends",
          p: [
            "It is worth knowing that the farmstead’s cottages are rented as a whole and are designed for groups of 8 to 14 guests. For a couple, that means plenty of space and complete privacy, with no neighbours behind the wall. The approximate price is from 14,000 UAH per night for the house; please check prices and terms for holiday dates when we call.",
            "If you’d like to share the weekend with close friends, come as several couples. Each has its own bedroom, dinners can be shared, and there is room for everyone in the hot tub and pool. This format often turns out even cosier than a trip for two.",
          ],
        },
        {
          h: "How to book your Valentine’s weekend",
          p: [
            "Weekends around Valentine’s Day are booked early, so it is best not to wait. Send a request with your dates, the number of guests and any wishes about the hot tub or jacuzzi — we will call to confirm the dates and suggest the best house. If you want to make it a surprise, ask about a gift certificate: we will go over the terms on the call.",
          ],
        },
      ],
    },
  },
  {
    slug: "march-8-carpathians",
    date: "2026-11-09",
    cover: "/assets/cottage-7-living.jpg",
    uk: {
      title: "8 Березня в Карпатах: відпочинок у подарунок",
      excerpt:
        "Як подарувати на 8 Березня відпочинок у Карпатах: вихідні з басейном і чаном у Мигове для мами, коханої чи подруг. Дати 2027 року й практичні поради.",
      body: [
        {
          p: [
            "8 Березня в Карпатах — подарунок, який не припаде пилом на полиці. Замість чергового букета можна подарувати кілька днів тиші: теплий басейн, чан на дровах, прогулянки лісом і час, коли нікуди не треба поспішати. Розповідаємо, як організувати відпочинок у подарунок у Мигове на Буковині — для коханої, мами чи компанії подруг, — і про що подумати заздалегідь.",
          ],
        },
        {
          h: "Коли їхати: дати 2027 року",
          p: [
            "У 2027 році 8 березня припадає на понеділок. Найзручніше планувати поїздку на вихідні 6–7 березня з виїздом у неділю або, якщо вдасться взяти вихідний, — до понеділка включно.",
            "Зважайте: поки діє воєнний стан, святкові дні автоматично не стають вихідними, і графік роботи визначає роботодавець. Тож чи буде 8 березня 2027 року вихідним саме для вас, краще уточнити заздалегідь, а поїздку планувати на вихідні.",
            "Ще одна порада щодо дат: якщо є можливість, приїжджайте в п’ятницю ввечері або в суботу зранку. Заїзд у котеджі з 14:00, тож навіть після дороги ви встигнете поплавати в басейні до вечері, а повноцінний день у горах залишиться на неділю.",
          ],
        },
        {
          h: "Кому підійде такий подарунок",
          p: [
            "Коханій — як романтичні вихідні вдвох або разом із друзями. Мамі — як нагода нарешті відпочити, поки хтось інший готує сніданок. Подругам — як «дівочий» виїзд: розмови до ночі, SPA вдень і жодних побутових справ.",
            "Котеджі на хуторі орендуються повністю й розраховані на 8–14 гостей, тому формат «кілька подруг чи вся родина в одному будинку» тут особливо вдалий. У кожного своя спальня, а вечеряти можна за одним великим столом.",
          ],
        },
        {
          h: "Що чекає на початку березня в горах",
          p: [
            "На початку березня в Карпатах ще зима: сніг у лісі, морозні ранки й перші сонячні дні. Гірськолижний курорт Мигове зазвичай працює з грудня до березня, тож якщо сніг тримається, можна встигнути покататися на пологих трасах, сходити на ковзанку чи спуститися на тюбінгу. Стан трас перед поїздкою уточнюйте.",
            "Якщо снігу вже мало, нічого страшного: березень — гарний час для неспішних прогулянок лісом і теплих вечорів на терасі. А для поїздки знадобиться той самий одяг, що й узимку, — список речей ми зібрали в статті «Що взяти в Карпати взимку: чекліст для сім’ї».",
          ],
        },
        {
          h: "SPA-день без поспіху",
          p: [
            "Головне в такому подарунку — дозволити собі нічого не робити. На хуторі два криті басейни, що працюють щодня з 08:00 до 22:00, відкритий басейн, джакузі та чан на дровах. Ранок у басейні, обід на терасі, вечір у гарячому чані під зорями — ось і весь розклад.",
            "Чан варто замовити заздалегідь, щоб вода була готова на зручний час. Якщо ви ще не пробували, почитайте нашу статтю «Чан на дровах у Карпатах: що це і як правильно паритися» — там є прості поради для першого разу.",
          ],
        },
        {
          h: "Святковий сніданок і вечеря",
          p: [
            "У котеджах повністю обладнана кухня й мангал, тож святкове меню можна продумати самостійно. Гарна ідея для 8 Березня — сніданок, який готує не та, кого вітають: млинці, ягоди, кава й квіти на столі. Візьміть із собою скатертину чи свічки, і звичайний ранок стане святковим.",
            "Увечері — велика спільна вечеря. Продукти краще купити дорогою, у Вижниці чи Чернівцях, а розподілити, хто що готує, ще вдома. Так святкова вечеря буде радістю, а не роботою.",
            "Квіти теж можна привезти з собою або купити дорогою — живий букет на дерев’яному столі серед гір виглядає зовсім інакше, ніж у міській квартирі. А для вечора біля чану чи на терасі прихопіть теплі пледи: на початку березня вечори в горах ще морозні.",
          ],
        },
        {
          h: "Як оформити сюрприз",
          p: [
            "Якщо хочете, щоб поїздка стала сюрпризом, заздалегідь домовтеся про дати з тими, кого везете, — хоча б натякніть, щоб вихідні були вільні. Ідея на згадку: роздрукуйте «запрошення» з датами й фото будинку і вручіть його 8 березня або раніше.",
            "Ще один варіант — подарунковий сертифікат. Тоді отримувачка сама обере зручні дати. Умови сертифікатів уточнюйте під час дзвінка.",
          ],
        },
        {
          h: "Якщо їдете з дітьми або батьками",
          p: [
            "8 Березня — гарний привід для поїздки кількох поколінь. Діти можуть заздалегідь підготувати листівки чи невеликі подарунки й вручити їх за святковим сніданком, а тато — взяти на себе кухню на всі вихідні. А теплі басейни з м’якою вечірньою підсвіткою подобаються дітям не менше, ніж дорослим.",
            "Якщо з вами старші батьки, продумайте спокійний ритм: менше переїздів, більше часу в теплі, коротка прогулянка лісом замість довгого маршруту. Великий будинок, де в кожного своя спальня, дозволяє всім відпочивати у власному темпі й не заважати одне одному.",
            "Ідеї для дітей узимку ми зібрали окремо в статті «Карпати з дітьми взимку: чим зайнятися в Мигове».",
          ],
        },
        {
          h: "Практичні дрібниці",
          p: [
            "Заїзд у котеджі з 14:00, виїзд до 11:00. Постільна білизна, рушники й паркінг уже входять у вартість, тож везти потрібно лише особисті речі, купальники та теплий одяг. Котеджі мають автономне живлення, тож світло й тепло не залежать від графіків відключень.",
            "Орієнтовна вартість — від 9 000 грн за добу за будинок. Ціни на березневі святкові вихідні можуть відрізнятися, тому уточнюйте їх під час бронювання. Як дістатися до Мигового з різних міст, ми розповіли в статті «Як дістатися до Мигового: з Чернівців, Києва, Львова та Івано-Франківська».",
          ],
        },
        {
          h: "Забронюйте відпочинок у подарунок",
          p: [
            "Залиште заявку: вкажіть дати, скільки буде гостей і чи хочете ви чан або джакузі у певний час. Ми зателефонуємо, підтвердимо бронювання й підкажемо, який котедж підійде для вашої компанії. Найкращий подарунок на 8 Березня — той, після якого хочеться повернутися.",
          ],
        },
      ],
    },
    en: {
      title: "8 March in the Carpathians: a getaway as a gift",
      excerpt:
        "How to give a Carpathian getaway for 8 March: a weekend with pools and a wood-fired hot tub in Myhove for your partner, mum or friends. 2027 dates and tips.",
      body: [
        {
          p: [
            "Celebrating 8 March in the Carpathians is a gift that will never gather dust on a shelf. Instead of another bouquet, you can give a few days of quiet: a warm pool, a wood-fired hot tub, forest walks and time with nowhere to rush. Here is how to arrange a getaway as a gift in Myhove in Bukovyna — for your partner, your mum or a group of friends — and what to think about in advance.",
          ],
        },
        {
          h: "When to go: the 2027 dates",
          p: [
            "In 2027, 8 March falls on a Monday. The easiest plan is the weekend of 6–7 March, leaving on Sunday, or staying until Monday if you can take the day off.",
            "Keep in mind that while martial law is in force in Ukraine, public holidays do not automatically become days off, and employers set the work schedule. So check in advance whether 8 March 2027 will be a day off for you, and plan the trip around the weekend.",
            "One more tip on dates: if you can, arrive on Friday evening or Saturday morning. Check-in is from 14:00, so even after the drive you will have time for a swim before dinner, and Sunday stays free for a full day in the mountains.",
          ],
        },
        {
          h: "Who this gift suits",
          p: [
            "Your partner — as a romantic weekend for two or together with friends. Your mum — as a chance to finally rest while someone else makes breakfast. Your friends — as a girls’ trip: talking late into the night, spa time by day and no chores at all.",
            "The farmstead’s cottages are rented as a whole and designed for 8 to 14 guests, so a group of friends or the whole family in one house works especially well here. Everyone has a bedroom, and dinner can be shared at one big table.",
          ],
        },
        {
          h: "What early March is like in the mountains",
          p: [
            "In early March it is still winter in the Carpathians: snow in the forest, frosty mornings and the first sunny days. The Myhove ski resort usually runs from December to March, so if the snow holds you can still enjoy the gentle runs, the ice rink or a tubing ride. Check the slope conditions before you go.",
            "If there is little snow left, that’s fine too: March is a good time for unhurried forest walks and warm evenings on the terrace. You will need the same clothes as in winter — see our list in “What to pack for the Carpathians in winter: a family checklist”.",
          ],
        },
        {
          h: "A spa day without hurry",
          p: [
            "The heart of this gift is permission to do nothing. The farmstead has two indoor pools open daily from 08:00 to 22:00, an outdoor pool, a jacuzzi and a wood-fired hot tub. A morning swim, lunch on the terrace, an evening in the hot tub under the stars — that’s the whole schedule.",
            "Book the hot tub in advance so the water is ready at the time you want. If you have never tried one, read our article “A wood-fired hot tub in the Carpathians: what it is and how to enjoy it” for simple first-time tips.",
          ],
        },
        {
          h: "A festive breakfast and dinner",
          p: [
            "The cottages have a fully equipped kitchen and a barbecue, so you can plan a festive menu yourselves. A lovely idea for 8 March is a breakfast cooked by someone other than the person being celebrated: pancakes, berries, coffee and flowers on the table. Bring a tablecloth or candles, and an ordinary morning becomes a celebration.",
            "In the evening, a big shared dinner. Buy groceries on the way, in Vyzhnytsia or Chernivtsi, and agree on who cooks what before you leave home. That way the festive dinner is a pleasure, not a job.",
            "You can bring flowers with you or buy them on the way — a fresh bouquet on a wooden table in the mountains looks quite different from one in a city flat. And for evenings by the hot tub or on the terrace, pack warm blankets: in early March, mountain evenings are still frosty.",
          ],
        },
        {
          h: "How to make it a surprise",
          p: [
            "If you want the trip to be a surprise, agree on the dates with the people you are taking — at least drop a hint so the weekend stays free. A nice keepsake: print an “invitation” with the dates and a photo of the house and hand it over on 8 March or earlier.",
            "Another option is a gift certificate, so the recipient can choose convenient dates herself. Please check the certificate terms when we call.",
          ],
        },
        {
          h: "If you are bringing children or parents",
          p: [
            "8 March is a good reason for a trip with several generations. Children can prepare cards or small gifts in advance and hand them over at the festive breakfast, while dad takes over the kitchen for the whole weekend. And the warm pools with soft evening lighting are as popular with children as with adults.",
            "If older parents are coming, plan a calm rhythm: fewer drives, more time in the warmth, a short forest walk instead of a long route. A large house where everyone has a bedroom lets each person rest at their own pace without disturbing the others.",
            "We collected ideas for children in winter in “The Carpathians with children in winter: what to do in Myhove”.",
          ],
        },
        {
          h: "Practical details",
          p: [
            "Check-in at the cottages is from 14:00, check-out until 11:00. Bed linen, towels and parking are included in the price, so you only need personal items, swimwear and warm clothes. The cottages have backup power, so light and heat do not depend on outage schedules.",
            "The approximate price is from 14,000 UAH per night for the house. Prices for the March holiday weekend may differ, so please check them when booking. We explained how to reach Myhove in “How to get to Myhove from Chernivtsi, Kyiv, Lviv and Ivano-Frankivsk”.",
          ],
        },
        {
          h: "Book a getaway as a gift",
          p: [
            "Send us a request with your dates, the number of guests and whether you would like the hot tub or jacuzzi at a particular time. We will call to confirm the booking and suggest the right cottage for your group. The best gift for 8 March is one that makes you want to come back.",
          ],
        },
      ],
    },
  },
  {
    slug: "easter-carpathians",
    date: "2026-11-09",
    cover: "/assets/home-intro-kitchen.jpg",
    uk: {
      title: "Великдень у Карпатах 2027: буковинські традиції",
      excerpt:
        "Великдень у Карпатах 2027: коли святкуємо, що кладуть у великодній кошик на Буковині, як писати буковинську писанку й де зустріти свято родиною.",
      body: [
        {
          p: [
            "Великдень у Карпатах — це свято, яке тут досі живе за давніми правилами: писанки, що їх розписують за два тижні до неділі, кошики з паскою й домашньою ковбасою, ранкове освячення і великий родинний стіл. Розповідаємо, коли святкуватимемо Великдень у 2027 році, які буковинські традиції варто знати і як зустріти свято всією родиною в котеджі в Мигове.",
          ],
        },
        {
          h: "Коли Великдень у 2027 році",
          p: [
            "У 2027 році Православна церква України й Українська греко-католицька церква святкуватимуть Великдень 2 травня. Хоча неперехідні свята з 2023 року перейшли на новоюліанський календар, дату Великодня обчислюють за традиційною пасхалією, тому цього разу свято пізнє. Західні християни зустрінуть Великдень 28 березня, а Трійця в 2027 році припадає на 20 червня.",
            "Пізній Великдень — це вже справжня весна в горах: зелень на схилах, теплі дні й довгі вечори. А оскільки 1 травня 2027 року — субота, свято збігається з довгими травневими вихідними, тож бронювати житло варто заздалегідь.",
          ],
        },
        {
          h: "Буковинська писанка: кольори й візерунки",
          p: [
            "Писанки на Буковині традиційно розписують протягом двох тижнів перед Великоднем у техніці воскового розпису. Для буковинської писанки характерні темні тла — бордове, коричневе, чорне чи червоне, — а візерунки виконували переважно червоним, жовтим, помаранчевим і зеленим. Синій траплявся рідше, рожевий і фіолетовий — лише як акценти.",
            "У гірській частині Буковини орнаменти складніші й густіші. Найчастіше це геометричні й рослинні мотиви, а іноді — церкви, тварини чи предмети побуту. Барвники колись робили вдома: жовтий — з кори дикої яблуні, коричневий — з цибулиння, чорний — з дуба, фіолетовий — з кори вільхи чи бузини.",
          ],
        },
        {
          h: "Як розписати писанку в котеджі",
          p: [
            "Писанкарство — гарне заняття для всієї родини у великодні вихідні. Знадобляться свічка, бджолиний віск, писачок, барвники та яйця. Яйце спершу протирають оцтом, щоб знежирити, позначають верх і низ, роблять ескіз олівцем і наносять перший шар воску: те, що під воском, залишиться білим.",
            "Далі яйце занурюють у найсвітліший барвник, зазвичай жовтий, сушать, наносять новий шар воску й переходять до темніших кольорів. Наприкінці віск обережно розтоплюють біля полум’я свічки — збоку, а не над ним, щоб не закоптити, — і витирають. Краплина олії додасть писанці блиску. У котеджах хутора великий обідній стіл, тож місця вистачить на всю «майстерню».",
          ],
        },
        {
          h: "Що кладуть у великодній кошик на Буковині",
          p: [
            "Головне в кошику — паска. На Буковині печуть і класичну дріжджову паску з родзинками, і сирну без дріжджів, а поруч кладуть бабку — солодку здобу. До кошика також додають ковбасу, домашній будз, масло, яйця й писанки, хрін із буряком і свічку.",
            "Якщо не хочеться везти все з дому, частину можна купити на місці. Наприклад, навесні 2025 року на Центральному ринку Чернівців велика паска коштувала орієнтовно 150 грн, бабка — від 120 грн, а розписана вручну писанка — близько 70 грн. Ціни на 2027 рік можуть відрізнятися, тож вважайте їх орієнтиром.",
          ],
        },
        {
          h: "Освячення кошиків і великодній ранок",
          p: [
            "Кошики освячують у храмах у ніч на Великдень або зранку в неділю. Розклад богослужінь у конкретному храмі краще уточнити заздалегідь: під час воєнного стану через комендантську годину нічні служби часто переносять на ранок.",
            "Після освячення родина сідає снідати: першою ділять освячену паску й яйце, а вже потім починається велике святкове застілля. У котеджі для цього є все: повністю обладнана кухня, обідній стіл на всю родину й тераса з видом на гори, де приємно пити каву весняного ранку.",
          ],
        },
        {
          h: "Чим зайнятися у великодні вихідні",
          p: [
            "Травень у Карпатах — час прогулянок. Ліс починається одразу біля хутора, а кілька коротких маршрутів на годину-дві ми зібрали в статті «Маршрути біля Мигового: короткі походи, нацпарк і водоспади». Варто з’їздити й до Вижниці — старовинного містечка поруч, звідки зручно продовжити знайомство з Буковиною.",
            "Після прогулянки — SPA. На хуторі два криті басейни, що працюють щодня з 08:00 до 22:00, джакузі й чан на дровах, а також відкритий басейн; чи працюватиме він на початку травня, залежить від погоди, тож уточнюйте. Великодній вечір у гарячому чані після святкового обіду — традиція, яку ваша родина може започаткувати сама.",
          ],
        },
        {
          h: "Що взяти з собою на свято",
          p: [
            "Для освячення знадобиться кошик, вишитий рушник чи серветка, щоб його накрити, і свічка. Якщо плануєте розписувати писанки, візьміть віск, писачки й барвники з дому — у селі їх може не бути. На ранкову службу варто вдягнутися тепліше: у травні в горах ранки ще прохолодні.",
            "Для прогулянок — зручне взуття з протектором і легка куртка від дощу, для SPA — купальники. А святковий одяг і вишиванки зроблять родинні фото на тлі гір особливими.",
          ],
        },
        {
          h: "Великдень для великої родини",
          p: [
            "Великдень — свято, на яке з’їжджаються всі: батьки, діти, онуки, хрещені. Котеджі на хуторі орендуються повністю й вміщують від 8 до 14 гостей, а якщо родина більша, можна забронювати кілька будинків поруч — разом вони розраховані на 66 гостей. Детальніше про те, як обрати будинок для великої компанії, читайте в статті «Котедж у Карпатах для великої компанії на 10–12 осіб».",
            "Постільна білизна, рушники й паркінг уже входять у вартість, а завдяки автономному живленню світло й тепло не залежать від графіків відключень. Орієнтовна вартість — від 9 000 грн за добу за будинок; ціни й умови на святкові дати уточнюйте під час бронювання.",
          ],
        },
        {
          h: "Забронюйте Великдень у горах",
          p: [
            "Великодні й травневі вихідні в Карпатах розбирають рано, тож краще визначитися з датами вже зараз. Залиште заявку: вкажіть, скільки вас буде, чи є діти і які дні плануєте. Ми зателефонуємо, підтвердимо бронювання й допоможемо обрати котедж для вашої родини.",
          ],
        },
      ],
    },
    en: {
      title: "Easter in the Carpathians 2027: Bukovynian traditions",
      excerpt:
        "Easter in the Carpathians 2027: the date, what goes into a Bukovynian Easter basket, how to paint a pysanka and where to celebrate as a family.",
      body: [
        {
          p: [
            "Easter in the Carpathians is a holiday that still follows old customs: pysanky, the decorated eggs painted in the two weeks before the feast, baskets with paska bread and homemade sausage, a morning blessing and a big family table. Here is when Easter falls in 2027, which Bukovynian traditions are worth knowing and how to celebrate with the whole family in a cottage in Myhove.",
          ],
        },
        {
          h: "When is Easter in 2027",
          p: [
            "In 2027, the Orthodox Church of Ukraine and the Ukrainian Greek Catholic Church will celebrate Easter on 2 May. Although fixed feasts moved to the Revised Julian calendar in 2023, the date of Easter is still calculated by the traditional paschalion, so this time the holiday is late. Western Christians celebrate Easter on 28 March, and Trinity Sunday in 2027 falls on 20 June.",
            "A late Easter means true spring in the mountains: green slopes, warm days and long evenings. And since 1 May 2027 is a Saturday, the feast coincides with the long May weekend, so it is wise to book accommodation early.",
          ],
        },
        {
          h: "The Bukovynian pysanka: colours and patterns",
          p: [
            "In Bukovyna, pysanky are traditionally painted during the two weeks before Easter using the wax-resist technique. Bukovynian eggs are known for dark backgrounds — burgundy, brown, black or red — with patterns mostly in red, yellow, orange and green. Blue appeared less often, while pink and violet were used only as accents.",
            "In mountain Bukovyna the ornaments are more complex and dense. Most are geometric and plant motifs, and sometimes churches, animals or household objects. Dyes were once made at home: yellow from wild apple bark, brown from onion skins, black from oak and violet from alder bark or elderberry.",
          ],
        },
        {
          h: "How to paint a pysanka in the cottage",
          p: [
            "Painting pysanky is a lovely activity for the whole family over the Easter weekend. You will need a candle, beeswax, a stylus called a kistka, dyes and eggs. First wipe the egg with vinegar to remove grease, mark the top and bottom, sketch the design in pencil and apply the first layer of wax: everything under the wax stays white.",
            "Then dip the egg in the lightest dye, usually yellow, let it dry, add another layer of wax and move on to darker colours. Finally, melt the wax carefully beside the candle flame — to the side, not above it, to avoid soot — and wipe it off. A drop of oil adds shine. The farmstead’s cottages have a large dining table, so there is room for the whole “workshop”.",
          ],
        },
        {
          h: "What goes into an Easter basket in Bukovyna",
          p: [
            "The centrepiece of the basket is paska. In Bukovyna people bake both the classic yeast paska with raisins and a cheese version without yeast, and next to it they place babka, a sweet enriched bread. The basket also holds sausage, homemade budz cheese, butter, eggs and pysanky, horseradish with beetroot and a candle.",
            "If you don’t want to bring everything from home, you can buy some of it locally. For example, in spring 2025 at the Central Market in Chernivtsi a large paska cost about 150 UAH, a babka from 120 UAH and a hand-painted pysanka around 70 UAH. Prices in 2027 may differ, so treat these as a rough guide.",
          ],
        },
        {
          h: "Blessing the baskets and Easter morning",
          p: [
            "Baskets are blessed in churches during the night before Easter or on Sunday morning. It is best to check the service schedule of a particular church in advance: under martial law, night services are often moved to the morning because of the curfew.",
            "After the blessing, the family sits down to breakfast: first they share the blessed paska and an egg, and only then does the big festive meal begin. The cottage has everything for it: a fully equipped kitchen, a dining table for the whole family and a terrace with a mountain view, perfect for coffee on a spring morning.",
          ],
        },
        {
          h: "What to do over the Easter weekend",
          p: [
            "May in the Carpathians is the time for walks. The forest starts right by the farmstead, and we collected several short trails of an hour or two in “Trails near Myhove: short hikes, a national park and waterfalls”. It is also worth driving to Vyzhnytsia, an old town nearby and a good starting point for exploring Bukovyna.",
            "After a walk, there is the spa. The farmstead has two indoor pools open daily from 08:00 to 22:00, a jacuzzi, a wood-fired hot tub and an outdoor pool; whether the outdoor pool is open in early May depends on the weather, so please check. An Easter evening in the hot tub after the festive lunch is a tradition your family can start yourselves.",
          ],
        },
        {
          h: "What to bring for the holiday",
          p: [
            "For the blessing you will need a basket, an embroidered towel or napkin to cover it and a candle. If you plan to paint pysanky, bring wax, styluses and dyes from home, as they may not be available in the village. Dress warmly for the morning service: in May, mountain mornings are still cool.",
            "For walks, bring comfortable shoes with a good tread and a light rain jacket; for the spa, swimwear. Festive clothes and vyshyvanka shirts will make your family photos against the mountains special.",
          ],
        },
        {
          h: "Easter for a big family",
          p: [
            "Easter is a holiday that brings everyone together: parents, children, grandchildren and godparents. The farmstead’s cottages are rented as a whole and sleep 8 to 14 guests, and if your family is bigger you can book several houses next to each other — together they sleep 66 guests. For tips on choosing a house for a large group, read “A Carpathian cottage for a large group of 10–12 people”.",
            "Bed linen, towels and parking are included in the price, and thanks to backup power, light and heat do not depend on outage schedules. The approximate price is from 14,000 UAH per night for the house; please check prices and terms for holiday dates when booking.",
          ],
        },
        {
          h: "Book Easter in the mountains",
          p: [
            "Easter and May weekends in the Carpathians are booked early, so it is best to settle on your dates now. Send us a request with the number of guests, whether there are children and which days you have in mind. We will call to confirm the booking and help you choose the right cottage for your family.",
          ],
        },
      ],
    },
  },
  {
    slug: "cottage-for-large-group",
    date: "2026-11-04",
    cover: "/assets/cottage-4-dining.jpg",
    uk: {
      title: "Котедж у Карпатах для великої компанії на 10–12 осіб",
      excerpt:
        "Як обрати будинок у горах для великої родини чи друзів: кількість спалень, стіл на всіх, кухня, басейн і чан поруч. Підказки на прикладі котеджів у Мигове.",
      body: [
        {
          p: [
            "Знайти котедж у Карпатах для великої компанії складніше, ніж здається. Будинків на 4–6 гостей багато, а от таких, де 10–12 людей не тіснитимуться, сядуть за один стіл і матимуть де відпочити окремо, значно менше. Розповідаємо, на що дивитися, щоб відпочинок великою родиною чи компанією друзів удався, і як ми облаштували котеджі «Хутора Солонець» у Мигове саме під такі поїздки.",
          ],
        },
        {
          h: "Почніть зі спалень, а не з квадратних метрів",
          p: [
            "Площа будинку мало що каже про комфорт. Важливіше, скільки в ньому спалень і як розподілені ліжка. Якщо їдуть кілька пар, кожній захочеться окремої кімнати. Якщо з вами діти, зручно, коли вони сплять поруч із батьками. Перед бронюванням складіть простий список: хто з ким спить, скільки дорослих і дітей, кому потрібна тиша зранку.",
            "Окремий плюс — санвузли. Коли на 12 людей одна ванна, ранок перетворюється на чергу. У котеджах 05 і 06 на хуторі п’ять спалень, і кожна має власний санвузол — для великої компанії це, мабуть, найпомітніша різниця.",
          ],
        },
        {
          h: "Стіл, за яким помістяться всі",
          p: [
            "Головне у відпочинку великою компанією — спільні вечері. Тому перевірте, чи є в будинку обідній стіл на всіх, а не кілька маленьких. У котеджах 05 і 06 велика вітальня зі столом на 12 гостей, тож за нього сяде велика родина або дві сім’ї разом.",
          ],
        },
        {
          h: "Кухня, мангал і тераса",
          p: [
            "Для 10–12 людей ресторан щовечора — це дорого й незручно. Набагато простіше готувати разом: повністю обладнана кухня, сервірований стіл, мангал на терасі. У котеджах хутора все це вже є.",
            "Порада з досвіду: домовтеся заздалегідь, хто що везе і хто відповідає за яку вечерю. Так ніхто не простоїть усі вихідні біля плити.",
          ],
        },
        {
          h: "Що робити всім разом",
          p: [
            "Велика компанія — це різні люди з різними планами. Комусь хочеться на лижі, комусь у ліс, а комусь просто полежати в теплій воді. Тому зручно, коли розваги поруч. На хуторі є два криті басейни, які працюють щодня з 08:00 до 22:00, відкритий басейн, джакузі та чан на дровах. Узимку в селі працює гірськолижний курорт Мигове з трасами для новачків, тюбінгом і ковзанкою, а в теплу пору — короткі лісові маршрути на годину-дві.",
            "Вечір у чані на дровах на 6–8 людей стає найтеплішим спогадом поїздки — про це ми розповіли окремо в статті «Чан на дровах у Карпатах».",
          ],
        },
        {
          h: "Якщо компанія більша за один будинок",
          p: [
            "Буває, що їде 20 чи 30 людей — дві родини з друзями, ювілей або корпоратив. Тоді можна забронювати кілька котеджів на одній території: кожна сім’я має свій простір, а вечеряти й відпочивати в SPA можна разом. Разом котеджі хутора вміщують до 66 гостей.",
            "Якщо до вас приїдуть друзі лише на вечір, без ночівлі, вони можуть приєднатися за окрему плату, у яку входять басейни й рушники.",
          ],
        },
        {
          h: "Практичні дрібниці",
          p: [
            "Великою компанією зазвичай їдуть кількома авто, тож звертайте увагу на паркінг. На хуторі він безкоштовний і розташований біля будинків. Постільна білизна та рушники вже входять у вартість, тому не треба везти їх на 12 людей.",
            "Ще одне важливе питання взимку — електрика. Котеджі мають автономне живлення, тож світло й тепло не залежать від графіків відключень.",
          ],
        },
        {
          h: "Як забронювати котедж для компанії",
          p: [
            "Напишіть, скільки вас, скільки дітей і на які дати плануєте поїздку. Ми підкажемо, який котедж підійде найкраще, а якщо компанія велика — запропонуємо кілька будинків поруч. Бронюючи від двох діб, ви матимете достатньо часу, щоб справді відпочити разом.",
          ],
        },
      ],
    },
    en: {
      title: "A Carpathian cottage for a large group of 10–12 people",
      excerpt:
        "How to choose a mountain house for a big family or friends: bedrooms, a table for everyone, a kitchen, pools and a hot tub nearby. Tips based on cottages in Myhove.",
      body: [
        {
          p: [
            "Finding a cottage in the Carpathians for a large group is harder than it seems. There are plenty of houses for 4 to 6 guests, but far fewer where 10 to 12 people won’t feel cramped, can sit at one table and still find space to rest apart. Here is what to look for so a trip with a big family or group of friends goes well, and how we set up the cottages at Hutir Solonets in Myhove for exactly this kind of stay.",
          ],
        },
        {
          h: "Start with bedrooms, not square metres",
          p: [
            "Floor area says little about comfort. What matters more is how many bedrooms a house has and how the beds are arranged. If several couples are travelling, each will want its own room. With children, it helps when they sleep near their parents. Before booking, make a simple list: who sleeps where, how many adults and children, who needs a quiet morning.",
            "Bathrooms are another big plus. When 12 people share one bathroom, the morning turns into a queue. Cottages 05 and 06 at the farmstead have five bedrooms, each with its own bathroom — probably the most noticeable difference for a large group.",
          ],
        },
        {
          h: "A table that fits everyone",
          p: [
            "The heart of a group holiday is the shared dinner. So check that the house has one dining table for everyone, not several small ones. Cottages 05 and 06 have a large living room with a table for 12 guests, enough for a big family or two families together.",
          ],
        },
        {
          h: "Kitchen, barbecue and terrace",
          p: [
            "For 10 to 12 people, eating out every evening is expensive and awkward. Cooking together is much easier: a fully equipped kitchen, a set table and a barbecue on the terrace. The farmstead’s cottages have all of this.",
            "A tip from experience: agree in advance who brings what and who is in charge of which dinner. That way nobody spends the whole weekend at the stove.",
          ],
        },
        {
          h: "Things to do together",
          p: [
            "A large group means different people with different plans. Some want to ski, some want the forest, others just want to lie in warm water. So it helps when everything is close by. The farmstead has two indoor pools open daily from 08:00 to 22:00, an outdoor pool, a jacuzzi and a wood-fired hot tub. In winter the village has the Myhove ski resort with beginner runs, tubing and an ice rink, and in the warmer months there are short forest trails of an hour or two.",
            "An evening in the wood-fired hot tub often becomes the warmest memory of the trip — we wrote about it in our article “A wood-fired hot tub in the Carpathians”.",
          ],
        },
        {
          h: "If your group is bigger than one house",
          p: [
            "Sometimes 20 or 30 people travel together — two families with friends, an anniversary or a corporate trip. Then you can book several cottages on the same site: each family has its own space, while dinners and spa time can be shared. Together the farmstead’s cottages sleep up to 66 guests.",
            "Friends who come only for the evening without staying overnight can join for an extra fee, which includes the pools and towels.",
          ],
        },
        {
          h: "Practical details",
          p: [
            "Large groups usually arrive in several cars, so check the parking. At the farmstead it is free and right next to the houses. Bed linen and towels are included in the price, so you don’t need to bring them for 12 people.",
            "Another important question in winter is electricity. The cottages have backup power, so light and heat do not depend on outage schedules.",
          ],
        },
        {
          h: "How to book a cottage for your group",
          p: [
            "Tell us how many of you there are, how many children and which dates you have in mind. We will suggest the best cottage, and for a large group we can offer several houses next to each other. Booking for two nights or more gives you enough time to truly rest together.",
          ],
        },
      ],
    },
  },
  {
    slug: "weekend-in-carpathians",
    date: "2026-11-04",
    cover: "/assets/cottage-5-living.jpg",
    uk: {
      title: "Вихідні в Карпатах: план на 2–3 дні в Мигове",
      excerpt:
        "Готовий план вихідних у Буковинських Карпатах: що робити в п’ятницю ввечері, суботу й неділю взимку та влітку, щоб відпочити, а не втомитися з дороги.",
      body: [
        {
          p: [
            "Коротка поїздка в Карпати на вихідні — найпростіший спосіб перезавантажитися без відпустки. Але за два-три дні легко або нічого не встигнути, або навпаки, так набігатися, що в понеділок захочеться ще одних вихідних. Ми склали простий план для Мигового в Буковинських Карпатах — з варіантами для зими та теплої пори року.",
          ],
        },
        {
          h: "Чому Мигове для вихідних",
          p: [
            "Мигове розташоване приблизно за 63 км від Чернівців, тож дорога не з’їдає половину вихідних. Тут спокійніше, ніж на великих курортах, а все потрібне — поруч: гірськолижні траси, ліс, короткі маршрути, водоспади в межах пів години їзди. Як дістатися з різних міст, ми детально розповіли в статті «Як дістатися до Мигового».",
          ],
        },
        {
          h: "П’ятниця: приїзд і перший вечір",
          p: [
            "Найкраще виїжджати так, щоб бути на місці до темряви, особливо взимку. Заїзд у котеджі хутора — з 14:00, тож можна приїхати, спокійно розкласти речі й нікуди не поспішати.",
            "Перший вечір — для того, щоб видихнути. Вечеря на кухні котеджу або з мангалу, а потім басейн: криті басейни працюють до 22:00. Якщо хочеться особливої атмосфери, домовтеся про чан на дровах — після дороги це найкращий спосіб розслабитися.",
          ],
        },
        {
          h: "Субота взимку: лижі, ковзанка і SPA",
          p: [
            "Зранку — на гірськолижний курорт Мигове в цьому ж селі. Траси тут пологі й підходять для новачків і дітей, а для тих, хто вперше на лижах, працює лижна школа. Хто не катається, може спробувати тюбінг або ковзанку.",
            "Після обіду — відпочинок у котеджі чи прогулянка засніженим лісом, а ввечері, за бажання, вечірнє катання під освітленням. Завершити день найкраще в джакузі або в чані, коли над водою піднімається пара.",
          ],
        },
        {
          h: "Субота влітку і восени: ліс, маршрути, водоспади",
          p: [
            "У теплу пору року почніть день із короткого маршруту: стежка «Слідами графа Василька» — близько години легкої прогулянки, «Стіжок» — півтори години з помітнішим підйомом. Для поїздки на авто — водоспад Сіручок приблизно за 16 км або Буковинські водоспади в Розтоках.",
            "Повернувшись, охолоньте у відкритому басейні влітку чи зігрійтеся в критому восени. Детальніше про маршрути ми писали в статті «Маршрути біля Мигового».",
          ],
        },
        {
          h: "Неділя: повільний ранок і дорога додому",
          p: [
            "Неділю не варто перевантажувати. Довгий сніданок на терасі з видом на гори, ранкове плавання в басейні, коротка прогулянка лісом — і виїзд до 11:00. Так ви повертаєтеся додому відпочилими, а не втомленими.",
            "Якщо будинок вільний, ми можемо домовитися про пізній виїзд — запитайте про це заздалегідь.",
          ],
        },
        {
          h: "Якщо є третій день",
          p: [
            "Три дні — ідеальний формат для Карпат. Додатковий день можна присвятити поїздці до Вижницького національного парку та центру зубрів у Берегометі, водоспадам або просто відпочинку в SPA без жодних планів. А бронюючи будинок від двох діб, ви не поспішаєте і справді встигаєте сповільнитися.",
          ],
        },
        {
          h: "Що взяти з собою на вихідні",
          p: [
            "Зручне взуття для лісу, теплий одяг шарами, купальник для басейну й чану, продукти для вечері та настільні ігри. Постільна білизна та рушники вже є в котеджі. Залиште заявку з датами — ми підкажемо, які будинки вільні на найближчі вихідні.",
          ],
        },
      ],
    },
    en: {
      title: "A weekend in the Carpathians: a 2–3 day plan for Myhove",
      excerpt:
        "A ready-made weekend plan for the Bukovynian Carpathians: what to do on Friday evening, Saturday and Sunday in winter and summer so you rest instead of rushing.",
      body: [
        {
          p: [
            "A short weekend trip to the Carpathians is the easiest way to recharge without taking leave. But in two or three days it is easy either to do nothing at all or to rush so much that by Monday you need another weekend. We have put together a simple plan for Myhove in the Bukovynian Carpathians, with options for winter and the warmer months.",
          ],
        },
        {
          h: "Why Myhove for a weekend",
          p: [
            "Myhove is about 63 km from Chernivtsi, so the journey does not eat half the weekend. It is calmer than the big resorts, and everything you need is close by: ski runs, forest, short trails and waterfalls within half an hour’s drive. We described how to get here from different cities in our article “How to get to Myhove”.",
          ],
        },
        {
          h: "Friday: arrival and the first evening",
          p: [
            "Try to arrive before dark, especially in winter. Check-in at the farmstead’s cottages is from 14:00, so you can arrive, unpack and take your time.",
            "The first evening is for breathing out. Dinner in the cottage kitchen or from the barbecue, then the pool: the indoor pools are open until 22:00. For a special atmosphere, ask about the wood-fired hot tub — after a journey it is the best way to relax.",
          ],
        },
        {
          h: "Saturday in winter: skiing, skating and spa",
          p: [
            "In the morning head to the Myhove ski resort in the same village. The runs are gentle and suit beginners and children, and there is a ski school for first-timers. Those who don’t ski can try tubing or the ice rink.",
            "After lunch, rest in the cottage or walk in the snowy forest, and in the evening try floodlit skiing if you like. The day is best finished in the jacuzzi or the hot tub, with steam rising over the water.",
          ],
        },
        {
          h: "Saturday in summer and autumn: forest, trails, waterfalls",
          p: [
            "In the warmer months start the day with a short trail: In the Footsteps of Count Wassilko is about an hour of easy walking, Stizhok is an hour and a half with a more noticeable climb. For a drive, the Siruchok waterfall is about 16 km away, or head to the Bukovynian waterfalls in Roztoky.",
            "When you get back, cool off in the outdoor pool in summer or warm up in the indoor pool in autumn. We covered the trails in more detail in “Trails near Myhove”.",
          ],
        },
        {
          h: "Sunday: a slow morning and the road home",
          p: [
            "Don’t overload Sunday. A long breakfast on the terrace with mountain views, a morning swim, a short forest walk — and check-out by 11:00. That way you go home rested, not tired.",
            "If the house is free, we can arrange a late check-out — just ask in advance.",
          ],
        },
        {
          h: "If you have a third day",
          p: [
            "Three days is the ideal format for the Carpathians. Spend the extra day visiting the Vyzhnytskyi National Park and the bison centre in Berehomet, the waterfalls, or simply relaxing in the spa with no plans at all. Booking for two nights or more means you don’t rush and really have time to slow down.",
          ],
        },
        {
          h: "What to pack for the weekend",
          p: [
            "Comfortable shoes for the forest, warm clothes in layers, swimwear for the pool and hot tub, food for dinners and board games. Bed linen and towels are already in the cottage. Send us a request with your dates and we will tell you which houses are free for the coming weekends.",
          ],
        },
      ],
    },
  },
  {
    slug: "carpathians-winter-packing-list",
    date: "2026-11-04",
    cover: "/assets/cottage-3-ext.jpg",
    uk: {
      title: "Що взяти в Карпати взимку: чекліст для сім’ї",
      excerpt:
        "Одяг, взуття, речі для схилу, басейну й дороги — повний список того, що варто взяти в Карпати взимку з дітьми, і чого везти не потрібно.",
      body: [
        {
          p: [
            "Зимова поїздка в Карпати починається зі збору валіз, і саме тут найчастіше щось забувають: запасні рукавиці, купальник для басейну чи ланцюги для авто. Ми склали чекліст для сім’ї, яка їде в гори взимку, — з урахуванням лиж, басейну, прогулянок і дороги.",
          ],
        },
        {
          h: "Одяг: шарами, а не одним теплим пуховиком",
          p: [
            "У горах погода змінюється швидко, а на схилі чи в лісі ви то зігріваєтеся, то охолоджуєтеся. Тому найкраще працює принцип шарів: термобілизна, що відводить вологу, флісова кофта чи светр і зверху непромокальна куртка та штани.",
            "Для кожного члена сім’ї візьміть: термобілизну, 2–3 теплі светри чи фліски, непромокальні куртку й штани, шапку, шарф або бафф, теплі рукавиці й запасну пару, вовняні шкарпетки з запасом. Дітям рукавиць і шкарпеток беріть удвічі більше — вони мокнуть першими.",
          ],
        },
        {
          h: "Взуття",
          p: [
            "Зимові черевики з протектором, що не ковзає, і бажано непромокальні. Для котеджу — зручні капці, щоб ноги відпочивали після дня на снігу. Якщо плануєте прогулянки лісом, не завадять льодоступи на взуття.",
          ],
        },
        {
          h: "Для схилу",
          p: [
            "Якщо їдете на гірськолижний курорт Мигове, лижі чи сноуборд можна взяти напрокат на місці, тож власне спорядження везти не обов’язково. А от особисті речі краще мати свої: гірськолижна маска, шолом для дітей, лижні рукавиці, крем від сонця й вітру та гігієнічна помада. Зимове сонце в горах обвітрює й обпікає швидше, ніж здається.",
          ],
        },
        {
          h: "Для басейну й чану",
          p: [
            "Про це забувають найчастіше, а дарма: на «Хуторі Солонець» гостей чекають два криті басейни, відкритий басейн, джакузі та чан на дровах. Візьміть купальники, шапочки, шльопанці та, для дітей, нарукавники чи жилет для плавання. Рушники вже є в котеджі.",
          ],
        },
        {
          h: "Для авто в дорогу",
          p: [
            "Зимова гума обов’язкова, а ланцюги, щітка для скла, лопатка й рідина для омивача — бажані. Візьміть термос із гарячим чаєм, перекус, павербанк і зарядки для телефонів. Плануйте приїзд засвітла: гірські дороги ввечері вимагають більше уваги.",
          ],
        },
        {
          h: "Для вечорів у котеджі",
          p: [
            "Настільні ігри, книжки, улюблені іграшки дітей, продукти для спільної вечері та, якщо плануєте, щось для мангалу. У котеджі є обладнана кухня, тож можна готувати звичну їжу. А завдяки автономному живленню не потрібно везти ліхтарики й павербанки на випадок відключень світла.",
          ],
        },
        {
          h: "Аптечка",
          p: [
            "Жарознижувальне, засоби від застуди, пластирі, еластичний бинт, засіб від опіків і обморожень, ліки, які ви приймаєте постійно. Для дітей — те, що зазвичай дає ваш педіатр. Краще взяти й не знадобиться, ніж шукати аптеку ввечері.",
          ],
        },
        {
          h: "Чого везти не потрібно",
          p: [
            "Постільну білизну та рушники — вони входять у вартість котеджу. Лижі — їх можна орендувати на курорті. Велику кількість посуду — кухня повністю обладнана. Залиште місце в багажнику для гарного настрою, а нам — заявку з датами, і ми підберемо котедж для вашої родини.",
          ],
        },
      ],
    },
    en: {
      title: "What to pack for the Carpathians in winter: a family checklist",
      excerpt:
        "Clothes, footwear, things for the slope, the pool and the road — a complete list of what to bring to the Carpathians in winter with children, and what to leave at home.",
      body: [
        {
          p: [
            "A winter trip to the Carpathians starts with packing, and that is where things usually get forgotten: spare gloves, swimwear for the pool or snow chains for the car. Here is a checklist for a family heading to the mountains in winter, covering skiing, the pool, walks and the road.",
          ],
        },
        {
          h: "Clothes: layers, not one warm down jacket",
          p: [
            "Mountain weather changes quickly, and on the slope or in the forest you keep warming up and cooling down. Layering works best: moisture-wicking thermal underwear, a fleece or sweater, and a waterproof jacket and trousers on top.",
            "For each family member bring: thermal underwear, two or three warm sweaters or fleeces, a waterproof jacket and trousers, a hat, a scarf or neck gaiter, warm gloves plus a spare pair, and plenty of wool socks. Pack twice as many gloves and socks for children — theirs get wet first.",
          ],
        },
        {
          h: "Footwear",
          p: [
            "Winter boots with a non-slip tread, ideally waterproof. Comfortable slippers for the cottage so your feet can rest after a day in the snow. If you plan forest walks, ice grips for your shoes are a good idea.",
          ],
        },
        {
          h: "For the slope",
          p: [
            "If you are heading to the Myhove ski resort, skis and snowboards can be rented on site, so you don’t need to bring your own equipment. Personal items are better brought from home: ski goggles, helmets for children, ski gloves, sun and wind cream and lip balm. Winter sun in the mountains burns and chaps skin faster than you think.",
          ],
        },
        {
          h: "For the pool and hot tub",
          p: [
            "This is the most commonly forgotten item, and it shouldn’t be: Hutir Solonets has two indoor pools, an outdoor pool, a jacuzzi and a wood-fired hot tub. Bring swimwear, swim caps, flip-flops and armbands or a swim vest for children. Towels are already in the cottage.",
          ],
        },
        {
          h: "For the car",
          p: [
            "Winter tyres are a must, and chains, a snow brush, a small shovel and washer fluid are recommended. Bring a thermos of hot tea, snacks, a power bank and phone chargers. Plan to arrive in daylight: mountain roads need more attention after dark.",
          ],
        },
        {
          h: "For evenings in the cottage",
          p: [
            "Board games, books, children’s favourite toys, food for shared dinners and, if you plan to grill, something for the barbecue. The cottage has a fully equipped kitchen, so you can cook familiar food. Thanks to backup power, there is no need to bring torches and power banks in case of outages.",
          ],
        },
        {
          h: "First-aid kit",
          p: [
            "Fever reducers, cold remedies, plasters, an elastic bandage, something for burns and frostbite, and any medicines you take regularly. For children, whatever your paediatrician usually recommends. Better to bring it and not need it than to hunt for a pharmacy in the evening.",
          ],
        },
        {
          h: "What you don’t need to bring",
          p: [
            "Bed linen and towels — they are included in the cottage price. Skis — you can rent them at the resort. Lots of crockery — the kitchen is fully equipped. Leave room in the boot for a good mood, and send us a request with your dates so we can find a cottage for your family.",
          ],
        },
      ],
    },
  },
  {
    slug: "new-year-carpathians",
    date: "2026-10-28",
    cover: "/assets/hero.jpg",
    uk: {
      title: "Новий рік у Карпатах 2027: як обрати котедж для компанії",
      excerpt:
        "Свій будинок для 8–14 гостей, басейни, чан на дровах і лижі поруч. Розповідаємо, як зустріти Новий рік у Буковинських Карпатах і коли бронювати.",
      body: [
        {
          p: [
            "Новий рік у Карпатах — це сніг за вікном, ялинка у вітальні, гаряча вода в чані під зорями і жодного поспіху. Але щоб усе вдалося, котедж на свята варто шукати заздалегідь: найкращі будинки на 31 грудня бронюють ще восени. Розповідаємо, на що звернути увагу і чому Мигове в Буковинських Карпатах — добрий вибір для новорічної компанії.",
          ],
        },
        {
          h: "Чому котедж, а не готель",
          p: [
            "Новий рік — свято для своїх. В окремому котеджі ніхто не заважає сусідам і ніхто не заважає вам: можна накрити великий стіл, засидітися до ранку, увімкнути свою музику і не підлаштовуватися під розклад ресторану. Кухня, обідній стіл на всю компанію, мангал і тераса з видом на гори — усе вже є в будинку.",
            "У «Хуторі Солонець» котедж орендується повністю, а постільна білизна, рушники й паркінг уже входять у вартість. Будинки розраховані на 8–14 гостей, тож можна їхати великою родиною, кількома сім’ями або компанією друзів.",
          ],
        },
        {
          h: "Як обрати котедж під свою компанію",
          p: [
            "Почніть із кількості гостей: на хуторі є будинки на 8, 10, 12 і 14 людей. Якщо їдете з дітьми, зручніше обрати котедж біля басейнів. Якщо хочеться тиші — будинок на краю лісу. Для великої компанії підійдуть котеджі з п’ятьма спальнями і столом на 12 гостей.",
            "Детальніше про кожен будинок ми розповіли в статті «Як обрати котедж на хуторі». А якщо сумніваєтеся, просто залиште заявку з датами — підкажемо, що вільне.",
          ],
        },
        {
          h: "Що робити в новорічні дні",
          p: [
            "Перший день року найкраще почати повільно: сніданок, басейн, прогулянка засніженим лісом. Криті басейни працюють щодня з 08:00 до 22:00, а ввечері можна розтопити чан на дровах — мабуть, найатмосферніший спосіб зустріти новий рік у горах.",
            "Хто хоче активності — у селі працює гірськолижний курорт Мигове з трасами для новачків і дітей, вечірнім катанням, тюбінгом і ковзанкою. Про ціни та траси ми писали окремо в статті «Мигове взимку».",
          ],
        },
        {
          h: "Світло й тепло без сюрпризів",
          p: [
            "Важливе питання для зимових свят — електрика. Котеджі хутора мають автономне живлення, тож ялинка світиться, а в будинку тепло незалежно від графіків відключень.",
          ],
        },
        {
          h: "Коли бронювати і що врахувати",
          p: [
            "Новорічні та різдвяні дати — найпопулярніші за весь рік, тому радимо визначитися з датами вже в листопаді. На святкові дати діють окремі умови бронювання та скасування, тож обов’язково уточніть їх під час заявки.",
            "Бронювання підтверджується передоплатою. Друзі, які приїдуть лише на святкову вечерю без ночівлі, можуть приєднатися за окрему плату — у вартість входить користування басейнами та рушники.",
          ],
        },
        {
          h: "Як забронювати",
          p: [
            "Залиште заявку на сайті, напишіть у месенджер або зателефонуйте. Вкажіть дати, кількість гостей і побажання — ми самі підберемо котедж і розповімо про умови на новорічні дні.",
          ],
        },
      ],
    },
    en: {
      title: "New Year in the Carpathians 2027: how to choose a cottage for your group",
      excerpt:
        "A house of your own for 8–14 guests, pools, a wood-fired hot tub and skiing nearby. Here is how to celebrate New Year in the Bukovynian Carpathians and when to book.",
      body: [
        {
          p: [
            "New Year in the Carpathians means snow outside the window, a tree in the living room, hot water in a wood-fired tub under the stars and no rush at all. To get it right, start looking early: the best houses for 31 December are booked in autumn. Here is what to look for and why Myhove in the Bukovynian Carpathians is a good choice for a New Year group.",
          ],
        },
        {
          h: "Why a cottage, not a hotel",
          p: [
            "New Year is a celebration for your own people. In a private cottage you don’t disturb neighbours and nobody disturbs you: set a big table, stay up until morning, play your own music and forget about a restaurant’s schedule. A kitchen, a dining table for the whole group, a barbecue and a terrace with mountain views are all in the house.",
            "At Hutir Solonets you rent the whole cottage, and bed linen, towels and parking are already included. The houses sleep 8 to 14 guests, so you can come as a big family, several families or a group of friends.",
          ],
        },
        {
          h: "How to choose a cottage for your group",
          p: [
            "Start with the number of guests: there are houses for 8, 10, 12 and 14 people. With children, a cottage near the pools is most convenient. If you want silence, choose a house at the edge of the forest. For a large group, the cottages with five bedrooms and a table for 12 are a good fit.",
            "We describe each house in our article “How to choose a cottage at the farmstead”. If you are unsure, just send a request with your dates and we will tell you what is available.",
          ],
        },
        {
          h: "What to do over the holidays",
          p: [
            "The first day of the year is best started slowly: breakfast, the pool, a walk in the snowy forest. The indoor pools are open daily from 08:00 to 22:00, and in the evening you can heat the wood-fired hot tub — perhaps the most atmospheric way to see in the new year in the mountains.",
            "For something more active, the village has the Myhove ski resort with runs for beginners and children, evening skiing, tubing and an ice rink. We covered runs and prices in our article “Myhove in winter”.",
          ],
        },
        {
          h: "Light and heat with no surprises",
          p: [
            "Electricity matters during the winter holidays. The cottages have backup power, so the tree stays lit and the house stays warm whatever the outage schedule.",
          ],
        },
        {
          h: "When to book and what to keep in mind",
          p: [
            "New Year and Christmas dates are the most popular of the year, so we recommend settling on dates in November. Separate booking and cancellation terms apply to holiday dates, so be sure to ask about them when you send a request.",
            "A booking is confirmed by prepayment. Friends who join only for the festive dinner without staying overnight can come for an extra fee, which includes use of the pools and towels.",
          ],
        },
        {
          h: "How to book",
          p: [
            "Send a request on the website, message us or call. Tell us your dates, the number of guests and any wishes — we will find a cottage for you and explain the terms for the New Year period.",
          ],
        },
      ],
    },
  },
  {
    slug: "malanka-bukovyna",
    date: "2026-10-28",
    cover: "/assets/home-offer.jpg",
    uk: {
      title: "Різдво та Маланка на Буковині: де побачити свято і що варто знати",
      excerpt:
        "Маланка — одне з найяскравіших зимових свят України, і відбувається воно зовсім поруч із Мигове. Розповідаємо, що це, коли і де його побачити.",
      body: [
        {
          p: [
            "Зимові свята на Буковині — це не лише ялинка і застілля. У ніч з 13 на 14 січня села та містечка краю перетворюються на вуличний театр: ряджені ходять від хати до хати, співають, танцюють і жартують із господарями. Це Маланка, яку в 2022 році внесли до Національного переліку нематеріальної культурної спадщини України.",
          ],
        },
        {
          h: "Що таке Маланка",
          p: [
            "Маланкування — давній новорічний обряд із щедрівками, танцями і яскравими костюмами. Традиційно в ньому беруть участь чоловіки й хлопці, які збираються в гурти і разом обходять двори, вітаючи господарів із Новим роком і бажаючи здоров’я та достатку.",
            "Серед персонажів — дід і баба, ведмеді, пан і пані, роми, лікарі, поліцейські та інші герої, кожен зі своєю роллю і жартами. Костюми готують тижнями, а ведмежі шуби з соломи чи хутра — окрема гордість кожного гурту.",
          ],
        },
        {
          h: "Де побачити Маланку поруч із Мигове",
          p: [
            "Найвідоміші місця — Красноїльськ на кордоні з Румунією та місто Вашківці. Традиція також жива в селах Вижницького, Чернівецького та Дністровського районів, тож, зупинившись у Мигове, ви опиняєтеся в самому серці маланкового краю.",
            "У Вашківцях маланкувати починають увечері 13 січня, а 14 січня гурти ходять своїми кутами. Після центрального дійства учасники часто влаштовують «купанку» біля водойми і бризкають водою на глядачів — будьте готові.",
          ],
        },
        {
          h: "Маланка у воєнний час",
          p: [
            "Після початку повномасштабного вторгнення масові святкування обмежували, і кілька років гурти ходили лише своїми кутами. У січні 2025 року у Вашківцях центральне дійство вперше за цей час знову провели в центрі міста. Формат свята щороку може змінюватися, тому перед поїздкою варто перевірити оголошення місцевої громади.",
          ],
        },
        {
          h: "Різдво в Карпатах",
          p: [
            "Від 2023 року в Україні Різдво відзначають 25 грудня. Для зимової поїздки це зручно: можна приїхати на Різдво, залишитися на Новий рік і, якщо дозволяє відпустка, дочекатися Маланки в середині січня.",
            "Різдвяні дні в горах найкраще проводити неспішно: святкова вечеря у своєму котеджі, прогулянка засніженим лісом, басейн і чан на дровах увечері.",
          ],
        },
        {
          h: "Як спланувати поїздку на Маланку",
          p: [
            "Найкраще приїхати 12 або 13 січня і залишитися щонайменше на дві ночі: одного вечора поїхати на Маланку, а наступний день присвятити відпочинку на хуторі. Вдягайтеся тепло і візьміть зручне взуття — свято відбувається просто неба, а ходити доводиться багато.",
            "Січневі дати після свят зазвичай спокійніші за новорічні, і знайти вільний котедж простіше. Залиште заявку — ми підкажемо, які будинки вільні в середині січня.",
          ],
        },
      ],
    },
    en: {
      title: "Christmas and Malanka in Bukovyna: where to see the festival and what to know",
      excerpt:
        "Malanka is one of Ukraine’s most colourful winter festivals, and it happens right next to Myhove. Here is what it is, when it takes place and where to see it.",
      body: [
        {
          p: [
            "Winter holidays in Bukovyna are not only about the tree and the feast. On the night of 13 to 14 January, towns and villages across the region turn into street theatre: costumed groups go from house to house, singing, dancing and joking with the hosts. This is Malanka, added in 2022 to Ukraine’s National List of Intangible Cultural Heritage.",
          ],
        },
        {
          h: "What Malanka is",
          p: [
            "Malanka is an ancient New Year ritual with carols, dances and bright costumes. Traditionally men and boys take part: they form groups and go from yard to yard, greeting the hosts with the New Year and wishing them health and prosperity.",
            "The characters include an old man and an old woman, bears, a lord and a lady, Roma, doctors, police officers and others, each with their own role and jokes. Costumes take weeks to make, and the bear suits of straw or fur are every group’s pride.",
          ],
        },
        {
          h: "Where to see Malanka near Myhove",
          p: [
            "The best-known places are Krasnoilsk on the Romanian border and the town of Vashkivtsi. The tradition is also alive in villages of the Vyzhnytsia, Chernivtsi and Dnistrovskyi districts, so staying in Myhove puts you right in the heart of Malanka country.",
            "In Vashkivtsi the celebration starts on the evening of 13 January, and on 14 January the groups go around their own neighbourhoods. After the main performance participants often head to the water for a “bathing” and splash the audience — be prepared.",
          ],
        },
        {
          h: "Malanka in wartime",
          p: [
            "After the full-scale invasion began, mass celebrations were restricted, and for several years groups went only around their own neighbourhoods. In January 2025, Vashkivtsi held the main performance in the town centre for the first time since then. The format can change from year to year, so check local community announcements before you travel.",
          ],
        },
        {
          h: "Christmas in the Carpathians",
          p: [
            "Since 2023 Ukraine has celebrated Christmas on 25 December. That makes a winter trip easy to plan: come for Christmas, stay for New Year and, if your holiday allows, wait for Malanka in mid-January.",
            "Christmas days in the mountains are best spent slowly: a festive dinner in your own cottage, a walk in the snowy forest, the pool and a wood-fired hot tub in the evening.",
          ],
        },
        {
          h: "How to plan a trip for Malanka",
          p: [
            "Arrive on 12 or 13 January and stay at least two nights: spend one evening at Malanka and the next day relaxing at the farmstead. Dress warmly and wear comfortable shoes — the festival takes place outdoors and involves a lot of walking.",
            "Mid-January dates are usually calmer than New Year, and finding a free cottage is easier. Send us a request and we will tell you which houses are available.",
          ],
        },
      ],
    },
  },
  {
    slug: "corporate-carpathians",
    date: "2026-10-28",
    cover: "/assets/territory-map.jpg",
    uk: {
      title: "Корпоратив у Карпатах: як організувати виїзд команди в Мигове",
      excerpt:
        "Шість котеджів на одній території, басейни, чан і ліс довкола. Розповідаємо, як провести корпоратив або тімбілдинг у Буковинських Карпатах для команди від 10 до 70 людей.",
      body: [
        {
          p: [
            "Найкращий корпоратив — той, після якого команда повертається відпочилою, а не втомленою. Виїзд у гори дає саме це: зміну обстановки, спільний час без офісного поспіху і враження, про які говорять ще місяцями. Розповідаємо, як організувати корпоратив або тімбілдинг у Мигове.",
          ],
        },
        {
          h: "Чому котеджі, а не готель",
          p: [
            "Котеджі дають команді і спільний простір, і можливість відпочити окремо. На території «Хутора Солонець» шість будинків на 8–14 гостей кожен, тож можна забронювати один котедж для невеликого відділу або кілька будинків поруч для всієї компанії. Разом котеджі вміщують до 66 гостей.",
            "У кожному будинку кухня, обідній стіл, мангал і тераса. Вечеря всією командою, гра в настільні ігри чи розмови біля мангалу проходять у затишній атмосфері без чужих людей довкола.",
          ],
        },
        {
          h: "Що робити команді",
          p: [
            "Взимку — гірськолижний курорт Мигове в тому ж селі: траси для новачків, лижна школа, тюбінг і ковзанка. Навіть ті, хто ніколи не стояв на лижах, за кілька годин з інструктором отримають море емоцій.",
            "У теплу пору року — короткі маршрути лісом на годину-дві, Вижницький національний парк і центр зубрів у Берегометі. А цілий рік — SPA-зона хутора: два криті басейни, відкритий басейн, джакузі та чан на дровах. Спільне вечірнє парення в чані часто стає найтеплішим спогадом виїзду.",
          ],
        },
        {
          h: "Робота теж можлива",
          p: [
            "Якщо в програмі є стратегічна сесія чи планування, велика вітальня котеджу легко перетворюється на робочий простір. Автономне живлення означає, що ноутбуки, світло й тепло не залежать від графіків відключень.",
          ],
        },
        {
          h: "Як спланувати корпоратив",
          p: [
            "Оптимальний формат — дві ночі. Перший день: заїзд після 14:00, заселення, вечеря і SPA. Другий день: активність зранку — лижі чи похід, після обіду робоча сесія або вільний час, увечері спільне свято. Третій день: сніданок і виїзд до 11:00.",
            "Колеги, які приїдуть лише на вечірню частину без ночівлі, можуть приєднатися за окрему плату, у яку входить користування басейнами та рушники.",
          ],
        },
        {
          h: "Новорічний корпоратив",
          p: [
            "Грудень — найпопулярніший місяць для корпоративів, тому дати в другій половині місяця розбирають першими. Якщо плануєте новорічний виїзд команди, бронюйте вже зараз. На святкові дати діють окремі умови, які ми розповімо під час заявки.",
          ],
        },
        {
          h: "Як забронювати",
          p: [
            "Напишіть нам кількість учасників, бажані дати й формат — відпочинок, тімбілдинг чи робоча сесія. Ми підберемо котеджі поруч один з одним і розповімо про умови для групи.",
          ],
        },
      ],
    },
    en: {
      title: "A corporate retreat in the Carpathians: how to plan a team trip to Myhove",
      excerpt:
        "Six cottages on one site, pools, a wood-fired hot tub and forest all around. Here is how to run a corporate party or team-building trip in the Bukovynian Carpathians for 10 to 70 people.",
      body: [
        {
          p: [
            "The best corporate event is the one your team comes back from rested, not exhausted. A trip to the mountains gives exactly that: a change of scene, time together away from office pressure and memories people talk about for months. Here is how to organise a corporate party or team-building trip in Myhove.",
          ],
        },
        {
          h: "Why cottages, not a hotel",
          p: [
            "Cottages give a team both shared space and room to rest apart. Hutir Solonets has six houses for 8 to 14 guests each, so you can book one cottage for a small department or several neighbouring houses for the whole company. Together the cottages sleep up to 66 guests.",
            "Every house has a kitchen, a dining table, a barbecue and a terrace. A team dinner, board games or conversations by the grill happen in a cosy setting with no strangers around.",
          ],
        },
        {
          h: "What the team can do",
          p: [
            "In winter, the Myhove ski resort is in the same village: beginner runs, a ski school, tubing and an ice rink. Even those who have never skied will have a great time after a few hours with an instructor.",
            "In the warmer months there are short forest trails of an hour or two, the Vyzhnytskyi National Park and the bison centre in Berehomet. All year round there is the farmstead’s spa area: two indoor pools, an outdoor pool, a jacuzzi and a wood-fired hot tub. An evening together in the hot tub often becomes the warmest memory of the trip.",
          ],
        },
        {
          h: "Work is possible too",
          p: [
            "If the programme includes a strategy session or planning, a cottage’s large living room easily becomes a workspace. Backup power means laptops, light and heat do not depend on outage schedules.",
          ],
        },
        {
          h: "How to plan the trip",
          p: [
            "Two nights is the ideal format. Day one: check in after 14:00, settle in, dinner and spa. Day two: an activity in the morning — skiing or a hike — then a work session or free time, and a celebration in the evening. Day three: breakfast and check-out by 11:00.",
            "Colleagues who come only for the evening without staying overnight can join for an extra fee, which includes use of the pools and towels.",
          ],
        },
        {
          h: "A New Year corporate party",
          p: [
            "December is the most popular month for corporate events, so dates in the second half of the month go first. If you are planning a New Year team trip, book now. Separate terms apply to holiday dates, and we will explain them when you send a request.",
          ],
        },
        {
          h: "How to book",
          p: [
            "Tell us the number of participants, your preferred dates and the format — rest, team building or a work session. We will find cottages next to each other and explain the group terms.",
          ],
        },
      ],
    },
  },
  {
    slug: "myhove-guide",
    date: "2026-10-28",
    cover: "/assets/cottage-4-terrace-view.jpg",
    uk: {
      title: "Відпочинок у Мигове: що робити в будь-яку пору року",
      excerpt:
        "Лижі й ковзанка взимку, гриби й ліс восени, маршрути й басейн улітку. Повний гід по Мигове — гірському селу в Буковинських Карпатах.",
      body: [
        {
          p: [
            "Мигове — село у Вижницькому районі Чернівецької області, яке часто називають ще Мигово. Його знають насамперед як гірськолижний курорт, але насправді сюди варто їхати цілий рік: Буковинські Карпати спокійніші за туристичні центри, ліс починається просто за порогом, а до Чернівців — лише близько 63 км.",
          ],
        },
        {
          h: "Взимку: лижі, ковзанка, тюбінг",
          p: [
            "Із грудня до березня в селі працює гірськолижний курорт: п’ять трас загальною довжиною близько 3,3 км, вечірнє катання, лижна школа, траса для тюбінгу та ковзанка, де одночасно можуть кататися до 100 людей. Схили пологі, тому Мигове особливо зручне для дітей і новачків. Детальніше — у нашій статті «Мигове взимку».",
          ],
        },
        {
          h: "Навесні: тиша і перша зелень",
          p: [
            "Весна — найспокійніший сезон. Ліс прокидається, на схилах з’являється перша зелень, а людей на стежках майже немає. Це найкращий час, щоб просто відпочити: прогулянки, чан на дровах увечері, довгі сніданки на терасі з видом на гори.",
          ],
        },
        {
          h: "Улітку: маршрути, водоспади і відкритий басейн",
          p: [
            "Біля села є три короткі марковані стежки на годину-дві: «Стіжок», «Слідами графа Василька» та «До вартових Недеї». За кілька кілометрів, у Берегометі, — Вижницький національний природний парк і центр відтворення зубрів. Близько 16 км до водоспаду Сіручок, а трохи далі — Буковинські водоспади в Розтоках.",
            "Після походу найкраще охолонути в басейні. На хуторі влітку працює відкритий басейн із шезлонгами вздовж дерев’яної тераси.",
          ],
        },
        {
          h: "Восени: гриби і золотий ліс",
          p: [
            "Осінь у Мигове — пора грибників. Із серпня до жовтня в буковинських лісах збирають білі, опеньки, лисички й рижики. А золоті буки на схилах і ранкові тумани над долиною — найкрасивіше, що можна побачити в Карпатах у цей час.",
          ],
        },
        {
          h: "Цілий рік: SPA посеред лісу",
          p: [
            "Що б ви не планували, вечір найкраще завершити в теплі. На «Хуторі Солонець» є два криті басейни, які працюють щодня з 08:00 до 22:00, відкритий басейн, джакузі та чан на дровах. А в котеджах — кухня, мангал і тераса, тож можна відпочивати своєю компанією, нікуди не поспішаючи.",
          ],
        },
        {
          h: "Де зупинитися в Мигове",
          p: [
            "«Хутір Солонець» розташований у тихій частині села, в урочищі, яке здавна називають Солонцем. Шість котеджів на 8–14 гостей, автономне живлення, безкоштовний паркінг біля кожного будинку і pet-friendly умови для невеликих улюбленців. Залиште заявку — підберемо котедж і дати під вашу компанію.",
          ],
        },
      ],
    },
    en: {
      title: "A holiday in Myhove: what to do in every season",
      excerpt:
        "Skiing and skating in winter, mushrooms and forest in autumn, trails and a pool in summer. A complete guide to Myhove, a mountain village in the Bukovynian Carpathians.",
      body: [
        {
          p: [
            "Myhove, sometimes spelled Mygovo, is a village in the Vyzhnytsia district of Chernivtsi region. It is best known as a ski resort, but it is worth visiting all year round: the Bukovynian Carpathians are calmer than the big tourist hubs, the forest starts right at the door, and Chernivtsi is only about 63 km away.",
          ],
        },
        {
          h: "Winter: skiing, skating, tubing",
          p: [
            "From December to March the village has a working ski resort: five runs totalling about 3.3 km, evening skiing, a ski school, a tubing track and an ice rink for up to 100 people at a time. The slopes are gentle, which makes Myhove especially good for children and beginners. More in our article “Myhove in winter”.",
          ],
        },
        {
          h: "Spring: quiet and first green",
          p: [
            "Spring is the calmest season. The forest wakes up, the slopes turn green and the trails are almost empty. It is the best time simply to rest: walks, a wood-fired hot tub in the evening, long breakfasts on a terrace with mountain views.",
          ],
        },
        {
          h: "Summer: trails, waterfalls and an outdoor pool",
          p: [
            "Near the village there are three short marked trails of an hour or two: Stizhok, In the Footsteps of Count Wassilko and To the Guardians of Nedeia. A few kilometres away in Berehomet are the Vyzhnytskyi National Nature Park and a bison breeding centre. The Siruchok waterfall is about 16 km away, and a little further are the Bukovynian waterfalls in Roztoky.",
            "After a hike, cool off in the pool. In summer the farmstead’s outdoor pool is open, with loungers along a wooden deck.",
          ],
        },
        {
          h: "Autumn: mushrooms and a golden forest",
          p: [
            "Autumn in Myhove is mushroom season. From August to October people pick porcini, honey fungus, chanterelles and saffron milk caps in the Bukovynian forests. Golden beeches on the slopes and morning mist over the valley are the most beautiful sights of the Carpathian autumn.",
          ],
        },
        {
          h: "All year: a spa in the forest",
          p: [
            "Whatever you plan, the evening is best ended in warmth. Hutir Solonets has two indoor pools open daily from 08:00 to 22:00, an outdoor pool, a jacuzzi and a wood-fired hot tub. The cottages have a kitchen, a barbecue and a terrace, so you can relax with your own group without hurrying anywhere.",
          ],
        },
        {
          h: "Where to stay in Myhove",
          p: [
            "Hutir Solonets is in a quiet part of the village, in an area long known as Solonets. Six cottages for 8 to 14 guests, backup power, free parking by every house and pet-friendly terms for small pets. Send us a request and we will find a cottage and dates for your group.",
          ],
        },
      ],
    },
  },
  {
    slug: "myhove-or-bukovel",
    date: "2026-10-28",
    cover: "/assets/cottage-7-exterior.jpg",
    uk: {
      title: "Мигове чи Буковель: де краще відпочити в Карпатах",
      excerpt:
        "Великий курорт із десятками трас чи спокійне гірське село з SPA і лісом довкола? Чесно порівнюємо, кому підійде Буковель, а кому — Мигове.",
      body: [
        {
          p: [
            "Коли мова заходить про зимові Карпати, більшість одразу думає про Буковель. Це справді найбільший і найвідоміший курорт країни. Але він підходить не всім, і для багатьох компаній спокійніше гірське село виявляється кращим вибором. Порівнюємо чесно — без реклами одного проти іншого.",
          ],
        },
        {
          h: "Катання: масштаб проти спокою",
          p: [
            "Якщо ви досвідчений лижник і хочете щодня нові складні траси, Буковель поза конкуренцією: там значно більше спусків, витягів і варіантів для катання. Мигове значно менший — п’ять трас загальною довжиною близько 3,3 км, пологі схили, траси для новачків і дітей.",
            "Зате в Мигове немає довгих черг на витягах і натовпів на схилі. Для сімей із дітьми, новачків і тих, хто катається кілька годин на день, а решту часу відпочиває, це часто важливіше, ніж кількість кілометрів трас.",
          ],
        },
        {
          h: "Атмосфера",
          p: [
            "Буковель — це курортне містечко з ресторанами, клубами й насиченим вечірнім життям. Мигове — справжнє буковинське село: ліс, тиша, сніг, який ніхто не встиг витоптати, і місцеві традиції. Якщо хочеться тусовки — обирайте Буковель. Якщо хочеться видихнути — Мигове.",
          ],
        },
        {
          h: "Ціни",
          p: [
            "У невеликих курортах скіпаси, як правило, дешевші, ніж на найпопулярніших курортах країни. У Мигове торік денний скіпас коштував від 850 грн у будні. Ціни на житло залежать від сезону, але оренда цілого котеджу на велику компанію часто виходить вигідніше, ніж кілька окремих номерів у готелі.",
          ],
        },
        {
          h: "Дорога",
          p: [
            "Для жителів Чернівців, Буковини та прилеглих областей Мигове значно ближче: від Чернівців до села близько 63 км. Тим, хто їде з Києва чи центру України, теж зручно добиратися через Чернівці.",
          ],
        },
        {
          h: "Кому що підійде",
          p: [
            "Буковель — для досвідчених лижників, любителів активного вечірнього життя і тих, хто хоче максимум інфраструктури в одному місці. Мигове — для сімей із дітьми, новачків, компаній друзів, корпоративів і всіх, хто їде в гори по тишу, ліс і відпочинок без натовпу.",
          ],
        },
        {
          h: "Відпочинок у Мигове з SPA",
          p: [
            "«Хутір Солонець» — шість котеджів на 8–14 гостей у тихій частині Мигового з двома критими басейнами, відкритим басейном, джакузі та чаном на дровах. Покаталися на лижах зранку — увечері відпочиваєте в теплій воді серед лісу. Залиште заявку, і ми підберемо котедж під вашу компанію.",
          ],
        },
      ],
    },
    en: {
      title: "Myhove or Bukovel: where to holiday in the Carpathians",
      excerpt:
        "A large resort with dozens of runs or a quiet mountain village with a spa and forest all around? An honest comparison of who Bukovel suits and who Myhove suits.",
      body: [
        {
          p: [
            "When people think of the winter Carpathians, most think of Bukovel straight away. It really is the country’s largest and best-known resort. But it does not suit everyone, and for many groups a quieter mountain village turns out to be the better choice. Here is an honest comparison — no ads for one against the other.",
          ],
        },
        {
          h: "Skiing: scale versus calm",
          p: [
            "If you are an experienced skier who wants new, demanding runs every day, Bukovel has no competition: it has far more slopes, lifts and options. Myhove is much smaller — five runs totalling about 3.3 km, gentle slopes and runs for beginners and children.",
            "On the other hand, Myhove has no long lift queues and no crowded slopes. For families with children, beginners and people who ski a few hours a day and rest the rest of the time, this often matters more than kilometres of pistes.",
          ],
        },
        {
          h: "Atmosphere",
          p: [
            "Bukovel is a resort town with restaurants, clubs and a busy nightlife. Myhove is a real Bukovynian village: forest, silence, snow nobody has trampled yet and local traditions. If you want a party, choose Bukovel. If you want to breathe out, choose Myhove.",
          ],
        },
        {
          h: "Prices",
          p: [
            "At smaller resorts ski passes are usually cheaper than at the country’s most popular ones. In Myhove last season a day pass cost from UAH 850 on weekdays. Accommodation prices depend on the season, but renting a whole cottage for a large group often works out better than several separate hotel rooms.",
          ],
        },
        {
          h: "Getting there",
          p: [
            "For people from Chernivtsi, Bukovyna and nearby regions, Myhove is much closer: the village is about 63 km from Chernivtsi. Travellers from Kyiv or central Ukraine can also conveniently get there via Chernivtsi.",
          ],
        },
        {
          h: "Who suits which",
          p: [
            "Bukovel is for experienced skiers, nightlife lovers and anyone who wants maximum infrastructure in one place. Myhove is for families with children, beginners, groups of friends, corporate trips and everyone who comes to the mountains for silence, forest and rest without crowds.",
          ],
        },
        {
          h: "A spa holiday in Myhove",
          p: [
            "Hutir Solonets has six cottages for 8 to 14 guests in a quiet part of Myhove, with two indoor pools, an outdoor pool, a jacuzzi and a wood-fired hot tub. Ski in the morning and rest in warm water in the forest in the evening. Send us a request and we will find a cottage for your group.",
          ],
        },
      ],
    },
  },
  {
    slug: "how-to-get-to-myhove",
    date: "2026-10-28",
    cover: "/assets/cottage-5-exterior.jpg",
    uk: {
      title: "Як дістатися до Мигового: з Чернівців, Києва, Львова та Івано-Франківська",
      excerpt:
        "Мигове — за 63 км від Чернівців. Розповідаємо, як доїхати до села автомобілем, потягом і автобусом, і що врахувати в дорозі взимку.",
      body: [
        {
          p: [
            "Мигове розташоване у Вижницькому районі Чернівецької області, приблизно за 63 км від Чернівців і за 26 км від Вижниці. Головний орієнтир для будь-якої поїздки — Чернівці: туди зручно діставатися з усієї України, а від міста до села близько години дороги автомобілем.",
          ],
        },
        {
          h: "Автомобілем — найзручніше",
          p: [
            "Власне авто дає найбільше свободи: можна взяти з собою все потрібне, а на місці доїхати до схилу чи водоспаду. Біля кожного котеджу «Хутора Солонець» є безкоштовне місце для паркування. Для навігатора вводьте «Мигове, вулиця Солоницька» — на сайті хутора є кнопка «Прокласти маршрут», яка відкриває точку в Google Maps.",
            "Орієнтовно від Києва до Чернівців — понад 500 км, від Львова — приблизно 270 км, від Івано-Франківська — близько 140 км. Точний час у дорозі залежить від маршруту та стану доріг, тож перевіряйте навігатор перед виїздом.",
          ],
        },
        {
          h: "Потягом до Чернівців",
          p: [
            "До Чернівців курсують потяги з Києва та інших великих міст, зокрема нічні — зручно виїхати ввечері і бути на місці зранку. Від вокзалу до Мигового можна доїхати таксі або автобусом у напрямку Вижниці чи Берегомета. Розклад і квитки варто перевірити заздалегідь, особливо на свята.",
            "Найближча до села залізнична станція — Берегомет, приблизно за 6 км.",
          ],
        },
        {
          h: "Автобусом",
          p: [
            "З автовокзалу Чернівців ходять маршрутки та автобуси в бік Вижниці й Берегомета. Це найбюджетніший варіант, але з багажем і лижами незручний, тому для зимової поїздки компанією краще авто або таксі.",
          ],
        },
        {
          h: "Дорога взимку",
          p: [
            "Узимку в горах дорогу може засипати снігом, тому зимова гума обов’язкова. Не завадять ланцюги, щітка для скла і повний бак. Плануйте приїзд засвітла, особливо якщо їдете вперше: гірські дороги ввечері вимагають більше уваги.",
          ],
        },
        {
          h: "Коли приїжджати",
          p: [
            "Заїзд у котеджі хутора — з 14:00, виїзд — до 11:00. Якщо приїжджаєте раніше чи хочете залишитися довше, напишіть нам: коли будинок вільний, домовимося про ранній заїзд або пізній виїзд.",
          ],
        },
        {
          h: "Потрібна допомога з маршрутом?",
          p: [
            "Зателефонуйте або напишіть нам у месенджер — підкажемо найкращу дорогу з вашого міста та розповімо, як знайти хутір на місці.",
          ],
        },
      ],
    },
    en: {
      title: "How to get to Myhove from Chernivtsi, Kyiv, Lviv and Ivano-Frankivsk",
      excerpt:
        "Myhove is 63 km from Chernivtsi. Here is how to reach the village by car, train and bus, and what to keep in mind on winter roads.",
      body: [
        {
          p: [
            "Myhove is in the Vyzhnytsia district of Chernivtsi region, about 63 km from Chernivtsi and 26 km from Vyzhnytsia. Chernivtsi is the key reference point for any trip: it is easy to reach from all over Ukraine, and from the city the village is about an hour away by car.",
          ],
        },
        {
          h: "By car — the most convenient",
          p: [
            "Your own car gives the most freedom: you can bring everything you need and drive to the slope or a waterfall once you are here. Every cottage at Hutir Solonets has a free parking space next to it. For navigation, enter “Myhove, Solonytska Street” — the farmstead’s website has a “Get directions” button that opens the location in Google Maps.",
            "Roughly, Kyiv to Chernivtsi is over 500 km, Lviv about 270 km and Ivano-Frankivsk about 140 km. Exact travel time depends on the route and road conditions, so check your navigator before you set off.",
          ],
        },
        {
          h: "By train to Chernivtsi",
          p: [
            "Trains run to Chernivtsi from Kyiv and other major cities, including overnight services — leave in the evening and arrive in the morning. From the station you can reach Myhove by taxi or by bus towards Vyzhnytsia or Berehomet. Check timetables and tickets in advance, especially for the holidays.",
            "The nearest railway station to the village is Berehomet, about 6 km away.",
          ],
        },
        {
          h: "By bus",
          p: [
            "Minibuses and buses run from Chernivtsi bus station towards Vyzhnytsia and Berehomet. It is the cheapest option but awkward with luggage and skis, so for a winter trip with a group a car or taxi is better.",
          ],
        },
        {
          h: "Winter roads",
          p: [
            "In winter mountain roads can be covered with snow, so winter tyres are a must. Chains, a snow brush and a full tank are a good idea. Plan to arrive in daylight, especially on your first visit: mountain roads need more attention after dark.",
          ],
        },
        {
          h: "When to arrive",
          p: [
            "Check-in at the cottages is from 14:00, check-out until 11:00. If you arrive earlier or want to stay longer, message us: when the house is free, we can arrange an early check-in or late check-out.",
          ],
        },
        {
          h: "Need help with the route?",
          p: [
            "Call us or message us — we will suggest the best route from your city and explain how to find the farmstead once you are in the village.",
          ],
        },
      ],
    },
  },
  {
    slug: "chan-guide",
    date: "2026-10-28",
    cover: "/assets/spa-chan-2.jpg",
    uk: {
      title: "Чан на дровах у Карпатах: що це і як правильно паритися",
      excerpt:
        "Гаряча вода просто неба, пара над лісом і сніг довкола. Розповідаємо, що таке чан, чим він приємний і як отримати від нього максимум без шкоди здоров’ю.",
      body: [
        {
          p: [
            "Чан — одна з найулюбленіших карпатських розваг, заради якої гості їдуть у гори навіть без лиж. Це велика металева купіль, під якою розпалюють вогонь, а вода нагрівається до приємної температури. Сидиш у гарячій воді просто неба, довкола ліс або сніг, над тобою зорі — і час ніби зупиняється.",
          ],
        },
        {
          h: "Що таке чан",
          p: [
            "Класичний чан — це широка ємність, найчастіше чавунна чи сталева, розрахована на кількох людей одночасно. Під нею розташована топка, де горять дрова, тож вода гріється поступово і довго тримає тепло. У воду часто додають трави, гілочки ялиці чи сушені квіти — від цього з’являється особливий аромат.",
          ],
        },
        {
          h: "Чим приємний чан",
          p: [
            "Гаряча вода розслабляє м’язи після прогулянки чи катання на лижах, а контраст із холодним повітрям бадьорить. Але головне — атмосфера. Взимку над водою піднімається пара, сніжинки тануть, не долітаючи до поверхні, а влітку можна лежати в теплій воді і дивитися на нічне небо. Це найкращий спосіб відпочити компанією чи вдвох.",
          ],
        },
        {
          h: "Як правильно паритися",
          p: [
            "Не засиджуйтеся надовго: оптимально 10–15 хвилин за раз, потім перерва, прохолодний напій і, за бажання, ще один захід. Пийте воду або трав’яний чай — у гарячій воді організм втрачає рідину швидше, ніж здається.",
            "Тримайте голову над водою і не пірнайте. Після чану одразу вдягніться тепло, особливо взимку. Не варто паритися на повний шлунок — зачекайте годину-дві після вечері.",
          ],
        },
        {
          h: "Кому варто бути обережними",
          p: [
            "Гаряча вода — навантаження на серце й судини. Якщо у вас підвищений тиск, серцеві захворювання, вагітність чи інші протипоказання, порадьтеся з лікарем перед тим, як паритися. Не поєднуйте чан з алкоголем: це різко підвищує навантаження на організм. Діти можуть купатися лише під наглядом дорослих і недовго.",
          ],
        },
        {
          h: "Коли найкраще в чані",
          p: [
            "Найатмосферніше — увечері, після заходу сонця, і в перший сніг. Взимку чан особливо приємний після дня на схилі: м’язи розслабляються, а холод на обличчі і тепло в тілі створюють неповторний контраст.",
          ],
        },
        {
          h: "Чан на «Хуторі Солонець»",
          p: [
            "На хуторі чан на дровах — частина SPA-зони разом із двома критими басейнами, відкритим басейном і джакузі. Усе розташоване за кілька кроків від котеджів, тож після чану ви за хвилину вже в теплому будинку. Побажання щодо чану можна вказати в коментарі до заявки на бронювання — ми розповімо, як усе влаштовано.",
          ],
        },
      ],
    },
    en: {
      title: "A wood-fired hot tub in the Carpathians: what it is and how to enjoy it",
      excerpt:
        "Hot water under the open sky, steam over the forest and snow all around. Here is what a Carpathian hot tub (chan) is, why people love it and how to enjoy it safely.",
      body: [
        {
          p: [
            "The chan, a wood-fired hot tub, is one of the Carpathians’ favourite pleasures — guests come to the mountains for it even without skis. It is a large metal tub with a fire lit beneath it that heats the water to a pleasant temperature. You sit in hot water under the open sky, with forest or snow around and stars above, and time seems to stop.",
          ],
        },
        {
          h: "What a chan is",
          p: [
            "A classic chan is a wide tub, usually cast iron or steel, big enough for several people at once. Beneath it is a firebox where wood burns, so the water heats gradually and holds its warmth for a long time. Herbs, fir twigs or dried flowers are often added to the water for a special aroma.",
          ],
        },
        {
          h: "Why people love it",
          p: [
            "Hot water relaxes muscles after a walk or a day of skiing, and the contrast with cold air is invigorating. But the main thing is the atmosphere. In winter steam rises from the water and snowflakes melt before they reach the surface; in summer you can lie in warm water and watch the night sky. It is the best way to unwind with friends or as a couple.",
          ],
        },
        {
          h: "How to enjoy it properly",
          p: [
            "Don’t stay in too long: 10 to 15 minutes at a time is ideal, then a break, a cool drink and, if you like, another round. Drink water or herbal tea — in hot water your body loses fluid faster than you think.",
            "Keep your head above the water and don’t dive. After the tub, dress warmly straight away, especially in winter. Avoid the tub on a full stomach — wait an hour or two after dinner.",
          ],
        },
        {
          h: "Who should be careful",
          p: [
            "Hot water puts a load on the heart and blood vessels. If you have high blood pressure, a heart condition, are pregnant or have other contraindications, talk to a doctor first. Don’t combine the tub with alcohol: it sharply increases the strain on the body. Children should bathe only briefly and under adult supervision.",
          ],
        },
        {
          h: "The best time for a chan",
          p: [
            "It is most atmospheric in the evening after sunset and at the first snow. In winter the tub is especially good after a day on the slopes: muscles relax, and cold air on your face with warmth in your body makes an unforgettable contrast.",
          ],
        },
        {
          h: "The chan at Hutir Solonets",
          p: [
            "At the farmstead the wood-fired hot tub is part of the spa area, together with two indoor pools, an outdoor pool and a jacuzzi. Everything is a few steps from the cottages, so a minute after the tub you are back in a warm house. You can mention your wishes about the tub in the comment to your booking request and we will explain how it all works.",
          ],
        },
      ],
    },
  },
  {
    slug: "carpathians-with-kids-winter",
    date: "2026-10-28",
    cover: "/assets/pool-indoor-2.jpg",
    uk: {
      title: "Карпати з дітьми взимку: чим зайнятися в Мигове",
      excerpt:
        "Пологі траси й лижна школа, тюбінг, ковзанка і теплі басейни. Розповідаємо, як спланувати зимовий відпочинок у Карпатах з дітьми, щоб сподобалося всім.",
      body: [
        {
          p: [
            "Зимова поїздка з дітьми в гори — це завжди трохи більше речей і трохи більше планування, але й вдвічі більше радості. Головне — обрати місце, де дітям є чим зайнятися, а батькам — де відпочити. Мигове в Буковинських Карпатах якраз таке: невеликий курорт без натовпів і все потрібне для сімейних канікул поруч.",
          ],
        },
        {
          h: "Перші лижі",
          p: [
            "Гірськолижний курорт Мигове чудово підходить для першого знайомства з лижами. Тут є зелена траса на 600 метрів для початківців, навчальний майданчик з мультиліфтом і лижна школа з інструкторами, які працюють і з дорослими, і з дітьми. Схили пологі й передбачувані, тож за дітей спокійніше.",
            "Порада: для малечі достатньо однієї-двох годин на схилі на день. Краще закінчити, поки дитині ще весело, ніж довести до втоми і сліз.",
          ],
        },
        {
          h: "Тюбінг і ковзанка",
          p: [
            "Якщо лижі поки не для вашої дитини, на курорті є окрема траса для тюбінгу — спуск на надувних «ватрушках», який подобається і дітям, і дорослим. А ще ковзанка, де одночасно можуть кататися до 100 людей. Ці розваги не потребують підготовки, тож підходять навіть найменшим під наглядом батьків.",
          ],
        },
        {
          h: "Прогулянки й природа",
          p: [
            "Біля села є короткі лісові стежки на годину, наприклад «Слідами графа Василька» з невеликим набором висоти. А в Берегометі, за кілька кілометрів, працює центр відтворення зубрів — шанс показати дітям цих великих тварин. Перед поїздкою уточніть години роботи.",
          ],
        },
        {
          h: "Басейни, коли холодно",
          p: [
            "Найкращий план на морозний чи сніжний день — басейн. На «Хуторі Солонець» два криті басейни працюють щодня з 08:00 до 22:00, а ввечері в них вмикається м’яка підсвітка, яку діти особливо люблять. Поки малеча плаває, дорослі можуть відпочити в джакузі.",
          ],
        },
        {
          h: "Що взяти з собою",
          p: [
            "Теплий одяг на кілька шарів, запасні рукавиці та шкарпетки, термоси, улюблені іграшки і настільні ігри на вечір. Для схилу — шолом і маску, а для басейну — купальник і шапочку. Не забудьте крем від сонця і вітру: у горах обличчя обвітрюється швидко.",
          ],
        },
        {
          h: "Де зупинитися",
          p: [
            "Із дітьми зручніше жити в окремому котеджі: свій простір, кухня, де можна приготувати звичну їжу, і ніхто не заважає денному сну. Котеджі хутора розраховані на 8–14 гостей, тож можна поїхати двома-трьома сім’ями. А котедж біля басейнів дозволяє відпускати старших дітей плавати буквально за кілька кроків. Залиште заявку, і ми підкажемо, який будинок зручніший для сім’ї.",
          ],
        },
      ],
    },
    en: {
      title: "The Carpathians with children in winter: what to do in Myhove",
      excerpt:
        "Gentle slopes and a ski school, tubing, an ice rink and warm pools. Here is how to plan a winter holiday in the Carpathians with children that everyone will enjoy.",
      body: [
        {
          p: [
            "A winter trip to the mountains with children always means a bit more luggage and a bit more planning, but twice the fun. The key is to choose a place where children have plenty to do and parents can rest. Myhove in the Bukovynian Carpathians is exactly that: a small resort without crowds and everything a family holiday needs nearby.",
          ],
        },
        {
          h: "First skis",
          p: [
            "The Myhove ski resort is great for a first try at skiing. There is a 600-metre green run for beginners, a training area with a multi-lift and a ski school whose instructors teach both adults and children. The slopes are gentle and predictable, so you can relax a little about the kids.",
            "Tip: an hour or two on the slope a day is enough for little ones. It is better to stop while your child is still having fun than to push on until tiredness and tears.",
          ],
        },
        {
          h: "Tubing and an ice rink",
          p: [
            "If skiing is not for your child yet, the resort has a separate tubing track — rides down on inflatable rings that children and adults both love. There is also an ice rink for up to 100 people at a time. These activities need no training, so even the youngest can join in under parents’ supervision.",
          ],
        },
        {
          h: "Walks and nature",
          p: [
            "Near the village there are short forest trails of about an hour, such as In the Footsteps of Count Wassilko with only a small climb. A few kilometres away in Berehomet there is a bison breeding centre — a chance to show children these big animals. Check opening hours before you go.",
          ],
        },
        {
          h: "Pools when it’s cold",
          p: [
            "The best plan for a frosty or snowy day is the pool. At Hutir Solonets two indoor pools are open daily from 08:00 to 22:00, and in the evening soft lighting comes on, which children especially love. While the kids swim, adults can relax in the jacuzzi.",
          ],
        },
        {
          h: "What to bring",
          p: [
            "Warm clothes in layers, spare gloves and socks, thermoses, favourite toys and board games for the evenings. For the slope — a helmet and goggles; for the pool — swimwear and a cap. Don’t forget sun and wind cream: faces get weather-beaten quickly in the mountains.",
          ],
        },
        {
          h: "Where to stay",
          p: [
            "With children a private cottage is more convenient: your own space, a kitchen to cook familiar food and nobody disturbing nap time. The farmstead’s cottages sleep 8 to 14 guests, so two or three families can travel together. A cottage near the pools lets older children go swimming just a few steps away. Send us a request and we will suggest the most family-friendly house.",
          ],
        },
      ],
    },
  },
  {
    slug: "hikes-near-myhove",
    date: "2026-10-28",
    cover: "/assets/home-faq-hammock.jpg",
    uk: {
      title: "Маршрути біля Мигового: короткі походи, нацпарк і водоспади",
      excerpt:
        "Три марковані стежки на годину-дві, Вижницький національний парк, зубри в Берегометі та водоспади Буковини. Обираємо прогулянки для відпочинку в Мигове.",
      body: [
        {
          p: [
            "Щоб відчути Карпати, не обов’язково йти в багатоденний похід із наметом. Довкола Мигового є маршрути, які можна пройти за годину-дві навіть без досвіду, а за пів години автомобілем — водоспади й вершини. Зібрали найкращі прогулянки для гостей хутора.",
          ],
        },
        {
          h: "Еко-стежка «Стіжок»",
          p: [
            "3,5 км і близько півтори години прогулянки. Набір висоти — близько 330 метрів, тож стежка дає трохи навантаження, але залишається доступною для більшості. Маршрут пролягає лісом поблизу Вижницького національного природного парку.",
          ],
        },
        {
          h: "«Слідами графа Василька»",
          p: [
            "Найлегший маршрут: 3,3 км, близько години ходу і лише 112 метрів набору висоти. Підходить для прогулянки з дітьми чи старшими родичами, а назва нагадує про історію краю, пов’язану з родом графів Васильків.",
          ],
        },
        {
          h: "«До вартових Недеї»",
          p: [
            "Найдовша з трьох стежок — 5,4 км, близько двох годин і понад 430 метрів набору висоти. Для тих, хто хоче відчути справжній гірський підйом і отримати нагороду у вигляді краєвидів.",
          ],
        },
        {
          h: "Вижницький національний парк і зубри",
          p: [
            "Вижницький національний природний парк створили в 1995 році, він займає понад 11 тисяч гектарів. Тут живуть близько 3000 видів рослин і тварин, 62 з них занесені до Червоної книги. Офіс парку розташований у Берегометі, за кілька кілометрів від Мигового, а поруч працює центр відтворення зубрів. Перед візитом уточніть години роботи — у вихідні центр може не приймати відвідувачів.",
          ],
        },
        {
          h: "Водоспади Буковини",
          p: [
            "Найближчий — водоспад Сіручок, приблизно за 16 км від села. Для довшої поїздки варто обрати Розтоки, де поруч розташовані водоспад Сич висотою близько 10 метрів, Середній Гук і каскад Буковинських (Смугарських) водоспадів. Найповноводніші вони навесні та після дощів, а взимку часто замерзають у красиві крижані скульптури.",
          ],
        },
        {
          h: "Вершини поблизу",
          p: [
            "Для досвідчених туристів — Магура (Шепіт) висотою 1313 метрів, приблизно за 23 км, і Лунгул, 1377 метрів, приблизно за 25 км. Це вже повноцінні походи на день, тож плануйте їх зранку і з урахуванням погоди.",
          ],
        },
        {
          h: "Поради для прогулянок",
          p: [
            "Вдягайтеся шарами і беріть дощовик — погода в горах змінюється швидко. Зручне взуття з протектором, вода, перекус і заряджений телефон обов’язкові. Перевіряйте, чи немає обмежень на відвідування лісу, і повідомляйте рідним, куди йдете.",
            "А після прогулянки на вас чекає SPA-зона «Хутора Солонець»: басейни, джакузі та чан на дровах — найкращий спосіб дати відпочинок ногам. Залиште заявку, і ми підкажемо, які маршрути найкращі саме в ваш сезон.",
          ],
        },
      ],
    },
    en: {
      title: "Trails near Myhove: short hikes, a national park and waterfalls",
      excerpt:
        "Three marked trails of an hour or two, the Vyzhnytskyi National Park, bison in Berehomet and the waterfalls of Bukovyna. Our pick of walks for a stay in Myhove.",
      body: [
        {
          p: [
            "You don’t need a multi-day hike with a tent to feel the Carpathians. Around Myhove there are trails you can walk in an hour or two even without experience, and within half an hour’s drive there are waterfalls and peaks. Here are the best walks for guests of the farmstead.",
          ],
        },
        {
          h: "Stizhok nature trail",
          p: [
            "3.5 km and about an hour and a half of walking. The climb is around 330 metres, so it gives you some exercise while staying accessible for most people. The route runs through the forest near the Vyzhnytskyi National Nature Park.",
          ],
        },
        {
          h: "In the Footsteps of Count Wassilko",
          p: [
            "The easiest route: 3.3 km, about an hour and only 112 metres of climbing. Good for a walk with children or older relatives, and its name recalls the region’s history linked to the Wassilko family of counts.",
          ],
        },
        {
          h: "To the Guardians of Nedeia",
          p: [
            "The longest of the three trails: 5.4 km, about two hours and more than 430 metres of climbing. For those who want a real mountain ascent rewarded with views.",
          ],
        },
        {
          h: "Vyzhnytskyi National Park and bison",
          p: [
            "The Vyzhnytskyi National Nature Park was created in 1995 and covers more than 11,000 hectares. It is home to about 3,000 species of plants and animals, 62 of them in Ukraine’s Red Book. The park office is in Berehomet, a few kilometres from Myhove, and a bison breeding centre operates nearby. Check opening hours before visiting — the centre may be closed at weekends.",
          ],
        },
        {
          h: "The waterfalls of Bukovyna",
          p: [
            "The nearest is the Siruchok waterfall, about 16 km from the village. For a longer trip, head to Roztoky, where the Sych waterfall, about 10 metres high, the Srednyi Huk waterfall and the cascade of the Bukovynian (Smugar) waterfalls are close together. They are fullest in spring and after rain, and in winter they often freeze into beautiful ice sculptures.",
          ],
        },
        {
          h: "Peaks nearby",
          p: [
            "For experienced hikers there is Mahura (Shepit), 1,313 metres, about 23 km away, and Lunhul, 1,377 metres, about 25 km away. These are full-day hikes, so start in the morning and keep an eye on the weather.",
          ],
        },
        {
          h: "Tips for your walks",
          p: [
            "Dress in layers and bring a raincoat — mountain weather changes quickly. Comfortable shoes with a good tread, water, a snack and a charged phone are essential. Check for any restrictions on visiting the forest and tell someone where you are going.",
            "After your walk, the Hutir Solonets spa is waiting: pools, a jacuzzi and a wood-fired hot tub — the best way to rest your legs. Send us a request and we will suggest the best trails for your season.",
          ],
        },
      ],
    },
  },
  {
    slug: "myhove-winter",
    date: "2026-10-28",
    cover: "/assets/spa-chan-1.jpg",
    uk: {
      title: "Мигове взимку: лижі, ковзанка і SPA в Буковинських Карпатах",
      excerpt:
        "Траси для новачків і дітей, вечірнє катання, тюбінг і ковзанка, а після — басейн і чан на дровах. Розповідаємо, як провести зимові вихідні в Мигове.",
      body: [
        {
          p: [
            "Мигове — гірськолижне село у Вижницькому районі Чернівецької області, приблизно за 63 км від Чернівців. Тут немає натовпів і черг, як на великих курортах, зате є все, що потрібно для спокійного зимового відпочинку: доглянуті траси, вечірнє катання, ковзанка й ліс довкола. «Хутір Солонець» розташований у тихій частині цього ж села, тож день на схилі легко завершити в теплому басейні.",
          ],
        },
        {
          h: "Траси Мигового: для кого вони",
          p: [
            "На курорті п’ять трас загальною довжиною близько 3,3 км. Найдовша — червона, приблизно 1,3 км середньої складності. Поруч синя на 1,1 км, легка, і зелена на 600 м для тих, хто тільки стає на лижі. Ще є навчальний майданчик біля мультиліфта і окрема траса для тюбінгу.",
            "Схили тут пологі й передбачувані, без різких перепадів і трамплінів. Саме тому Мигове люблять родини з дітьми, новачки та компанії, які хочуть покататися кілька годин, а решту дня відпочивати. Якщо ви досвідчений лижник і шукаєте довгі складні спуски, чесно скажемо: тут вам може бути замало. А от для першого сезону чи легкого катання без стресу — те, що треба.",
          ],
        },
        {
          h: "Витяги, сезон і вечірнє катання",
          p: [
            "На схилах працюють два бугельні витяги — на 1100 і 600 метрів — та два мультиліфти по 150 метрів: на навчальному майданчику й на тюбінгу. Сезон зазвичай триває з грудня до березня, а коли природного снігу мало, допомагають снігогармати й ратраки.",
            "Окрема родзинка — вечірнє катання під освітленням, орієнтовно з 18:00 до 21:00. Вдень можна погуляти лісом чи провести час у басейні, а ввечері вийти на схил, коли людей ще менше.",
          ],
        },
        {
          h: "Скільки коштує катання",
          p: [
            "Торік скіпаси в Мигове коштували так: один підйом — 80–100 грн, абонемент на годину — 300–500 грн, на три години — 500–800 грн, денний — від 850 грн у будні до 1150 грн у святковий період, вечірнє катання — 500–600 грн. За магнітну картку беруть заставу 50 грн.",
            "Ціни на сезон 2026/27 курорт оголошує ближче до відкриття, тож перед поїздкою варто їх уточнити. Загальне правило не змінюється: у будні дешевше, ніж у вихідні, а найдорожче — з кінця грудня до середини січня.",
          ],
        },
        {
          h: "Лижна школа і прокат",
          p: [
            "У Мигове працює лижна школа з інструкторами, які вміють навчати і дорослих, і дітей. Для новачка кілька занять — найшвидший спосіб упевнено з’їхати з синьої траси вже за вихідні. Спорядження можна взяти в прокаті на місці, тож везти власні лижі не обов’язково.",
          ],
        },
        {
          h: "Якщо не катаєтесь на лижах",
          p: [
            "Зима в Мигове цікава й без лиж. На курорті є ковзанка, де одночасно можуть кататися до 100 людей, і траса для тюбінгу — найвеселіша розвага для дітей і компаній. Поруч — короткі марковані стежки лісом на годину-дві, а за кілька кілометрів, у Берегометі, Вижницький національний природний парк і центр відтворення зубрів.",
          ],
        },
        {
          h: "Лижі зранку — чан увечері",
          p: [
            "Найкращий зимовий день у горах закінчується теплом. У «Хуторі Солонець» гостей чекають два криті басейни, які працюють щодня з 08:00 до 22:00, джакузі та чан на дровах. Після катання м’язи відпочивають у гарячій воді, а над чаном у морозний вечір піднімається пара — заради цього варто приїхати.",
            "У котеджах — кухня, мангал і тераса з видом на гори, а завдяки автономному живленню світло й тепло не залежать від графіків відключень. Будинки розраховані на компанії від 8 до 14 гостей, тому їхати можна родиною, з друзями або двома сім’ями разом.",
          ],
        },
        {
          h: "Часті питання про Мигове взимку",
          p: [
            "Чи підходить Мигове для дітей? Так. Пологі зелена й синя траси, навчальний майданчик з мультиліфтом, інструктори в лижній школі, тюбінг і ковзанка роблять курорт одним із найзручніших у Карпатах для сімейного відпочинку з малечею.",
            "Коли в Мигове найкращий сніг? Найстабільніше — у січні та лютому. На початку сезону, у грудні, схили часто готують за допомогою снігогармат, тому перед поїздкою варто перевірити, які траси вже відкриті.",
            "Чи потрібна машина? Найзручніше їхати власним авто: до Мигового близько 63 км від Чернівців, а біля котеджів хутора є безкоштовний паркінг. Найближча залізнична станція — Берегомет, приблизно за 6 км від села.",
          ],
        },
        {
          h: "Як спланувати поїздку",
          p: [
            "Оптимально — дві-три ночі: першого дня заселення і вечір у SPA, другого — схил зранку і вечірнє катання, третього — прогулянка лісом і дорога додому. Заїзд у котеджі з 14:00, виїзд до 11:00.",
            "Новорічні та різдвяні дати бронюють найшвидше, тому якщо плануєте зиму в Мигове, краще визначитися з датами вже зараз. Залиште заявку — ми підкажемо, які котеджі вільні, і допоможемо обрати будинок для вашої компанії.",
          ],
        },
      ],
    },
    en: {
      title: "Myhove in winter: skiing, skating and a spa in the Bukovynian Carpathians",
      excerpt:
        "Gentle slopes for beginners and kids, evening skiing, tubing and an ice rink — then a warm pool and a wood-fired hot tub. Here is how to spend a winter weekend in Myhove.",
      body: [
        {
          p: [
            "Myhove is a small ski village in the Vyzhnytsia district of Chernivtsi region, about 63 km from Chernivtsi. There are no crowds or long lift queues like at the big resorts, yet it has everything a relaxed winter break needs: groomed slopes, evening skiing, an ice rink and forest all around. Hutir Solonets sits in a quiet part of the same village, so a day on the slopes can easily end in a warm pool.",
          ],
        },
        {
          h: "The slopes of Myhove: who they suit",
          p: [
            "The resort has five runs totalling about 3.3 km. The longest is a red run of roughly 1.3 km, of intermediate difficulty. Next to it are an easy blue run of 1.1 km and a 600 m green run for those just starting out. There is also a training area by the multi-lift and a separate tubing track.",
            "The slopes are gentle and predictable, with no steep drops or jumps. That is why Myhove is loved by families with children, beginners and groups who want a few hours of skiing and a relaxed rest of the day. If you are an experienced skier looking for long, demanding descents, we will be honest: it may not be enough for you. For a first season or easy, stress-free skiing, it is just right.",
          ],
        },
        {
          h: "Lifts, season and evening skiing",
          p: [
            "The slopes are served by two T-bar lifts of 1,100 and 600 metres and two 150-metre multi-lifts on the training area and the tubing track. The season usually runs from December to March, and when natural snow is scarce, snow cannons and groomers help out.",
            "A highlight is evening skiing under floodlights, roughly from 18:00 to 21:00. You can walk in the forest or spend time in the pool during the day and head to the slope in the evening, when it is even quieter.",
          ],
        },
        {
          h: "How much skiing costs",
          p: [
            "Last season, ski passes in Myhove cost: a single ride UAH 80–100, a one-hour pass UAH 300–500, a three-hour pass UAH 500–800, a day pass from UAH 850 on weekdays to UAH 1,150 during the holidays, and evening skiing UAH 500–600. There is a UAH 50 deposit for the magnetic card.",
            "The resort announces 2026/27 prices closer to opening, so check them before your trip. The general rule stays the same: weekdays are cheaper than weekends, and the most expensive period runs from late December to mid-January.",
          ],
        },
        {
          h: "Ski school and rental",
          p: [
            "Myhove has a ski school with instructors who teach both adults and children. For a beginner, a few lessons are the quickest way to ride a blue run confidently within a weekend. Equipment is available for rent on site, so you do not need to bring your own skis.",
          ],
        },
        {
          h: "If you don’t ski",
          p: [
            "Winter in Myhove is fun without skis too. The resort has an ice rink for up to 100 people at a time and a tubing track — the most fun option for kids and groups. Nearby are short marked forest trails of an hour or two, and a few kilometres away in Berehomet are the Vyzhnytskyi National Nature Park and a bison breeding centre.",
          ],
        },
        {
          h: "Skiing in the morning, a hot tub at night",
          p: [
            "The best winter day in the mountains ends in warmth. At Hutir Solonets guests have two indoor pools open daily from 08:00 to 22:00, a jacuzzi and a wood-fired hot tub. After skiing, your muscles rest in hot water, and on a frosty evening steam rises over the tub — reason enough to come.",
            "The cottages have a kitchen, a barbecue and a terrace with mountain views, and thanks to backup power, light and heat do not depend on outage schedules. The houses sleep groups of 8 to 14, so you can come as a family, with friends or as two families together.",
          ],
        },
        {
          h: "Frequently asked questions about Myhove in winter",
          p: [
            "Is Myhove good for children? Yes. Gentle green and blue runs, a training area with a multi-lift, ski school instructors, tubing and an ice rink make it one of the most convenient resorts in the Carpathians for a family holiday with little ones.",
            "When is the snow best in Myhove? Most reliably in January and February. Early in the season, in December, the slopes are often prepared with snow cannons, so check which runs are open before you travel.",
            "Do I need a car? Driving is the easiest option: Myhove is about 63 km from Chernivtsi, and there is free parking next to the cottages. The nearest railway station is Berehomet, about 6 km from the village.",
          ],
        },
        {
          h: "How to plan your trip",
          p: [
            "Two or three nights is ideal: check in and spend the evening in the spa on day one, ski in the morning and again in the evening on day two, then take a forest walk and head home on day three. Check-in is from 14:00, check-out until 11:00.",
            "New Year and Christmas dates are booked first, so if you are planning a winter in Myhove, it is best to settle on dates now. Send us a request — we will tell you which cottages are free and help you choose the right house for your group.",
          ],
        },
      ],
    },
  },
  {
    slug: "spa-in-any-weather",
    date: "2026-10-20",
    cover: "/assets/pool-indoor-1.jpg",
    uk: {
      title: "СПА в будь-яку погоду: басейни, джакузі та чан на дровах",
      excerpt:
        "Два криті басейни, відкритий басейн, джакузі, чан і сауна — розповідаємо, як влаштувати собі справжній день відновлення на хуторі.",
      body: [
        {
          p: [
            "Погода в Карпатах змінюється швидко, тому відпочинок у «Хуторі Солонець» від неї не залежить. СПА-зона відкрита для всіх гостей комплексу, і кожен знайде в ній свій ритм — від ранкового запливу до вечора в гарячій воді під зорями.",
          ],
        },
        {
          h: "Два криті басейни",
          p: [
            "Теплі басейни працюють щодня з 08:00 до 22:00. Великі вікна дивляться на ліс і терасу, тож можна плавати й спостерігати, як змінюються пори року. Увечері вмикається м’яка підсвітка — дітям особливо подобається.",
          ],
        },
        {
          h: "Відкритий басейн",
          p: [
            "Влітку це головне місце дня: шезлонги вздовж дерев’яної тераси, сонце і запах смерек довкола. Котеджі 01 і 02 розташовані поруч, тож до води — кілька кроків.",
          ],
        },
        {
          h: "Джакузі, чан і сауна",
          p: [
            "Після прогулянки лісом — тепла вода з гідромасажем у джакузі. Чан на дровах найкращий увечері й у перший сніг, коли над водою піднімається пара. А сауна з сухим жаром і запахом дерева чудово поєднується з контрастом: парна, басейн, свіже повітря — і знову в тепло.",
          ],
        },
        {
          h: "Порада",
          p: [
            "Найспокійніше в басейнах уранці та в будні дні. Якщо хочеться тиші, плануйте приїзд із неділі по четвер — на будні діє окрема знижка.",
          ],
        },
      ],
    },
    en: {
      title: "Spa in any weather: pools, jacuzzi and a wood-fired hot tub",
      excerpt:
        "Two indoor pools, an outdoor pool, a jacuzzi, a hot tub and a sauna — here is how to plan a proper day of rest at the farmstead.",
      body: [
        {
          p: [
            "Weather in the Carpathians changes quickly, so a stay at Hutir Solonets doesn’t depend on it. The spa area is open to every guest of the complex, and everyone finds their own rhythm — from a morning swim to an evening in hot water under the stars.",
          ],
        },
        {
          h: "Two indoor pools",
          p: [
            "The warm pools are open daily from 08:00 to 22:00. Large windows look out onto the forest and the terrace, so you can swim and watch the seasons change. In the evening soft lighting comes on — children love it.",
          ],
        },
        {
          h: "Outdoor pool",
          p: [
            "In summer it is the heart of the day: loungers along the wooden deck, sunshine and the scent of spruce all around. Cottages 01 and 02 stand right next to it, just a few steps from the water.",
          ],
        },
        {
          h: "Jacuzzi, hot tub and sauna",
          p: [
            "After a forest walk, warm hydromassage water in the jacuzzi. The wood-fired hot tub is best in the evening and at the first snow, when steam rises above the water. The sauna, with its dry heat and smell of wood, pairs perfectly with contrast: steam, pool, fresh air — and back into the warmth.",
          ],
        },
        {
          h: "A tip",
          p: [
            "The pools are quietest in the morning and on weekdays. If you’re after silence, plan your stay from Sunday to Thursday — weekdays come with a separate discount.",
          ],
        },
      ],
    },
  },
  {
    slug: "how-to-choose-a-cottage",
    date: "2026-10-14",
    cover: "/assets/home-cottages.jpg",
    uk: {
      title: "Як обрати котедж на хуторі: короткий путівник",
      excerpt:
        "Біля басейну, на краю лісу чи з панорамою на гори — підказуємо, який із шести котеджів підійде саме вашій компанії.",
      body: [
        {
          p: [
            "У «Хуторі Солонець» шість котеджів, і кожен має свій характер. Усі вони — з обладнаною кухнею, сервірованим обіднім столом, безкоштовним паркінгом поруч і автономним живленням, тож затишно буде за будь-яких умов. Різниця — у розташуванні, стилі та кількості гостей.",
          ],
        },
        {
          h: "Поруч із басейном — котеджі 01 і 02",
          p: [
            "Двоповерхові будинки в традиційному українському гірському стилі. Котедж 02 стоїть безпосередньо біля відкритого басейну, котедж 01 — трохи збоку від основної зони відпочинку. Добрий вибір для родин із дітьми, які проводять біля води весь день.",
          ],
        },
        {
          h: "Тиша й ліс — котедж 03",
          p: [
            "Розташований у найвищій точці комплексу, майже серед лісу. Віддаленість від основної зони відпочинку дає більше тиші та приватності — для тих, хто їде по спокій.",
          ],
        },
        {
          h: "Для великої компанії — котеджі 05 і 06",
          p: [
            "Котеджі 05 і 06 — у стилі скандинавського мінімалізму, з п’ятьма спальнями, кожна з власним санвузлом, великою вітальнею зі столом на 12 гостей, власною терасою та мангалом.",
          ],
        },
        {
          h: "Краєвид на гори — котедж 07",
          p: [
            "Єдиний котедж з однорівневим плануванням: він займає другий поверх будівлі з окремим входом і дивиться вікнами на гори. На першому поверсі — критий басейн, доступний усім гостям.",
          ],
        },
        {
          h: "Не можете визначитися?",
          p: [
            "Залиште заявку з датами — ми підкажемо, які будинки вільні, і допоможемо обрати той, що найкраще пасує вашій компанії.",
          ],
        },
      ],
    },
    en: {
      title: "How to choose a cottage at the farmstead: a short guide",
      excerpt:
        "By the pool, at the edge of the forest or with a mountain panorama — here is which of the six cottages suits your group best.",
      body: [
        {
          p: [
            "Hutir Solonets has six cottages, each with its own character. All of them have a fully equipped kitchen, a set dining table, free parking nearby and an independent power supply, so they stay cosy whatever happens. The difference is in location, style and the number of guests.",
          ],
        },
        {
          h: "By the pool — cottages 01 and 02",
          p: [
            "Two-storey houses in the traditional Ukrainian mountain style. Cottage 02 stands right by the outdoor pool, cottage 01 slightly to the side of the main leisure area. A good choice for families with children who spend the whole day by the water.",
          ],
        },
        {
          h: "Silence and forest — cottage 03",
          p: [
            "Located at the highest point of the complex, almost in the forest. Its distance from the main leisure area means more silence and privacy — for those who come for peace and quiet.",
          ],
        },
        {
          h: "For a large group — cottages 05 and 06",
          p: [
            "Cottages 05 and 06 are in a Scandinavian minimalist style, with five bedrooms, each with its own bathroom, a large living room with a table for 12, a private terrace and a barbecue.",
          ],
        },
        {
          h: "Mountain views — cottage 07",
          p: [
            "The only single-level cottage: it occupies the upper floor of the building with a separate entrance and looks out onto the mountains. On the ground floor there is an indoor pool open to all guests.",
          ],
        },
        {
          h: "Can’t decide?",
          p: [
            "Send us a request with your dates — we’ll tell you which houses are free and help you choose the one that suits your group best.",
          ],
        },
      ],
    },
  },
  {
    slug: "holiday-with-pets",
    date: "2026-10-07",
    cover: "/assets/home-about.jpg",
    uk: {
      title: "Відпочинок із домашнім улюбленцем: що варто знати",
      excerpt:
        "«Хутір Солонець» — pet-friendly. Розповідаємо про умови для чотирилапих гостей і про те, як зробити поїздку комфортною для всіх.",
      body: [
        {
          p: [
            "Нехай ніхто не залишається вдома: наша гостинність поширюється і на маленьких пухнастих гостей. Ліс довкола, свіже повітря й простора територія — улюбленцям тут подобається не менше, ніж господарям.",
          ],
        },
        {
          h: "Умови",
          p: [
            "Ми раді гостям із чотирилапими друзями вагою до 5 кг. Додаткова плата за перебування з улюбленцем — 300 грн. Будь ласка, попередьте нас про тварину під час бронювання.",
          ],
        },
        {
          h: "Правила",
          p: [
            "Просимо дбати про чистоту в котеджах і на території комплексу. Перебування тварин у басейнах заборонено — це правило діє для комфорту всіх гостей.",
          ],
        },
        {
          h: "Що взяти з собою",
          p: [
            "Звичний корм і миски, підстилку чи лежанку, повідець для прогулянок лісом і пакети для прибирання. Знайомі речі допоможуть улюбленцю швидше освоїтися на новому місці.",
          ],
        },
      ],
    },
    en: {
      title: "Holidays with a pet: what you should know",
      excerpt:
        "Hutir Solonets is pet-friendly. Here are the conditions for four-legged guests and how to make the trip comfortable for everyone.",
      body: [
        {
          p: [
            "No one should stay at home: our hospitality extends to small furry guests too. The forest all around, fresh air and plenty of space — pets enjoy it here as much as their owners.",
          ],
        },
        {
          h: "Conditions",
          p: [
            "We welcome guests with four-legged friends weighing up to 5 kg. The extra charge for a stay with a pet is UAH 300. Please let us know about your pet when booking.",
          ],
        },
        {
          h: "Rules",
          p: [
            "Please keep the cottages and grounds clean. Pets are not allowed in the pools — this rule is there for the comfort of all guests.",
          ],
        },
        {
          h: "What to bring",
          p: [
            "Their usual food and bowls, a blanket or bed, a lead for forest walks and bags for cleaning up. Familiar things help a pet settle into a new place faster.",
          ],
        },
      ],
    },
  },
];

export const blogPath = (slug?: string): string => (slug === undefined ? "/blog" : `/blog/${slug}`);

export const findPost = (slug: string): BlogPost | undefined =>
  BLOG_POSTS.find((p) => p.slug === slug);

/** Topics that group posts for internal links; a post may match several. */
const TOPICS: readonly (readonly [topic: string, pattern: RegExp])[] = [
  ["newYear", /new-year|malanka|epiphany|christmas/],
  ["spa", /pool|chan|spa/],
  ["winter", /winter|ski|packing|february/],
  ["romance", /valentines|march-8|romantic/],
  [
    "holidays",
    /easter|may-|constitution|weekday|birthday|corporate|large-group|multigeneration|weekend|friends|hen-party/,
  ],
  [
    "myhove",
    /myhove|hikes|bison|waterfall|mahura|chernivtsi|history|cuisine|remote|souvenirs|photo-walk/,
  ],
];

const topicsOf = (slug: string): string[] =>
  TOPICS.filter(([, re]) => re.test(slug)).map(([topic]) => topic);

/** Site pages a post links to, most relevant first. */
export type SiteLink = "cottages" | "spa" | "newYear" | "contacts";

export const siteLinksFor = (slug: string): readonly SiteLink[] => {
  const topics = topicsOf(slug);
  const links: SiteLink[] = [];
  links.push("cottages");
  links.push("spa");
  if (topics.includes("myhove") || /how-to-get|day-trip/.test(slug)) links.push("contacts");
  return links.slice(0, 3);
};

export const SITE_LINK_PATH: Readonly<Record<SiteLink, string>> = {
  cottages: "/cottages",
  spa: "/spa",
  newYear: "/new-year",
  contacts: "/contacts",
};

/** Up to `max` other posts on the same topic, newest first, filled with recent posts. */
export const relatedPosts = (slug: string, max = 3): readonly BlogPost[] => {
  const topics = topicsOf(slug);
  const others = [...BLOG_POSTS]
    .filter((p) => p.slug !== slug)
    .sort((a, b) => b.date.localeCompare(a.date));
  const same = others.filter((p) => topicsOf(p.slug).some((t) => topics.includes(t)));
  const rest = others.filter((p) => !same.includes(p));
  return [...same, ...rest].slice(0, max);
};
