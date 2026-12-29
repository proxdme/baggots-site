/* baggots — contact flow, accessibility, navigation and analytics hooks. */
(() => {
  const ru = {
    want: "Хочу такую", discuss: "Обсудить прототип", concept: "Обсудить концепт", contactCta: "Написать",
    choose: "Куда написать?", chooseText: "Выбери удобную соцсеть. Обсудим вариант.",
    copy: "Копировать название", copied: "Название скопировано.", copyFailed: "Не удалось скопировать. Название можно выделить вручную.",
    socials: "Социальные сети", top: "Наверх", wantModel: "Хочу такую: ", photo: "фото",
    useLondon: "Открыть примеры использования London Mess", useDenim: "Открыть примеры использования Denim Pocket", useArchive: "Открыть архивную модель Denim"
  };
  const en = {
    want: "I want this one", discuss: "Discuss the prototype", concept: "Discuss the concept", contactCta: "Message us",
    choose: "Where shall we chat?", chooseText: "Choose your preferred social network. Let's discuss your bag.",
    copy: "Copy model name", copied: "Model name copied.", copyFailed: "Could not copy. You can select the name manually.",
    socials: "Social networks", top: "Back to top", wantModel: "I want this one: ", photo: "photo",
    useLondon: "View London Mess in action", useDenim: "View Denim Pocket in action", useArchive: "View the archive denim model"
  };
  Object.assign(window.BAGGOTS_I18N.ru, {quick: ru});
  Object.assign(window.BAGGOTS_I18N.en, {quick: en});
  Object.assign(window.BAGGOTS_I18N.ru.contacts, {text: "Пиши, обсудим вариант. Выбери удобную соцсеть — и расскажи, какая сумка приглянулась."});
  Object.assign(window.BAGGOTS_I18N.en.contacts, {text: "Say hello and let's talk. Choose a social network and tell us which bag caught your eye."});
})();

const photoDescriptions = {
  "red-zip": ["Чёрная поясная сумка baggots Red Zip с красными молниями", "Black baggots Red Zip belt bag with red zippers"],
  "kfc-goat": ["Бежевая поясная сумка baggots KFC Goat с красным принтом", "Beige baggots KFC Goat belt bag with a red print"],
  "mystic-pocket": ["Чёрная поясная сумка baggots Mystic Pocket с символами", "Black baggots Mystic Pocket belt bag with symbolic print"],
  "yellow-line": ["Чёрная поясная сумка baggots Yellow Line с жёлтыми молниями", "Black baggots Yellow Line belt bag with yellow zippers"],
  "london-mess": ["Поясная сумка baggots London Mess с британскими флагами и газетным принтом", "baggots London Mess belt bag with British flags and newspaper print"],
  "craft-one": ["Коричневая поясная сумка baggots Craft One с крафтовой фактурой", "Brown baggots Craft One belt bag with a craft texture"],
  "coffee-run": ["Поясная сумка baggots Coffee Run из кофейной упаковки", "baggots Coffee Run belt bag made from coffee packaging"],
  "denim-pocket": ["Джинсовая поясная сумка baggots Denim Pocket с внешним карманом", "Denim baggots Denim Pocket belt bag with an outer pocket"],
  "denim-nomad": ["Джинсовая сумка baggots Denim Nomad с ярким геометрическим ремнём", "Denim baggots Denim Nomad bag with a colourful geometric strap"],
  "london-mess-outdoor": ["Поясная сумка baggots London Mess в реальной носке", "baggots London Mess belt bag in real-life use"],
  "denim-pocket-outdoor": ["ИИ-визуализация носки Denim Pocket с жёлтыми молниями", "AI on-body visualization of Denim Pocket with yellow zippers"],
  "denim-archive-outdoor": ["Архивная джинсовая сумка baggots с тёмными молниями", "Archive denim baggots bag with dark zippers"],
  "snake-bite": ["Прототип baggots Snake Bite с фактурой под змеиную кожу и жёлтыми молниями", "baggots Snake Bite prototype with snake-effect texture and yellow zippers"],
  "blue-canarinho": ["Синий прототип baggots Blue Canarinho с футбольным принтом", "Blue baggots Blue Canarinho prototype with football print"],
  "swiss-shadow": ["Чёрный прототип поясной сумки baggots Swiss Shadow", "Black baggots Swiss Shadow belt bag prototype"],
  "baggie-line": ["baggie — концепт логотипа линейки аксессуаров", "baggie — accessories line logo concept"]
};
function photoAlt(item, index = 0, number = false) {
  const en = document.documentElement.lang === "en";
  const id = typeof item === "string" ? item : item.id;
  const desc = photoDescriptions[id]?.[en ? 1 : 0] || (typeof item === "string" ? "baggots" : item.title);
  return number || index > 0 ? `${desc} — ${en ? "photo" : "фото"} ${index + 1}` : desc;
}

