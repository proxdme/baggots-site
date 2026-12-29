/* baggots — catalogue state and bilingual labels; no network or frameworks. */
(() => {
  const ru = {
    all:"Все", available:"В наличии", archived:"Архив", soon:"Скоро", lab:"Goat Lab", filters:"Фильтр каталога",
    empty:"Пока здесь нет моделей.", archiveGroup:"Уже нашли хозяина / из коллекции", soonGroup:"Скоро",
    archiveNote:"Эта сумка уже недоступна. Можно обсудить изготовление похожей.",
    soldNote:"Эта сумка уже нашла хозяина. Можно обсудить изготовление похожей.",
    soonNote:"Эта модель пока недоступна. Напиши, если хочешь узнать о её выходе.",
    prototypeNote:"Это экспериментальный образец, не готовый товар. Можно обсудить изготовление похожего.",
    conceptNote:"Это концепт. Можно обсудить идею и возможное изготовление.",
    labNote:"Можно обсудить изготовление похожего изделия.",
    gallery:"Фотографии модели", prev:"Предыдущее фото", next:"Следующее фото", zoom:"Увеличить фотографию",
    zoomTitle:"Фотография крупным планом", share:"Скопировать ссылку", shared:"Ссылка скопирована.", shareFailed:"Скопируй ссылку вручную:",
    archivedPrice:"Экземпляр недоступен", futurePrice:"Не в продаже",
    features:"Особенности", details:"Характеристики", imageNote:"Каталожные кадры обработаны с ИИ; отдельные детали могут отличаться от оригинала.", studioPhoto:"студийный кадр", cityPhoto:"городской кадр",
    status:{available:"В наличии",sold:"Уже нашла хозяина",archive:"Из коллекции",coming_soon:"Скоро",prototype:"prototype",concept:"concept"},
    cta:{available:"Хочу такую",sold:"Хочу похожую",archive:"Хочу похожую",coming_soon:"Узнать о выходе",prototype:"Обсудить прототип",concept:"Обсудить идею"}
  };
  const en = {
    all:"All", available:"Available", archived:"Archive", soon:"Coming soon", lab:"Goat Lab", filters:"Filter the collection",
    empty:"No models here yet.", archiveGroup:"Found their owners / from the collection", soonGroup:"Coming soon",
    archiveNote:"This exact piece is unavailable. Let's discuss making something similar.",
    soldNote:"This bag has found its owner. Let's discuss making something similar.",
    soonNote:"This model is not available yet. Message us to learn about its release.",
    prototypeNote:"This is an experimental piece, not an available product. Let's discuss making something similar.",
    conceptNote:"This is a concept. Let's discuss the idea and what could be made.",
    labNote:"We can discuss making something similar.",
    gallery:"Model photos", prev:"Previous photo", next:"Next photo", zoom:"Enlarge photo",
    zoomTitle:"Close-up photograph", share:"Copy model link", shared:"Link copied.", shareFailed:"Copy the link manually:",
    archivedPrice:"This piece is unavailable", futurePrice:"Not for sale",
    features:"Features", details:"Details", imageNote:"Catalogue images are AI-edited; some details may differ from the original item.", studioPhoto:"studio photo", cityPhoto:"city photo",
    status:{available:"Available",sold:"Found its owner",archive:"From the collection",coming_soon:"Coming soon",prototype:"Prototype",concept:"Concept"},
    cta:{available:"I want this one",sold:"I want something similar",archive:"I want something similar",coming_soon:"Ask about the release",prototype:"Discuss the prototype",concept:"Discuss the idea"}
  };
  window.BAGGOTS_I18N.ru.catalog = ru;
  window.BAGGOTS_I18N.en.catalog = en;
})();

const CATALOG_STATES = ["available", "sold", "archive", "coming_soon", "prototype", "concept"];
function catalogText(key) {
  return window.BAGGOTS_I18N[document.documentElement.lang === "en" ? "en" : "ru"].catalog[key];
}
function catalogState(item) {
  if (!item) return "";
  if (item.id === "denim-archive-outdoor") return "archive";
  const id = item.id.replace(/-outdoor$/, "");
  const chosen = window.BAGGOTS_CATALOG_STATUS?.[id];
  // Missing or misspelled status fails closed: never advertise an unknown item as available.
  return CATALOG_STATES.includes(chosen) ? chosen : "archive";
}
function catalogGroup(state) {
  if (state === "available") return "available";
  if (state === "sold" || state === "archive") return "archived";
  return "soon";
}
function catalogAction(item) { return catalogText("cta")[catalogState(item)] || ""; }
function catalogNote(state) {
  const keys = {sold:"soldNote",archive:"archiveNote",coming_soon:"soonNote",prototype:"prototypeNote",concept:"conceptNote"};
  return keys[state] ? catalogText(keys[state]) : "";
}
function catalogFields(item) {
  return item ? {model_id:item.id.replace(/-outdoor$/,""),model:item.title,model_status:catalogState(item)} : {model_id:"",model:"",model_status:""};
}
function catalogPhotoAlt(item, index, numbered = false) {
  const path = item.photos[index];
  const photoType = path?.match(/-(studio|city)\.webp$/)?.[1];
  if (photoType &&  /^images\/[^/]+-(?:studio|city)\.webp$/.test(path)) {
    const baseItem = item.id.endsWith("-outdoor")
      ? bags.find(bag => bag.id === item.id.replace(/-outdoor$/, "")) || item
      : item;
    return photoAlt(baseItem) + " — " + catalogText(photoType === "studio" ? "studioPhoto" : "cityPhoto");
  }
  if (path?.includes("/outdoor/") && !item.id.endsWith("-outdoor")) {
    const outdoor = item.id + "-outdoor";
    const text = photoAlt(outdoor);
    return numbered || index > 0 ? text + " — " + quickText("photo") + " " + (index + 1) : text;
  }
  return photoAlt(item,index,numbered);
}
function catalogItemUrl(item) {
  const url = new URL(location.href);
  url.searchParams.set("bag", item.id);
  url.hash = labItems.includes(item) ? "lab" : useCases.includes(item) ? "use-cases" : "bags";
  return url.href;
}
async function catalogCopy(text, host = document.body) {
  try {
    if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return true; }
  } catch {}
  const field = document.createElement("textarea");
  field.value = text;
  field.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;opacity:0";
  host.append(field);
  field.select();
  let success = false;
  try { success = document.execCommand("copy"); } catch {}
  field.remove();
  return success;
}
