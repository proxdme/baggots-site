/* baggots — editable bilingual catalogue and existing image paths. */
const bags = [
  {
    id: "red-zip", title: "Red Zip",
    ru: {
      price: "по запросу",
      short: "Чёрная сумка с красными молниями. Строгая, но не скучная.",
      description: "Спокойная чёрная база, яркие красные молнии и немного уличного характера. Подходит для города, прогулок и ситуаций, где карманы уже сдались. Ремень регулируется: можно носить на поясе или как кросс-боди.",
      materials: "экокожа, Oxford 600D, полипропилен, полиэстер / по факту экземпляра",
      size: "примерно 300 × 150 × 70 мм"
    },
    en: {
      price: "on request",
      short: "Black with red zippers. Serious enough, never boring.",
      description: "A calm black base, vivid red zippers and a little street character. Built for city walks and those moments when your pockets officially resign. The adjustable strap works around the waist or crossbody.",
      materials: "eco-leather, 600D Oxford fabric, polypropylene, polyester / varies by piece",
      size: "approx. 300 × 150 × 70 mm"
    },
    photos: ["images/catalog-20261229/red-zip-studio.webp", "images/catalog-20261229/red-zip-city.webp"]
  },
  {
    id: "kfc-goat", title: "KFC Goat",
    ru: {
      price: "по запросу",
      short: "Бежевая сумка с красным принтом. Вещь, которая сама начинает разговор.",
      description: "Сумка с заметным красным принтом и мягкой бежевой базой. Немного рекламы, немного иронии, много характера. Основное отделение закрывается на молнию, есть внешний карман для мелочей.",
      materials: "экокожа, Oxford 600D, полипропилен, полиэстер / по факту экземпляра",
      size: "примерно 300 × 150 × 70 мм"
    },
    en: {
      price: "on request",
      short: "Beige with a red print. The kind of bag that starts conversations by itself.",
      description: "A bold red print on a soft beige base: part advertising relic, part joke, all character. The main compartment closes with a zipper, with an outer pocket for smaller essentials.",
      materials: "eco-leather, 600D Oxford fabric, polypropylene, polyester / varies by piece",
      size: "approx. 300 × 150 × 70 mm"
    },
    photos: ["images/catalog-20261229/kfc-goat-studio.webp", "images/catalog-20261229/kfc-goat-city.webp"]
  },
  {
    id: "mystic-pocket", title: "Mystic Pocket",
    ru: {
      price: "по запросу",
      short: "Чёрная сумка с символами: немного эзотерики, немного улицы.",
      description: "Принт с символами, чёрная база и спокойная форма. Для тех, кто любит детали, которые можно рассматривать дольше трёх секунд.",
      materials: "экокожа, Oxford 600D, полипропилен, полиэстер / по факту экземпляра",
      size: "примерно 300 × 150 × 70 мм"
    },
    en: {
      price: "on request",
      short: "Black symbols, quiet shape: a little mysticism, a little street.",
      description: "Symbolic print, black base and a clean shape. Made for people who enjoy details worth staring at for more than three seconds.",
      materials: "eco-leather, 600D Oxford fabric, polypropylene, polyester / varies by piece",
      size: "approx. 300 × 150 × 70 mm"
    },
    photos: ["images/catalog-20261229/mystic-pocket-studio.webp", "images/catalog-20261229/mystic-pocket-city.webp"]
  },
  {
    id: "yellow-line", title: "Yellow Line",
    ru: {
      price: "по запросу",
      short: "Чёрная сумка с жёлтыми молниями. Простая форма, яркий акцент.",
      description: "Чёрная основа и жёлтые молнии — понятная городская сумка, но с заметным настроением. Без лишнего шума, но не без шалости.",
      materials: "экокожа, Oxford 600D, полипропилен, полиэстер / по факту экземпляра",
      size: "примерно 300 × 150 × 70 мм"
    },
    en: {
      price: "on request",
      short: "Black bag, yellow zippers. Simple shape, loud detail.",
      description: "A black base with yellow zippers: an easy city bag with a visible mood. No unnecessary noise, but definitely not completely innocent.",
      materials: "eco-leather, 600D Oxford fabric, polypropylene, polyester / varies by piece",
      size: "approx. 300 × 150 × 70 mm"
    },
    photos: ["images/catalog-20261229/yellow-line-studio.webp", "images/catalog-20261229/yellow-line-city.webp"]
  },
  {
    id: "london-mess", title: "London Mess",
    ru: {
      price: "по запросу",
      short: "Британские флаги, газетный хаос и лёгкое чувство приключения.",
      description: "Сумка с британскими флагами и газетным принтом. Очень в духе «я вышел за хлебом и случайно стал заметным».",
      materials: "экокожа, Oxford 600D, полипропилен, полиэстер / по факту экземпляра",
      size: "примерно 300 × 150 × 70 мм"
    },
    en: {
      price: "on request",
      short: "British flags, newspaper chaos and a mild urge to go somewhere.",
      description: "British flags and newspaper print, with strong “I only went out for bread and somehow became the main character” energy.",
      materials: "eco-leather, 600D Oxford fabric, polypropylene, polyester / varies by piece",
      size: "approx. 300 × 150 × 70 mm"
    },
    photos: ["images/catalog-20261229/london-mess-studio.webp", "images/catalog-20261229/london-mess-city.webp"]
  },
  {
    id: "craft-one", title: "Craft One",
    ru: {
      price: "по запросу",
      short: "Крафтовая коричневая фактура. Спокойная, тёплая, немного походная.",
      description: "Коричневая крафтовая фактура, тёплый оттенок и спокойный вид. Сумка будто уже была в маленьком приключении и не против ещё одного.",
      materials: "экокожа, Oxford 600D, полипропилен, полиэстер / по факту экземпляра",
      size: "примерно 300 × 150 × 70 мм"
    },
    en: {
      price: "on request",
      short: "Warm brown craft texture. Calm, cosy and slightly outdoorsy.",
      description: "Brown craft texture, warm tone and a relaxed look. It feels as if this bag has already survived one small adventure and would happily accept another.",
      materials: "eco-leather, 600D Oxford fabric, polypropylene, polyester / varies by piece",
      size: "approx. 300 × 150 × 70 mm"
    },
    photos: ["images/catalog-20261229/craft-one-studio.webp", "images/catalog-20261229/craft-one-city.webp"]
  },
  {
    id: "coffee-run", title: "Coffee Run",
    ru: {
      price: "по запросу",
      short: "Сумка из кофейной упаковки. Upcycling без занудства.",
      description: "Глянцевый кофейный принт, красный ремень и история материала, которому дали вторую жизнь. Подойдёт тем, кто любит вещи с прошлым и будущим.",
      materials: "экокожа, Oxford 600D, полипропилен, полиэстер / по факту экземпляра",
      size: "примерно 300 × 150 × 70 мм"
    },
    en: {
      price: "on request",
      short: "A bag made from coffee packaging. Upcycling without the lecture.",
      description: "Glossy coffee print, red strap and a material with both a past and a future. For people who like their objects to arrive with a story.",
      materials: "eco-leather, 600D Oxford fabric, polypropylene, polyester / varies by piece",
      size: "approx. 300 × 150 × 70 mm"
    },
    photos: ["images/catalog-20261229/coffee-run-studio.webp", "images/catalog-20261229/coffee-run-city.webp"]
  },
  {
    id: "denim-pocket", title: "Denim Pocket",
    ru: {
      price: "по запросу",
      short: "Джинсовая сумка с внешним карманом. Дружелюбная, но с характером.",
      description: "Деним, жёлтые молнии и внешний карман. Самая понятная из компании, но козлик всё равно где-то рядом.",
      materials: "экокожа, Oxford 600D, полипропилен, полиэстер / по факту экземпляра",
      size: "примерно 300 × 150 × 70 мм"
    },
    en: {
      price: "on request",
      short: "Denim with an outer pocket. Friendly, but not without opinions.",
      description: "Denim, yellow zippers and an outer pocket. Probably the most straightforward member of the group — although the goat is still nearby.",
      materials: "eco-leather, 600D Oxford fabric, polypropylene, polyester / varies by piece",
      size: "approx. 300 × 150 × 70 mm"
    },
    photos: ["images/catalog-20261229/denim-pocket-studio.webp", "images/catalog-20261229/denim-pocket-city.webp"]
  },
  {
    id: "denim-nomad", title: "Denim Nomad",
    ru: {
      price: "по запросу",
      short: "Город без границ. Тёмный деним и яркий геометрический ремень.",
      description: "Джинсовая сумка ручной работы с двумя молниями, внешним накладным карманом и выразительным ремнём. Для тех, кто любит гулять без маршрута. Город без границ. Изображение с художественной обработкой.",
      materials: "деним, тканевые вставки, ремень с геометрическим рисунком",
      size: "по запросу"
    },
    en: {
      price: "on request",
      short: "Made for wandering. Dark denim and a vivid geometric strap.",
      description: "A handmade denim bag with two zippers, an outer patch pocket and an expressive patterned strap. For those who like to wander without a map. Made for wandering. Artistically edited image.",
      materials: "denim, fabric panels, geometric-patterned strap",
      size: "on request"
    },
    photos: ["images/catalog-20261229/denim-nomad-studio.webp", "images/catalog-20261229/denim-nomad-city.webp"]
  }
];

