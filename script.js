const optimizedImageSets = {"images/baggie-logo-concept.webp": "images/baggie-logo-concept-640w.webp 640w, images/baggie-logo-concept-1000w.webp 1000w, images/baggie-logo-concept.webp 1536w", "images/blue-canarinho-1.webp": "images/blue-canarinho-1-640w.webp 640w, images/blue-canarinho-1-1000w.webp 1000w, images/blue-canarinho-1.webp 2048w", "images/newyear-badge.webp": "images/newyear-badge-640w.webp 640w, images/newyear-badge-1000w.webp 1000w, images/newyear-badge.webp 1254w", "images/newyear-banner.webp": "images/newyear-banner-640w.webp 640w, images/newyear-banner-1000w.webp 1000w, images/newyear-banner.webp 1600w", "images/newyear-fireworks.webp": "images/newyear-fireworks-640w.webp 640w, images/newyear-fireworks-1000w.webp 1000w, images/newyear-fireworks.webp 1254w", "images/newyear-frame.webp": "images/newyear-frame-640w.webp 640w, images/newyear-frame-1000w.webp 1000w, images/newyear-frame.webp 1448w", "images/snake-bite-1.webp": "images/snake-bite-1-640w.webp 640w, images/snake-bite-1-1000w.webp 1000w, images/snake-bite-1.webp 2048w", "images/snake-bite-2.webp": "images/snake-bite-2-640w.webp 640w, images/snake-bite-2-1000w.webp 1000w, images/snake-bite-2.webp 2047w", "images/swiss-shadow-1.webp": "images/swiss-shadow-1-640w.webp 640w, images/swiss-shadow-1-1000w.webp 1000w, images/swiss-shadow-1.webp 2048w", "images/world-map-presence.webp": "images/world-map-presence-640w.webp 640w, images/world-map-presence-1000w.webp 1000w, images/world-map-presence.webp 1600w"};
const contacts = {
  vk: "https://vk.com/baggots",
  instagram: "https://www.instagram.com/baggots_shop/",
  max: "#",
  threads: "https://www.threads.com/@baggots_shop"
};

