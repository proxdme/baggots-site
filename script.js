const optimizedImageSets = {"images/baggie-logo-concept.webp": "images/baggie-logo-concept-640w.webp 640w, images/baggie-logo-concept-1000w.webp 1000w, images/baggie-logo-concept.webp 1536w", "images/blue-canarinho-1.webp": "images/blue-canarinho-1-640w.webp 640w, images/blue-canarinho-1-1000w.webp 1000w, images/blue-canarinho-1.webp 2048w", "images/newyear-badge.webp": "images/newyear-badge-640w.webp 640w, images/newyear-badge-1000w.webp 1000w, images/newyear-badge.webp 1254w", "images/newyear-banner.webp": "images/newyear-banner-640w.webp 640w, images/newyear-banner-1000w.webp 1000w, images/newyear-banner.webp 1600w", "images/newyear-fireworks.webp": "images/newyear-fireworks-640w.webp 640w, images/newyear-fireworks-1000w.webp 1000w, images/newyear-fireworks.webp 1254w", "images/newyear-frame.webp": "images/newyear-frame-640w.webp 640w, images/newyear-frame-1000w.webp 1000w, images/newyear-frame.webp 1448w", "images/snake-bite-1.webp": "images/snake-bite-1-640w.webp 640w, images/snake-bite-1-1000w.webp 1000w, images/snake-bite-1.webp 2048w", "images/snake-bite-2.webp": "images/snake-bite-2-640w.webp 640w, images/snake-bite-2-1000w.webp 1000w, images/snake-bite-2.webp 2047w", "images/swiss-shadow-1.webp": "images/swiss-shadow-1-640w.webp 640w, images/swiss-shadow-1-1000w.webp 1000w, images/swiss-shadow-1.webp 2048w", "images/world-map-presence.webp": "images/world-map-presence-640w.webp 640w, images/world-map-presence-1000w.webp 1000w, images/world-map-presence.webp 1600w", "images/craft-one-studio.webp": "images/craft-one-studio-640w.webp 640w, images/craft-one-studio.webp 1024w", "images/snake-bite-studio.webp": "images/snake-bite-studio-640w.webp 640w, images/snake-bite-studio.webp 1024w", "images/denim-pocket-city.webp": "images/denim-pocket-city-640w.webp 640w, images/denim-pocket-city.webp 1024w", "images/yellow-line-studio.webp": "images/yellow-line-studio-640w.webp 640w, images/yellow-line-studio.webp 1024w", "images/snake-bite-city.webp": "images/snake-bite-city-640w.webp 640w, images/snake-bite-city.webp 1024w", "images/blue-canarinho-studio.webp": "images/blue-canarinho-studio-640w.webp 640w, images/blue-canarinho-studio.webp 1024w", "images/coffee-run-city.webp": "images/coffee-run-city-640w.webp 640w, images/coffee-run-city.webp 1024w", "images/craft-one-city.webp": "images/craft-one-city-640w.webp 640w, images/craft-one-city.webp 1024w", "images/coffee-run-studio.webp": "images/coffee-run-studio-640w.webp 640w, images/coffee-run-studio.webp 1024w", "images/denim-archive-use.webp": "images/denim-archive-use-640w.webp 640w, images/denim-archive-use.webp 1120w", "images/kfc-goat-studio.webp": "images/kfc-goat-studio-640w.webp 640w, images/kfc-goat-studio.webp 1024w", "images/denim-pocket-studio.webp": "images/denim-pocket-studio-640w.webp 640w, images/denim-pocket-studio.webp 1024w", "images/blue-canarinho-city.webp": "images/blue-canarinho-city-640w.webp 640w, images/blue-canarinho-city.webp 1024w", "images/london-use.webp": "images/london-use-640w.webp 640w, images/london-use.webp 1120w", "images/mystic-pocket-city.webp": "images/mystic-pocket-city-640w.webp 640w, images/mystic-pocket-city.webp 1024w", "images/denim-nomad-studio.webp": "images/denim-nomad-studio-640w.webp 640w, images/denim-nomad-studio.webp 1120w", "images/swiss-shadow-city.webp": "images/swiss-shadow-city-640w.webp 640w, images/swiss-shadow-city.webp 1024w", "images/denim-nomad-city.webp": "images/denim-nomad-city-640w.webp 640w, images/denim-nomad-city.webp 1120w", "images/yellow-line-city.webp": "images/yellow-line-city-640w.webp 640w, images/yellow-line-city.webp 1024w", "images/red-zip-city.webp": "images/red-zip-city-640w.webp 640w, images/red-zip-city.webp 1024w", "images/london-mess-studio.webp": "images/london-mess-studio-640w.webp 640w, images/london-mess-studio.webp 1024w", "images/mystic-pocket-studio.webp": "images/mystic-pocket-studio-640w.webp 640w, images/mystic-pocket-studio.webp 1024w", "images/denim-use.webp": "images/denim-use-640w.webp 640w, images/denim-use.webp 1120w", "images/london-mess-city.webp": "images/london-mess-city-640w.webp 640w, images/london-mess-city.webp 1024w", "images/red-zip-studio.webp": "images/red-zip-studio-640w.webp 640w, images/red-zip-studio.webp 1024w", "images/swiss-shadow-studio.webp": "images/swiss-shadow-studio-640w.webp 640w, images/swiss-shadow-studio.webp 1024w", "images/kfc-goat-city.webp": "images/kfc-goat-city-640w.webp 640w, images/kfc-goat-city.webp 1024w"};
const contacts = {
  vk: "https://vk.com/baggots",
  instagram: "https://www.instagram.com/baggots_shop/",
  max: "#",
  threads: "https://www.threads.com/@baggots_shop"
};