function quickText(key) {
  return window.BAGGOTS_I18N[document.documentElement.lang === "en" ? "en" : "ru"].quick[key];
}

/* Local queue only: no external analytics scripts, cookies, or network requests. */
window.dataLayer = window.dataLayer || [];
function baggotsTrack(event, fields = {}) {
  const data = {event, language: document.documentElement.lang, ...fields};
  if (typeof window.dataLayer.push === "function") window.dataLayer.push(data);
  document.dispatchEvent(new CustomEvent("baggots:analytics", {detail: data}));
}

const contactDialog = document.getElementById("contactDialog");
let contactContext = null;
let contactReturnFocus = null;
let previousContactOverflow = "";

function openContactChooser(item, source, trigger) {
  if (contactDialog.open) return;
  const modelId = item?.id?.replace(/-outdoor$/, "") || "";
  const title = item?.title || "";
  contactContext = {model_id: modelId, model: title, source, model_status: catalogState(item)};
  const note = item ? catalogNote(catalogState(item)) : "";
  document.getElementById("contactDialogText").textContent = note || quickText("chooseText");
  contactReturnFocus = trigger;
  document.getElementById("contactModelRow").hidden = !title;
  document.getElementById("contactModel").textContent = title;
  document.getElementById("contactCopyStatus").textContent = "";
  previousContactOverflow = document.body.style.overflow;
  contactDialog.showModal();
  document.body.style.overflow = "hidden";
  document.body.classList.add("contact-dialog-open");
  baggotsTrack("baggots_contact_open", contactContext);
}

function closeContactChooser() {
  if (contactDialog.open) contactDialog.close();
}

function networkFromLink(link) {
  if (link.dataset.social) return link.dataset.social;
  const host = new URL(link.href, location.href).hostname;
  if (host === "vk.com") return "vk";
  if (host === "www.instagram.com" || host === "instagram.com") return "instagram";
  if (host === "www.threads.com" || host === "threads.com") return "threads";
  return "";
}