const bags = [
  {
    id: "red-zip", title: "Red Zip",
    ru: {
      status: "в наличии", price: "по запросу",
      short: "Чёрная сумка с красными молниями. Строгая, но не скучная.",
      description: "Спокойная чёрная база, яркие красные молнии и немного уличного характера. Подходит для города, прогулок и ситуаций, где карманы уже сдались. Ремень регулируется: можно носить на поясе или как кросс-боди.",
      materials: "экокожа, Oxford 600D, полипропилен, полиэстер / по факту экземпляра",
      size: "примерно 300 × 150 × 70 мм"
    },
    en: {
      status: "available", price: "on request",
      short: "Black with red zippers. Serious enough, never boring.",
      description: "A calm black base, vivid red zippers and a little street character. Built for city walks and those moments when your pockets officially resign. The adjustable strap works around the waist or crossbody.",
      materials: "eco-leather, 600D Oxford fabric, polypropylene, polyester / varies by piece",
      size: "approx. 300 × 150 × 70 mm"
    },
    photos: ["images/red-zip-1.webp", "images/red-zip-2.svg", "images/red-zip-3.svg", "images/red-zip-4.svg", "images/red-zip-5.svg"]
  },
  {
    id: "kfc-goat", title: "KFC Goat",
    ru: {
      status: "в наличии", price: "по запросу",
      short: "Бежевая сумка с красным принтом. Вещь, которая сама начинает разговор.",
      description: "Сумка с заметным красным принтом и мягкой бежевой базой. Немного рекламы, немного иронии, много характера. Основное отделение закрывается на молнию, есть внешний карман для мелочей.",
      materials: "экокожа, Oxford 600D, полипропилен, полиэстер / по факту экземпляра",
      size: "примерно 300 × 150 × 70 мм"
    },
    en: {
      status: "available", price: "on request",
      short: "Beige with a red print. The kind of bag that starts conversations by itself.",
      description: "A bold red print on a soft beige base: part advertising relic, part joke, all character. The main compartment closes with a zipper, with an outer pocket for smaller essentials.",
      materials: "eco-leather, 600D Oxford fabric, polypropylene, polyester / varies by piece",
      size: "approx. 300 × 150 × 70 mm"
    },
    photos: ["images/kfc-goat-1.webp", "images/kfc-goat-2.svg", "images/kfc-goat-3.svg", "images/kfc-goat-4.svg", "images/kfc-goat-5.svg"]
  },
  {
    id: "mystic-pocket", title: "Mystic Pocket",
    ru: {
      status: "в наличии", price: "по запросу",
      short: "Чёрная сумка с символами: немного эзотерики, немного улицы.",
      description: "Принт с символами, чёрная база и спокойная форма. Для тех, кто любит детали, которые можно рассматривать дольше трёх секунд.",
      materials: "экокожа, Oxford 600D, полипропилен, полиэстер / по факту экземпляра",
      size: "примерно 300 × 150 × 70 мм"
    },
    en: {
      status: "available", price: "on request",
      short: "Black symbols, quiet shape: a little mysticism, a little street.",
      description: "Symbolic print, black base and a clean shape. Made for people who enjoy details worth staring at for more than three seconds.",
      materials: "eco-leather, 600D Oxford fabric, polypropylene, polyester / varies by piece",
      size: "approx. 300 × 150 × 70 mm"
    },
    photos: ["images/mystic-pocket-1.webp", "images/mystic-pocket-2.svg", "images/mystic-pocket-3.svg", "images/mystic-pocket-4.svg", "images/mystic-pocket-5.svg"]
  },
  {
    id: "yellow-line", title: "Yellow Line",
    ru: {
      status: "в наличии", price: "по запросу",
      short: "Чёрная сумка с жёлтыми молниями. Простая форма, яркий акцент.",
      description: "Чёрная основа и жёлтые молнии — понятная городская сумка, но с заметным настроением. Без лишнего шума, но не без шалости.",
      materials: "экокожа, Oxford 600D, полипропилен, полиэстер / по факту экземпляра",
      size: "примерно 300 × 150 × 70 мм"
    },
    en: {
      status: "available", price: "on request",
      short: "Black bag, yellow zippers. Simple shape, loud detail.",
      description: "A black base with yellow zippers: an easy city bag with a visible mood. No unnecessary noise, but definitely not completely innocent.",
      materials: "eco-leather, 600D Oxford fabric, polypropylene, polyester / varies by piece",
      size: "approx. 300 × 150 × 70 mm"
    },
    photos: ["images/yellow-line-1.webp", "images/yellow-line-2.svg", "images/yellow-line-3.svg", "images/yellow-line-4.svg", "images/yellow-line-5.svg"]
  },
  {
    id: "london-mess", title: "London Mess",
    ru: {
      status: "в наличии", price: "по запросу",
      short: "Британские флаги, газетный хаос и лёгкое чувство приключения.",
      description: "Сумка с британскими флагами и газетным принтом. Очень в духе «я вышел за хлебом и случайно стал заметным».",
      materials: "экокожа, Oxford 600D, полипропилен, полиэстер / по факту экземпляра",
      size: "примерно 300 × 150 × 70 мм"
    },
    en: {
      status: "available", price: "on request",
      short: "British flags, newspaper chaos and a mild urge to go somewhere.",
      description: "British flags and newspaper print, with strong “I only went out for bread and somehow became the main character” energy.",
      materials: "eco-leather, 600D Oxford fabric, polypropylene, polyester / varies by piece",
      size: "approx. 300 × 150 × 70 mm"
    },
    photos: ["images/london-mess-1.webp", "images/london-mess-2.svg", "images/london-mess-3.svg", "images/london-mess-4.svg", "images/london-mess-5.svg"]
  },
  {
    id: "craft-one", title: "Craft One",
    ru: {
      status: "в наличии", price: "по запросу",
      short: "Крафтовая коричневая фактура. Спокойная, тёплая, немного походная.",
      description: "Коричневая крафтовая фактура, тёплый оттенок и спокойный вид. Сумка будто уже была в маленьком приключении и не против ещё одного.",
      materials: "экокожа, Oxford 600D, полипропилен, полиэстер / по факту экземпляра",
      size: "примерно 300 × 150 × 70 мм"
    },
    en: {
      status: "available", price: "on request",
      short: "Warm brown craft texture. Calm, cosy and slightly outdoorsy.",
      description: "Brown craft texture, warm tone and a relaxed look. It feels as if this bag has already survived one small adventure and would happily accept another.",
      materials: "eco-leather, 600D Oxford fabric, polypropylene, polyester / varies by piece",
      size: "approx. 300 × 150 × 70 mm"
    },
    photos: ["images/craft-one-1.webp", "images/craft-one-2.svg", "images/craft-one-3.svg", "images/craft-one-4.svg", "images/craft-one-5.svg"]
  },
  {
    id: "coffee-run", title: "Coffee Run",
    ru: {
      status: "в наличии", price: "по запросу",
      short: "Сумка из кофейной упаковки. Upcycling без занудства.",
      description: "Глянцевый кофейный принт, красный ремень и история материала, которому дали вторую жизнь. Подойдёт тем, кто любит вещи с прошлым и будущим.",
      materials: "экокожа, Oxford 600D, полипропилен, полиэстер / по факту экземпляра",
      size: "примерно 300 × 150 × 70 мм"
    },
    en: {
      status: "available", price: "on request",
      short: "A bag made from coffee packaging. Upcycling without the lecture.",
      description: "Glossy coffee print, red strap and a material with both a past and a future. For people who like their objects to arrive with a story.",
      materials: "eco-leather, 600D Oxford fabric, polypropylene, polyester / varies by piece",
      size: "approx. 300 × 150 × 70 mm"
    },
    photos: ["images/coffee-run-1.webp", "images/coffee-run-2.svg", "images/coffee-run-3.svg", "images/coffee-run-4.svg", "images/coffee-run-5.svg"]
  },
  {
    id: "denim-pocket", title: "Denim Pocket",
    ru: {
      status: "в наличии", price: "по запросу",
      short: "Джинсовая сумка с внешним карманом. Дружелюбная, но с характером.",
      description: "Деним, жёлтые молнии и внешний карман. Самая понятная из компании, но козлик всё равно где-то рядом.",
      materials: "экокожа, Oxford 600D, полипропилен, полиэстер / по факту экземпляра",
      size: "примерно 300 × 150 × 70 мм"
    },
    en: {
      status: "available", price: "on request",
      short: "Denim with an outer pocket. Friendly, but not without opinions.",
      description: "Denim, yellow zippers and an outer pocket. Probably the most straightforward member of the group — although the goat is still nearby.",
      materials: "eco-leather, 600D Oxford fabric, polypropylene, polyester / varies by piece",
      size: "approx. 300 × 150 × 70 mm"
    },
    photos: ["images/denim-pocket-1.webp", "images/denim-pocket-2.svg", "images/denim-pocket-3.svg", "images/denim-pocket-4.svg", "images/denim-pocket-5.svg"]
  }
];