const useCases = [
  {
    id: "london-mess-outdoor", title: "London Mess",
    ru: {
      price: "не товарная карточка",
      description: "London Mess в городе: обложка художественно обработана на основе настоящего фото. В галерее — исходные фотографии посадки, внешнего вида и внутреннего отделения.",
      materials: "обработанный кадр и исходные фото London Mess", size: "посадка, ракурсы и детали"
    },
    en: {
      price: "not a product listing",
      description: "London Mess out in the city: the cover is artistically edited from a real photograph. The gallery also includes original photos of the fit, exterior and interior.",
      materials: "edited cover and original London Mess photos", size: "fit, angles and details"
    },
    photos: ["images/catalog-20261229/london-use.webp", "images/outdoor/british-02.webp", "images/outdoor/british-01.webp", "images/outdoor/british-03.webp"]
  },
  {
    id: "denim-pocket-outdoor", title: "Denim Pocket",
    ru: {
      price: "не товарная карточка",
      description: "Denim Pocket с жёлтыми молниями и внешним карманом. Пример носки — ИИ-визуализация по фото изделия, не реальная фотосессия; масштаб и точную посадку уточняйте у автора.",
      materials: "деним; визуализация посадки", size: "пример носки, не точный размер"
    },
    en: {
      price: "not a product listing",
      description: "Denim Pocket with yellow zippers and a patch pocket. The on-body example is an AI visualization based on the product photograph, not a real photo shoot; ask the maker about exact fit and dimensions.",
      materials: "denim; on-body visualization", size: "illustrative fit, not a size reference"
    },
    photos: ["images/catalog-20261229/denim-use.webp", "images/catalog-20261229/denim-pocket-city.webp"]
  },
  {
    id: "denim-archive-outdoor", title: "Denim / Archive",
    ru: {
      price: "архивная история",
      description: "Другая, более ранняя джинсовая модель baggots с тёмными молниями. Обложка художественно обработана, в галерее — исходные фотографии носки и внутреннего отделения. Это не Denim Pocket и не Denim Nomad.",
      materials: "джинсовая ткань; исходные фото из архива", size: "ракурсы, носка, детали"
    },
    en: {
      price: "from the archive",
      description: "A different, earlier baggots denim model with dark zippers. The cover is artistically edited; the gallery includes original photographs of the fit and interior. This is neither Denim Pocket nor Denim Nomad.",
      materials: "denim; original archive photography", size: "fit, angles and details"
    },
    photos: ["images/catalog-20261229/denim-archive-use.webp", "images/outdoor/denim-02.webp", "images/outdoor/denim-01.webp", "images/outdoor/denim-03.webp"]
  }
];