let currentLanguage = "ru";
let currentOpenItem = null;
let currentPhotoIndex = 0;
let currentCatalogFilter = "all";
let photoZoom = document.getElementById("photoZoom");
let zoomReturnFocus = null;
let shareGeneration = 0;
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
let heroCarouselImage = document.querySelector("#heroCarouselImage");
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
  document.querySelector('[data-use-case-id="denim-archive-outdoor"]')?.setAttribute("aria-label", dictionary.quick.useArchive);
}

function renderCards() {
  if (!bagsGrid) return;
  const dictionary = window.BAGGOTS_I18N[currentLanguage];
  const visible = currentCatalogFilter === "all" ? bags : bags.filter(bag => catalogGroup(catalogState(bag)) === currentCatalogFilter);
  const cardMarkup = bag => {
    const item = translatedItem(bag);
    const state = catalogState(bag);
    const action = catalogAction(bag);
    return `
      <article class="bag-card" data-bag-id="${bag.id}" data-model-status="${state}" tabindex="0" aria-label="${dictionary.modal.openCard} ${bag.title}">
        <div class="bag-photo"><img src="${bag.photos[0]}" ${optimizedImageSets[bag.photos[0]] ? `srcset="${optimizedImageSets[bag.photos[0]]}" sizes="(max-width: 760px) 90vw, (max-width: 1060px) 45vw, 350px"` : ""} alt="${photoAlt(bag)}" loading="lazy" decoding="async" /></div>
        <div class="bag-info">
          <div class="bag-row">
            <h3>${bag.title}</h3>
            <span class="status" data-model-status="${state}">${catalogText("status")[state]}</span>
          </div>
          <p>${item.short}</p>
          <div class="bag-cta-row">
            <button type="button" class="btn ${state === "available" ? "primary" : "ghost"}" data-contact-source="card" data-model-id="${bag.id}" aria-label="${action}: ${bag.title}">${action}</button>
          </div>
        </div>
      </article>
    `;
  };
  const repairCard = `
    <article class="bag-card bag-card--repair" aria-label="${dictionary.repair.label}">
      <div class="repair-banner">
        <span>${dictionary.repair.badge}</span>
        <h3>${dictionary.repair.title}</h3>
        <p>${dictionary.repair.text}</p>
      </div>
    </article>
  `;
  const groupTitle = {available:catalogText("available"),archived:catalogText("archiveGroup"),soon:catalogText("soonGroup")};
  const groups = currentCatalogFilter === "all" ? ["available","archived","soon"] : [currentCatalogFilter];
  bagsGrid.innerHTML = groups.map(group => {
    const items = visible.filter(bag => catalogGroup(catalogState(bag)) === group);
    const repair = group === "soon" ? repairCard : "";
    if (!items.length && !repair) return "";
    const heading = currentCatalogFilter === "all" ? `<h3 class="catalog-group-heading">${groupTitle[group]}</h3>` : "";
    return heading + items.map(cardMarkup).join("") + repair;
  }).join("") || `<p class="catalog-empty">${catalogText("empty")}</p>`;
  document.querySelectorAll("[data-catalog-filter]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.catalogFilter === currentCatalogFilter)));
  const result = document.getElementById("catalogResult");
  if (result) result.textContent = visible.length ? `${catalogText(currentCatalogFilter === "all" ? "all" : currentCatalogFilter)}: ${visible.length}` : catalogText("empty");
  document.querySelectorAll("[data-lab-id]").forEach(card => {
    const item = labItems.find(x => x.id === card.dataset.labId);
    if (!item) return;
    const state = catalogState(item);
    const badge = card.querySelector("[data-lab-status]");
    if (badge) { badge.textContent = catalogText("status")[state]; badge.dataset.modelStatus = state; }
  });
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
  modalMainPhoto.alt = catalogPhotoAlt(itemSource, index, true);
  const count = document.getElementById("galleryCount");
  count.textContent = `${index + 1} / ${itemSource.photos.length}`;
  document.getElementById("galleryPrev").hidden = itemSource.photos.length < 2;
  document.getElementById("galleryNext").hidden = itemSource.photos.length < 2;
  modalThumbs.querySelectorAll(".thumb").forEach(thumb => {
    const active = Number(thumb.dataset.photoIndex) === index;
    thumb.classList.toggle("active", active);
    thumb.setAttribute("aria-pressed", String(active));
  });
}

function populateModal(itemSource, index = 0) {
  const item = translatedItem(itemSource);
  const dictionary = window.BAGGOTS_I18N[currentLanguage];

  modalTitle.textContent = itemSource.title;
  const state = catalogState(itemSource);
  const note = catalogNote(state);
  modalStatus.textContent = catalogText("status")[state];
  modalStatus.dataset.modelStatus = state;
  modalDescription.textContent = item.description;
  modalPrice.textContent = state === "sold" || state === "archive" ? catalogText("archivedPrice") : state === "available" ? item.price : catalogText("futurePrice");
  const availability = document.getElementById("modalAvailabilityNote");
  availability.textContent = note;
  availability.hidden = !note;
  document.getElementById("shareFeedback").hidden = true;
  modalMaterials.textContent = item.materials;
  modalSize.textContent = item.size;
  const pictureNote = document.getElementById("modalPhotoNote");
  pictureNote.textContent = catalogText("imageNote");
  pictureNote.hidden = !itemSource.photos.some(path => /^images\/[^/]+-(?:studio|city|use)\.webp$/.test(path));
  setModalPhoto(itemSource, index);
  const cta = document.getElementById("modalContact");
  const action = catalogAction(itemSource);
  cta.textContent = action;
  cta.setAttribute("aria-label", `${action}: ${itemSource.title}`);

  modalThumbs.innerHTML = itemSource.photos.map((photo, index) => `
    <button class="thumb ${index === currentPhotoIndex ? "active" : ""}" type="button" data-photo-index="${index}" aria-pressed="${index === currentPhotoIndex}" aria-label="${dictionary.modal.photo} ${index + 1}">
      <img src="${photo}" ${optimizedImageSets[photo] ? `srcset="${optimizedImageSets[photo]}" sizes="100px"` : ""} alt="${catalogPhotoAlt(itemSource, index, true)}" loading="lazy" decoding="async" />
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
  baggotsTrack("baggots_product_view", {...catalogFields(itemSource), source: labItems.includes(itemSource) ? "lab" : useCases.includes(itemSource) ? "use_cases" : "catalog"});
}

function hideModal() {
  if (!modal?.classList.contains("open") || contactDialog.open || photoZoom?.open) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = previousModalOverflow;
  document.body.classList.remove("bag-modal-open");
  currentOpenItem = null;
  shareGeneration++;
  try {
    const url = new URL(location.href);
    if (url.searchParams.has("bag")) { url.searchParams.delete("bag"); history.replaceState(null, "", url.href); }
  } catch {}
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
  const stage = heroCarouselImage?.parentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!stage) return;
  // Isolate the two fading layers inside the photo frame. Keep the
  // branded sticker above the frame, including during the crossfade.
  stage.style.isolation = "isolate";
  stage.style.zIndex = "0";
  const sticker = stage.parentElement?.querySelector(".sticker");
  if (sticker) sticker.style.zIndex = "2";
  if (reduceMotion.matches) return;
  const gallery = [
    ...bags.map((bag) => ({ src: bag.photos[0], item: bag, index: 0 })),
    ...labItems.map((item) => ({ src: item.photos[0], item, index: 0 }))
  ].filter(frame => Boolean(frame.src));
  if (gallery.length < 2) return;

  // Keep the frame geometry and the existing CSS. The second layer is
  // invisible until its responsive image has finished loading and decoding.
  const FADE_MS = 450;
  const INTERVAL_MS = 3200;
  let cursor = 0;
  let heroVisible = true;

  function makeLayer(image, visible) {
    const layer = document.createElement("div");
    layer.style.cssText = "position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;background:#fff;pointer-events:none;";
    layer.style.opacity = visible ? "1" : "0";
    layer.style.zIndex = "0";
    if (!visible) layer.setAttribute("aria-hidden", "true");
    image.classList.remove("is-fading");
    image.style.opacity = "1";
    image.style.transition = "none";
    layer.append(image);
    return layer;
  }
  const bufferImage = document.createElement("img");
  bufferImage.decoding = "async";
  bufferImage.fetchPriority = "low";
  bufferImage.alt = "";
  let activeLayer = makeLayer(heroCarouselImage, true);
  let bufferLayer = makeLayer(bufferImage, false);
  let inactiveImage = bufferImage;
  stage.append(activeLayer, bufferLayer);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => { heroVisible = entry.isIntersecting; });
    observer.observe(stage);
  }

  async function prepareFrame(image, frame) {
    // All attribute changes happen on the hidden buffer, not the visible image.
    image.removeAttribute("src");
    image.removeAttribute("srcset");
    image.removeAttribute("sizes");
    if (optimizedImageSets[frame.src]) {
      image.sizes = "(max-width: 760px) 90vw, 550px";
      image.srcset = optimizedImageSets[frame.src];
    }
    image.src = frame.src;

    // decode() also waits for the selected srcset candidate. Legacy fallback
    // uses load/error; a timeout avoids getting stuck on a slow/broken file.
    let timeout;
    let cleanup = () => {};
    try {
      const ready = typeof image.decode === "function"
        ? image.decode()
        : new Promise((resolve, reject) => {
            if (image.complete) {
              if (image.naturalWidth) resolve();
              else reject(new Error("Image failed to load"));
              return;
            }
            const loaded = () => resolve();
            const failed = () => reject(new Error("Image failed to load"));
            cleanup = () => {
              image.removeEventListener("load", loaded);
              image.removeEventListener("error", failed);
            };
            image.addEventListener("load", loaded, {once:true});
            image.addEventListener("error", failed, {once:true});
          });
      await Promise.race([
        ready,
        new Promise((_, reject) => {
          timeout = setTimeout(() => reject(new Error("Image load timeout")), 12000);
        })
      ]);
      return image.naturalWidth > 0;
    } catch {
      return false;
    } finally {
      clearTimeout(timeout);
      cleanup();
    }
  }

  function crossfade(frame) {
    return new Promise(resolve => {
      // The old layer remains opaque throughout the entire transition.
      // No empty background ever has to be revealed between product photos.
      activeLayer.style.zIndex = "0";
      bufferLayer.style.zIndex = "1";
      bufferLayer.style.transition = "none";
      bufferLayer.style.opacity = "0";
      void bufferLayer.offsetWidth;
      let done = false;
      let fallback;
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(fallback);
        bufferLayer.removeEventListener("transitionend", onEnd);
        bufferLayer.style.transition = "none";
        bufferLayer.style.opacity = "1";
        activeLayer.style.transition = "none";
        activeLayer.style.opacity = "0";
        activeLayer.style.zIndex = "0";
        activeLayer.setAttribute("aria-hidden", "true");
        bufferLayer.removeAttribute("aria-hidden");
        heroCarouselImage.removeAttribute("id");
        heroCarouselImage.alt = "";
        inactiveImage.id = "heroCarouselImage";
        heroCurrentItem = frame.item;
        heroCurrentPhotoIndex = frame.index;
        inactiveImage.alt = photoAlt(heroCurrentItem, heroCurrentPhotoIndex);
        [heroCarouselImage, inactiveImage] = [inactiveImage, heroCarouselImage];
        [activeLayer, bufferLayer] = [bufferLayer, activeLayer];
        resolve();
      };
      const onEnd = event => {
        if (event.target === bufferLayer && event.propertyName === "opacity") finish();
      };
      bufferLayer.addEventListener("transitionend", onEnd);
      bufferLayer.style.transition = `opacity ${FADE_MS}ms ease`;
      bufferLayer.style.opacity = "1";
      fallback = setTimeout(finish, FADE_MS + 100);
    });
  }

  async function nextFrame() {
    let delay = INTERVAL_MS;
    try {
      if (!heroVisible || document.hidden || reduceMotion.matches) return;
      cursor = (cursor + 1) % gallery.length;
      const frame = gallery[cursor];
      if (frame.src === heroCarouselImage.getAttribute("src")) return;
      const ready = await prepareFrame(inactiveImage, frame);
      // A slow connection, failed frame, background tab or off-screen hero
      // must never hide the currently displayed photo.
      if (!ready || !heroVisible || document.hidden || reduceMotion.matches) return;
      await crossfade(frame);
      delay = INTERVAL_MS - FADE_MS;
    } finally {
      // Schedule only after the previous load/fade has finished.
      setTimeout(nextFrame, delay);
    }
  }
  setTimeout(nextFrame, INTERVAL_MS);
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

  });
}

document.addEventListener("keydown", (event) => {
  if (contactDialog.open || photoZoom?.open || !modal?.classList.contains("open")) return;
  if (event.key === "Escape") hideModal();
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    moveGallery(event.key === "ArrowLeft" ? -1 : 1);
  }
  if (event.key === "Tab") {
    const controls = [...modal.querySelectorAll("button:not([disabled]), a[href]")].filter(el => el.getClientRects().length);
    const first = controls[0], last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});



// Catalogue controls. They use the existing modal and product photos.
document.querySelectorAll("[data-catalog-filter]").forEach(button => {
  button.addEventListener("click", () => {
    currentCatalogFilter = button.dataset.catalogFilter;
    renderCards();
    baggotsTrack("baggots_catalog_filter", {filter:currentCatalogFilter});
  });
});

function moveGallery(delta) {
  if (!currentOpenItem || currentOpenItem.photos.length < 2) return;
  const count = currentOpenItem.photos.length;
  setModalPhoto(currentOpenItem, (currentPhotoIndex + delta + count) % count);
}
document.getElementById("galleryPrev").addEventListener("click", () => moveGallery(-1));
document.getElementById("galleryNext").addEventListener("click", () => moveGallery(1));

const gallery = document.getElementById("catalogGallery");
let touchOrigin = null;
let suppressZoomUntil = 0;
gallery.addEventListener("touchstart", event => {
  if (event.touches.length !== 1 || event.target.closest(".gallery-arrow")) { touchOrigin = null; return; }
  touchOrigin = {x:event.touches[0].clientX,y:event.touches[0].clientY};
}, {passive:true});
gallery.addEventListener("touchend", event => {
  if (!touchOrigin || !event.changedTouches.length) return;
  const dx = event.changedTouches[0].clientX - touchOrigin.x;
  const dy = event.changedTouches[0].clientY - touchOrigin.y;
  touchOrigin = null;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    suppressZoomUntil = Date.now() + 400;
    moveGallery(dx < 0 ? 1 : -1);
  }
}, {passive:true});
gallery.addEventListener("touchcancel", () => { touchOrigin = null; }, {passive:true});
document.getElementById("zoomGalleryPhoto").addEventListener("click", () => {
  if (!currentOpenItem || Date.now() < suppressZoomUntil || photoZoom.open) return;
  const img = document.getElementById("zoomedPhoto");
  const src = currentOpenItem.photos[currentPhotoIndex];
  img.removeAttribute("srcset");
  img.removeAttribute("sizes");
  if (optimizedImageSets[src]) { img.sizes = "95vw"; img.srcset = optimizedImageSets[src]; }
  img.src = src;
  img.alt = catalogPhotoAlt(currentOpenItem, currentPhotoIndex, true);
  zoomReturnFocus = document.activeElement;
  photoZoom.showModal();
  baggotsTrack("baggots_photo_zoom", {...catalogFields(currentOpenItem), photo_index:currentPhotoIndex + 1});
});
document.getElementById("closePhotoZoom").addEventListener("click", () => photoZoom.close());
photoZoom.addEventListener("click", event => {
  if (event.target !== photoZoom) return;
  const r = photoZoom.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) photoZoom.close();
});
photoZoom.addEventListener("close", () => {
  if (zoomReturnFocus?.isConnected) zoomReturnFocus.focus({preventScroll:true});
  zoomReturnFocus = null;
});
document.getElementById("shareModel").addEventListener("click", async event => {
  if (!currentOpenItem) return;
  const item = currentOpenItem;
  const generation = ++shareGeneration;
  const link = catalogItemUrl(item);
  const trigger = event.currentTarget;
  const copied = await catalogCopy(link, modal.querySelector(".modal-card"));
  if (generation !== shareGeneration || currentOpenItem !== item) return;
  const feedback = document.getElementById("shareFeedback");
  feedback.textContent = copied ? catalogText("shared") : catalogText("shareFailed") + " " + link;
  feedback.hidden = false;
  trigger.focus({preventScroll:true});
  if (copied) baggotsTrack("baggots_share_model", catalogFields(item));
});

function openSharedModel() {
  const id = new URL(location.href).searchParams.get("bag");
  if (!id) return;
  const item = [...bags,...useCases,...labItems].find(source => source.id === id);
  if (!item) return;
  const selector = labItems.includes(item) ? "data-lab-id" : useCases.includes(item) ? "data-use-case-id" : "data-bag-id";
  const opener = document.querySelector(`[${selector}="${item.id}"]`);
  if (opener) {
    opener.closest("section")?.classList.add("is-visible");
    openBag(item, opener);
  }
}
document.addEventListener("DOMContentLoaded", () => requestAnimationFrame(openSharedModel));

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