document.addEventListener("DOMContentLoaded", () => {
  const copy = document.getElementById("copyContactModel");
  const status = document.getElementById("contactCopyStatus");

  document.getElementById("closeContactDialog").addEventListener("click", closeContactChooser);
  contactDialog.addEventListener("click", event => {
    if (event.target !== contactDialog) return;
    const rect = contactDialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeContactChooser();
  });
  contactDialog.addEventListener("close", () => {
    document.body.classList.remove("contact-dialog-open");
    document.body.style.overflow = previousContactOverflow;
    contactContext = null;
    if (contactReturnFocus?.isConnected) contactReturnFocus.focus({preventScroll: true});
    contactReturnFocus = null;
  });

  copy.addEventListener("click", async () => {
    const context = contactContext;
    const title = context?.model;
    if (!title) return;
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(title);
        copied = true;
      }
    } catch {}
    if (!copied && contactContext === context && contactDialog.open) {
      const field = document.createElement("textarea");
      field.value = title;
      field.style.cssText = "position:absolute;left:0;top:0;width:1px;height:1px;opacity:0";
      contactDialog.append(field);
      field.select();
      try { copied = document.execCommand("copy"); } catch {}
      field.remove();
      copy.focus({preventScroll: true});
    }
    if (contactContext === context && contactDialog.open) status.textContent = quickText(copied ? "copied" : "copyFailed");
    if (copied) baggotsTrack("baggots_model_copy", context);
  });

  document.addEventListener("click", event => {
    const trigger = event.target.closest("button[data-contact-source]");
    if (trigger) {
      const source = trigger.dataset.contactSource;
      const item = source === "card" ? bags.find(b => b.id === trigger.dataset.modelId)
        : source === "product_modal" ? currentOpenItem : null;
      if (source !== "contact" && !item) return;
      baggotsTrack("baggots_cta_click", {source, ...catalogFields(item)});
      openContactChooser(item, source, trigger);
      return;
    }
    const link = event.target.closest("a[href]");
    if (!link || link.getAttribute("aria-disabled") === "true") return;
    const network = networkFromLink(link);
    if (network) {
      const source = link.dataset.contactSource || (link.closest(".nav-links") ? "menu" : "hero");
      baggotsTrack("baggots_social_click", {
        source: source === "chooser" ? contactContext?.source || source : source,
        via: source, network, model_id: source === "chooser" ? contactContext?.model_id || "" : "",
        model: source === "chooser" ? contactContext?.model || "" : "",
        model_status: source === "chooser" ? contactContext?.model_status || "" : ""
      });
      if (source === "chooser") closeContactChooser();
      return;
    }
    const href = link.getAttribute("href");
    if (!href.startsWith("#") || href.length < 2) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    target.classList.add("is-visible");
    baggotsTrack("baggots_navigation_click", {section: target.id, source: link.closest(".nav-links") ? "menu" : "page"});
  });
  initQuickNavigation();
});

function initQuickNavigation() {
  const header = document.querySelector(".topbar");
  const nav = header.querySelector(".nav-links");
  const back = document.getElementById("backToTop");
  const links = [...nav.querySelectorAll('a[href^="#"]')].map(link => ({link, section: document.getElementById(link.hash.slice(1))})).filter(x => x.section);
  links.sort((a, b) => a.section.compareDocumentPosition(b.section) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
  let frame = 0;
  let activeSection = null;
  let headerHeight = 0;

  function updateHeader() {
    headerHeight = Math.ceil(header.getBoundingClientRect().height);
    document.documentElement.style.setProperty("--header-offset", `${headerHeight + 12}px`);
    queue();
  }
  function update() {
    frame = 0;
    const line = headerHeight + 44;
    let active = null;
    for (const pair of links) {
      if (pair.section.getBoundingClientRect().top <= line) active = pair;
    }
    const contact = links.find(pair => pair.section.id === "contacts");
    if (contact && contact.section.getBoundingClientRect().top < innerHeight && scrollY + innerHeight >= document.documentElement.scrollHeight - 4) active = contact;
    if (activeSection !== active?.section.id || links.some(pair => pair.link.hasAttribute("aria-current") !== (pair === active))) {
      links.forEach(pair => {
        if (pair === active) pair.link.setAttribute("aria-current", "location");
        else pair.link.removeAttribute("aria-current");
      });
      activeSection = active?.section.id;
    }
    back.hidden = scrollY < 900;
  }
  function queue() { if (!frame) frame = requestAnimationFrame(update); }
  if ("ResizeObserver" in window) new ResizeObserver(updateHeader).observe(header);
  window.addEventListener("scroll", queue, {passive: true});
  window.addEventListener("resize", updateHeader, {passive: true});
  window.addEventListener("hashchange", () => {
    document.getElementById(location.hash.slice(1))?.classList.add("is-visible");
    queue();
  });
  back.addEventListener("click", () => {
    baggotsTrack("baggots_back_to_top", {});
    // Do not leave an obsolete section hash after returning to the top.
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    window.scrollTo({top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
    header.querySelector(".brand").focus({preventScroll: true});
  });
  updateHeader();
  document.getElementById(location.hash.slice(1))?.classList.add("is-visible");
  update();
  // Deep links loaded before the measured header height is available.
  if (location.hash) requestAnimationFrame(() => {
    const section = document.getElementById(location.hash.slice(1));
    if (section) section.scrollIntoView({block: "start", behavior: "instant"});
  });
}