const useCases = [
  {
    id: "london-mess-outdoor", title: "London Mess",
    ru: {
      status: "пример использования", price: "не товарная карточка",
      description: "London Mess в реальной носке: в руках, кросс-боди, со спины и внутри. Здесь видно масштаб, посадку и то, как сумка ведёт себя не на белом фоне, а в жизни.",
      materials: "живые фото London Mess", size: "ракурсы, носка, детали"
    },
    en: {
      status: "in action", price: "not a product listing",
      description: "London Mess in real use: carried by hand, crossbody, from the back and inside. A proper look at scale, fit and how the bag behaves away from the white studio background.",
      materials: "real-life London Mess photos", size: "fit, angles and details"
    },
    photos: ["images/outdoor/british-01.webp", "images/outdoor/british-02.webp", "images/outdoor/british-03.webp", "images/outdoor/british-04.webp", "images/outdoor/british-05.webp"]
  },
  {
    id: "denim-pocket-outdoor", title: "Denim Pocket",
    ru: {
      status: "пример использования", price: "не товарная карточка",
      description: "Denim Pocket в живой носке: крупный план, посадка на корпусе, детали и полезный объём. Спокойная джинсовая версия без лишнего шума, но со своим характером.",
      materials: "живые фото Denim Pocket", size: "ракурсы, носка, детали"
    },
    en: {
      status: "in action", price: "not a product listing",
      description: "Denim Pocket in real life: close-ups, on-body fit, details and useful capacity. A quiet denim version with no unnecessary noise and plenty of personality.",
      materials: "real-life Denim Pocket photos", size: "fit, angles and details"
    },
    photos: ["images/outdoor/denim-01.webp", "images/outdoor/denim-02.webp", "images/outdoor/inside-01.webp"]
  }
];