const labItems = [
  {
    id: "snake-bite", title: "Snake Bite",
    ru: {
      price: "прототип Goat Lab",
      description: "Экспериментальная поясная сумка с фактурой под змеиную кожу, яркими жёлтыми молниями и контрастным ремнём. Заметная, цепкая и совсем не из тех вещей, которые тихо лежат в углу. Подходит для города, прогулок и случаев, когда хочется взять с собой только нужное — но сделать это с характером.",
      materials: "текстиль с принтом под змеиную кожу, молнии, стропа и фурнитура",
      size: "размер прототипа уточняется"
    },
    en: {
      price: "Goat Lab prototype",
      description: "An experimental belt bag with a faux snake-skin texture, bright yellow zippers and a bold contrast strap. Sharp, eye-catching and absolutely not the kind of piece that quietly blends into the background. Made for city walks, everyday carry and moments when you want the essentials close — with a little attitude.",
      materials: "snake-effect printed textile, zippers, webbing and hardware",
      size: "prototype dimensions to be confirmed"
    },
    photos: ["images/catalog-20261229/snake-bite-studio.webp", "images/catalog-20261229/snake-bite-city.webp"]
  },
  {
    id: "blue-canarinho", title: "Blue Canarinho",
    ru: {
      price: "прототип Goat Lab",
      description: "Экспериментальная поясная сумка, посвящённая сборной Бразилии: синий корпус, яркий футбольный принт, чёрные молнии и настроение большого матча. Не сувенир с полки, а вещь, которая будто уже ждёт свистка и готова выйти на прогулку в стартовом составе.",
      materials: "текстиль с футбольным принтом, стропа, молнии и фурнитура",
      size: "размер прототипа уточняется"
    },
    en: {
      price: "Goat Lab prototype",
      description: "An experimental belt bag dedicated to Brazil’s national team: blue body, loud football print, black zippers and proper match-day energy. Not a shelf souvenir — more like a small starting-lineup member ready for a walk.",
      materials: "football-print textile, webbing, zippers and hardware",
      size: "prototype dimensions to be confirmed"
    },
    photos: ["images/catalog-20261229/blue-canarinho-studio.webp", "images/catalog-20261229/blue-canarinho-city.webp"]
  },
  {
    id: "swiss-shadow", title: "Swiss Shadow",
    ru: {
      price: "прототип Goat Lab",
      description: "Экспериментальная поясная сумка, посвящённая сборной Швейцарии: чёрная, сдержанная, практичная и почти подозрительно собранная. Без лишнего шума, но с тем самым характером baggots, который появляется, когда нейтральность решает выйти на поле.",
      materials: "чёрный текстиль, стропа, молнии и фурнитура",
      size: "размер прототипа уточняется"
    },
    en: {
      price: "Goat Lab prototype",
      description: "An experimental belt bag dedicated to Switzerland’s national team: black, restrained, practical and almost suspiciously composed. Quiet on the surface, but with the baggots character that appears when neutrality decides to step onto the pitch.",
      materials: "black textile, webbing, zippers and hardware",
      size: "prototype dimensions to be confirmed"
    },
    photos: ["images/catalog-20261229/swiss-shadow-studio.webp", "images/catalog-20261229/swiss-shadow-city.webp"]
  },
  {
    id: "baggie-line", title: "baggie",
    ru: {
      price: "концепт новой линейки",
      description: "baggie — будущая маленькая линейка baggots для кошелёчков, косметичек и других небольших штук, которые обычно теряются в большой сумке и делают вид, что их там не было. Идея — сохранить козлиный характер baggots, но сделать его компактнее, шаловливее и ближе к маленьким аксессуарам.",
      materials: "концепт линейки: кошельки, косметички, маленькие аксессуары",
      size: "малый формат, параметры уточняются"
    },
    en: {
      price: "new line concept",
      description: "baggie is a future small-accessories line from baggots: wallets, cosmetic pouches and other little things that usually disappear inside a bigger bag and pretend they were never there. The idea is to keep the baggots goat spirit, but make it smaller, cheekier and closer to everyday tiny carry.",
      materials: "line concept: wallets, cosmetic pouches, small accessories",
      size: "small format, details to be confirmed"
    },
    photos: ["images/baggie-logo-concept.webp"]
  }
];

const lab = labItems[0];