const labItems = [
  {
    id: "snake-bite", title: "Snake Bite",
    ru: {
      status: "prototype",
      price: "прототип Goat Lab",
      description: "Экспериментальная поясная сумка с фактурой под змеиную кожу, яркими жёлтыми молниями и контрастным ремнём. Заметная, цепкая и совсем не из тех вещей, которые тихо лежат в углу. Подходит для города, прогулок и случаев, когда хочется взять с собой только нужное — но сделать это с характером.",
      materials: "текстиль с принтом под змеиную кожу, молнии, стропа и фурнитура",
      size: "размер прототипа уточняется"
    },
    en: {
      status: "prototype",
      price: "Goat Lab prototype",
      description: "An experimental belt bag with a faux snake-skin texture, bright yellow zippers and a bold contrast strap. Sharp, eye-catching and absolutely not the kind of piece that quietly blends into the background. Made for city walks, everyday carry and moments when you want the essentials close — with a little attitude.",
      materials: "snake-effect printed textile, zippers, webbing and hardware",
      size: "prototype dimensions to be confirmed"
    },
    photos: ["images/snake-bite-1.webp", "images/snake-bite-2.webp"]
  },
  {
    id: "blue-canarinho", title: "Blue Canarinho",
    ru: {
      status: "prototype",
      price: "прототип Goat Lab",
      description: "Экспериментальная поясная сумка, посвящённая сборной Бразилии: синий корпус, яркий футбольный принт, чёрные молнии и настроение большого матча. Не сувенир с полки, а вещь, которая будто уже ждёт свистка и готова выйти на прогулку в стартовом составе.",
      materials: "текстиль с футбольным принтом, стропа, молнии и фурнитура",
      size: "размер прототипа уточняется"
    },
    en: {
      status: "prototype",
      price: "Goat Lab prototype",
      description: "An experimental belt bag dedicated to Brazil’s national team: blue body, loud football print, black zippers and proper match-day energy. Not a shelf souvenir — more like a small starting-lineup member ready for a walk.",
      materials: "football-print textile, webbing, zippers and hardware",
      size: "prototype dimensions to be confirmed"
    },
    photos: ["images/blue-canarinho-1.webp"]
  },
  {
    id: "swiss-shadow", title: "Swiss Shadow",
    ru: {
      status: "prototype",
      price: "прототип Goat Lab",
      description: "Экспериментальная поясная сумка, посвящённая сборной Швейцарии: чёрная, сдержанная, практичная и почти подозрительно собранная. Без лишнего шума, но с тем самым характером baggots, который появляется, когда нейтральность решает выйти на поле.",
      materials: "чёрный текстиль, стропа, молнии и фурнитура",
      size: "размер прототипа уточняется"
    },
    en: {
      status: "prototype",
      price: "Goat Lab prototype",
      description: "An experimental belt bag dedicated to Switzerland’s national team: black, restrained, practical and almost suspiciously composed. Quiet on the surface, but with the baggots character that appears when neutrality decides to step onto the pitch.",
      materials: "black textile, webbing, zippers and hardware",
      size: "prototype dimensions to be confirmed"
    },
    photos: ["images/swiss-shadow-1.webp"]
  },
  {
    id: "baggie-line", title: "baggie",
    ru: {
      status: "concept",
      price: "концепт новой линейки",
      description: "baggie — будущая маленькая линейка baggots для кошелёчков, косметичек и других небольших штук, которые обычно теряются в большой сумке и делают вид, что их там не было. Идея — сохранить козлиный характер baggots, но сделать его компактнее, шаловливее и ближе к маленьким аксессуарам.",
      materials: "концепт линейки: кошельки, косметички, маленькие аксессуары",
      size: "малый формат, параметры уточняются"
    },
    en: {
      status: "concept",
      price: "new line concept",
      description: "baggie is a future small-accessories line from baggots: wallets, cosmetic pouches and other little things that usually disappear inside a bigger bag and pretend they were never there. The idea is to keep the baggots goat spirit, but make it smaller, cheekier and closer to everyday tiny carry.",
      materials: "line concept: wallets, cosmetic pouches, small accessories",
      size: "small format, details to be confirmed"
    },
    photos: ["images/baggie-logo-concept.webp"]
  }
];

const lab = labItems[0];

let currentLanguage = "ru";
let currentOpenItem = null;
let currentPhotoIndex = 0;
let modalReturnFocus = null;
let previousModalOverflow = "";
let heroCurrentItem = bags[0];
let heroCurrentPhotoIndex = 0;

const bagsGrid = document.querySelector("#bagsGrid");
const modal = document.querySelector("#bagModal");
const closeModal = document.querySelector("#closeModal");
const modalTitle = document.querySelector("#modalTitle");
const modalStatus = document.querySelector("#modalStatus");
const modalDescription = document.querySelector("#modalDescription");
const modalPrice = document.querySelector("#modalPrice");
const modalMaterials = document.querySelector("#modalMaterials");
const modalSize = document.querySelector("#modalSize");
const modalMainPhoto = document.querySelector("#modalMainPhoto");
const modalThumbs = document.querySelector("#modalThumbs");
const heroCarouselImage = document.querySelector("#heroCarouselImage");
const metaDescription = document.querySelector("#metaDescription");

function getNested(object, path) {
  return path.split(".").reduce((value, key) => value?.[key], object);
}

function detectInitialLanguage() {
  let saved;
  try { saved = localStorage.getItem("baggots-language"); } catch {}
  if (saved === "ru" || saved === "en") return saved;
  const browserLanguage = (navigator.language || "en").toLowerCase();
  return browserLanguage.startsWith("ru") ? "ru" : "en";
}

function translatedItem(item) {
  return { ...item, ...(item[currentLanguage] || item.ru || {}) };
}

function applyStaticTranslations() {
  const dictionary = window.BAGGOTS_I18N[currentLanguage];

  document.documentElement.lang = currentLanguage;
  document.body.dataset.lang = currentLanguage;
  document.title = dictionary.meta.title;
  if (metaDescription) metaDescription.setAttribute("content", dictionary.meta.description);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = getNested(dictionary, element.dataset.i18n);
    if (typeof value === "string") element.textContent = value;
  });

  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const value = getNested(dictionary, element.dataset.i18nHtml);
    if (typeof value === "string") element.innerHTML = value;
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const value = getNested(dictionary, element.dataset.i18nAria);
    if (typeof value === "string") element.setAttribute("aria-label", value);
  });

  document.querySelectorAll(".language-button").forEach((button) => {
    const isActive = button.dataset.language === currentLanguage;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  document.querySelectorAll("[data-lang-card]").forEach((card) => {
    card.hidden = card.dataset.langCard !== currentLanguage;
  });
  document.querySelectorAll("[data-photo-item]").forEach((img) => {
    img.alt = photoAlt(img.dataset.photoItem);
  });
  document.querySelector('[data-use-case-id="london-mess-outdoor"]')?.setAttribute("aria-label", dictionary.quick.useLondon);
  document.querySelector('[data-use-case-id="denim-pocket-outdoor"]')?.setAttribute("aria-label", dictionary.quick.useDenim);
}

function renderCards() {
  if (!bagsGrid) return;
  const dictionary = window.BAGGOTS_I18N[currentLanguage];

  const bagCards = bags.map((bag) => {
    const item = translatedItem(bag);
    return `
      <article class="bag-card" data-bag-id="${bag.id}" tabindex="0" aria-label="${dictionary.modal.openCard} ${bag.title}">
        <div class="bag-photo"><img src="${bag.photos[0]}" alt="${photoAlt(bag)}" loading="lazy" decoding="async" /></div>
        <div class="bag-info">
          <div class="bag-row">
            <h3>${bag.title}</h3>
            <span class="status">${item.status}</span>
          </div>
          <p>${item.short}</p>
          <div class="bag-cta-row">
            <button type="button" class="btn primary" data-contact-source="card" data-model-id="${bag.id}" aria-label="${dictionary.quick.wantModel}${bag.title}">${dictionary.quick.want}</button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  const repairCard = `
    <article class="bag-card bag-card--repair" aria-label="${dictionary.repair.label}">
      <div class="repair-banner">
        <span>${dictionary.repair.badge}</span>
        <h3>${dictionary.repair.title}</h3>
        <p>${dictionary.repair.text}</p>
      </div>
    </article>
  `;

  bagsGrid.innerHTML = bagCards + repairCard;
}

function setModalPhoto(itemSource, index) {
  currentPhotoIndex = index;
  const src = itemSource.photos[index];
  modalMainPhoto.removeAttribute("srcset");
  modalMainPhoto.removeAttribute("sizes");
  if (optimizedImageSets[src]) {
    modalMainPhoto.sizes = "(max-width: 900px) 90vw, 520px";
    modalMainPhoto.srcset = optimizedImageSets[src];
  }
  modalMainPhoto.src = src;
  modalMainPhoto.alt = photoAlt(itemSource, index, true);
}

function populateModal(itemSource, index = 0) {
  const item = translatedItem(itemSource);
  const dictionary = window.BAGGOTS_I18N[currentLanguage];

  modalTitle.textContent = itemSource.title;
  modalStatus.textContent = item.status;
  modalDescription.textContent = item.description;
  modalPrice.textContent = item.price;
  modalMaterials.textContent = item.materials;
  modalSize.textContent = item.size;
  setModalPhoto(itemSource, index);
  const cta = document.getElementById("modalContact");
  const kind = labItems.includes(itemSource) ? (itemSource.id === "baggie-line" ? "concept" : "discuss") : "want";
  cta.textContent = dictionary.quick[kind];
  cta.setAttribute("aria-label", `${dictionary.quick[kind]}: ${itemSource.title}`);

  modalThumbs.innerHTML = itemSource.photos.map((photo, index) => `
    <button class="thumb ${index === currentPhotoIndex ? "active" : ""}" type="button" data-photo-index="${index}" aria-pressed="${index === currentPhotoIndex}" aria-label="${dictionary.modal.photo} ${index + 1}">
      <img src="${photo}" ${optimizedImageSets[photo] ? `srcset="${optimizedImageSets[photo]}" sizes="100px"` : ""} alt="${photoAlt(itemSource, index, true)}" loading="lazy" decoding="async" />
    </button>
  `).join("");
}

function openBag(itemSource, opener) {
  if (!modal || modal.classList.contains("open")) return;
  modalReturnFocus = opener || document.activeElement;
  previousModalOverflow = document.body.style.overflow;
  currentOpenItem = itemSource;
  populateModal(itemSource);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.body.classList.add("bag-modal-open");
  closeModal.focus({preventScroll: true});
  baggotsTrack("baggots_product_view", {model_id: itemSource.id, model: itemSource.title, source: labItems.includes(itemSource) ? "lab" : useCases.includes(itemSource) ? "use_cases" : "catalog"});
}

function hideModal() {
  if (!modal?.classList.contains("open") || contactDialog.open) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = previousModalOverflow;
  document.body.classList.remove("bag-modal-open");
  currentOpenItem = null;
  if (modalReturnFocus?.isConnected) modalReturnFocus.focus({preventScroll: true});
  modalReturnFocus = null;
}

function setLanguage(language, save = true) {
  const previous = currentLanguage;
  currentLanguage = language === "ru" ? "ru" : "en";
  if (save) {
    try { localStorage.setItem("baggots-language", currentLanguage); } catch {}
  }

  applyStaticTranslations();
  renderCards();

  if (currentOpenItem && modal?.classList.contains("open")) {
    populateModal(currentOpenItem, currentPhotoIndex);
  }

  if (heroCarouselImage) {
    heroCarouselImage.alt = photoAlt(heroCurrentItem, heroCurrentPhotoIndex);
  }
  if (save && previous !== currentLanguage) baggotsTrack("baggots_language_change", {previous_language: previous});
}

function startHeroCarousel() {
  if (!heroCarouselImage) return;
  const gallery = [
    ...bags.map((bag) => ({ src: bag.photos[0], item: bag, index: 0 })),
    ...labItems.flatMap((item) => item.photos.map((photo, index) => ({ src: photo, item, index })))
  ];
  let current = 0;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let heroVisible = true;
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => { heroVisible = entry.isIntersecting; });
    observer.observe(heroCarouselImage);
  }

  setInterval(() => {
    if (!heroVisible || document.hidden) return;
    current = (current + 1) % gallery.length;
    heroCarouselImage.classList.add("is-fading");
    setTimeout(() => {
      const nextSrc = gallery[current].src;
      heroCarouselImage.removeAttribute("srcset");
      heroCarouselImage.removeAttribute("sizes");
      if (optimizedImageSets[nextSrc]) {
        heroCarouselImage.sizes = "(max-width: 760px) 90vw, 550px";
        heroCarouselImage.srcset = optimizedImageSets[nextSrc];
      }
      heroCarouselImage.src = nextSrc;
      heroCurrentItem = gallery[current].item;
      heroCurrentPhotoIndex = gallery[current].index;
      heroCarouselImage.alt = photoAlt(heroCurrentItem, heroCurrentPhotoIndex);
      heroCarouselImage.classList.remove("is-fading");
    }, 220);
  }, 3200);
}

document.querySelectorAll(".language-button").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

if (bagsGrid) {
  bagsGrid.addEventListener("click", (event) => {
    if (event.target.closest("button")) return;
    const card = event.target.closest("[data-bag-id]");
    if (!card) return;
    const bag = bags.find((item) => item.id === card.dataset.bagId);
    if (bag) openBag(bag, card);
  });

  bagsGrid.addEventListener("keydown", (event) => {
    if (event.target.closest("button")) return;
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest("[data-bag-id]");
    if (!card) return;
    event.preventDefault();
    const bag = bags.find((item) => item.id === card.dataset.bagId);
    if (bag) openBag(bag, card);
  });
}

document.querySelectorAll("[data-use-case-id]").forEach((card) => {
  card.addEventListener("click", () => {
    const item = useCases.find((useCase) => useCase.id === card.dataset.useCaseId);
    if (item) openBag(item, card);
  });

  card.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    const item = useCases.find((useCase) => useCase.id === card.dataset.useCaseId);
    if (item) openBag(item, card);
  });
});

document.querySelectorAll("[data-lab-id]").forEach((card) => {
  const openLabItem = () => {
    const item = labItems.find((labItem) => labItem.id === card.dataset.labId);
    if (item) openBag(item, card);
  };

  card.addEventListener("click", openLabItem);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLabItem();
    }
  });
});

if (closeModal) closeModal.addEventListener("click", hideModal);

if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) hideModal();
  });
}

if (modalThumbs) {
  modalThumbs.addEventListener("click", (event) => {
    const thumb = event.target.closest(".thumb");
    if (!thumb) return;
    if (!currentOpenItem) return;
    setModalPhoto(currentOpenItem, Number(thumb.dataset.photoIndex));
    modalThumbs.querySelectorAll(".thumb").forEach((item) => {
      const active = item === thumb;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
  });
}

document.addEventListener("keydown", (event) => {
  if (contactDialog.open || !modal?.classList.contains("open")) return;
  if (event.key === "Escape") hideModal();
  if (event.key === "Tab") {
    const controls = [...modal.querySelectorAll("button:not([disabled]), a[href]")].filter(el => el.getClientRects().length);
    const first = controls[0], last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});



// Soft reveal animations on scroll. No external libraries.
document.documentElement.classList.remove("no-js");

const revealElements = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.01,
    rootMargin: "0px 0px -8% 0px"
  });

  revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index * 45, 220)}ms`;
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}


setLanguage(detectInitialLanguage(), false);
startHeroCarousel();

// Seasonal artwork accessibility labels.
(function () {
  const update = () => document.querySelectorAll("[data-newyear-alt]").forEach(img => { img.alt = document.documentElement.lang === "en" ? "baggots — Happy New Year 2027" : "baggots — С Новым годом 2027"; });
  update();
  new MutationObserver(update).observe(document.documentElement, {attributes:true, attributeFilter:["lang"]});
})();
