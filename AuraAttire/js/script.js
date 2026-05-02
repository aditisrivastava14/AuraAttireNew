(() => {
  const USER_KEY = "aura_users";
  const SESSION_KEY = "aura_session";
  const CUSTOM_ITEMS_KEY = "aura_custom_items";

  const CATEGORY_DATA = {
    traditional: {
      label: "Traditional",
      items: [
        "Kanjeevaram Saree", "Banarasi Silk Saree", "Cotton Saree", "Half Saree", "Mysore Silk Saree",
        "Bridal Saree", "Patola Saree", "Paithani Saree", "Chanderi Saree", "Tussar Silk Saree",
        "Organza Saree", "Ikat Saree", "Kasavu Saree", "Linen Saree", "Bandhani Saree",
        "Pochampally Saree", "Jamdani Saree", "Baluchari Saree", "Kota Doria Saree", "Gadwal Saree"
      ]
    },
    ethnic: {
      label: "Ethnic",
      items: [
        "Designer Kurti", "Anarkali Suit", "Lehenga Choli", "Salwar Suit", "Palazzo Kurta Set",
        "Festive Kurti", "Sharara Set", "Gharara Set", "Straight Kurta Set", "Printed Kurta Set",
        "Peplum Kurti Set", "Cape Style Lehenga", "Mirror Work Kurti", "Angrakha Kurta", "A-line Kurta",
        "Chikankari Kurti", "Dhoti Kurta Set", "Layered Anarkali", "Festive Co-ord Kurta", "Embroidered Suit Set"
      ]
    },
    latest: {
      label: "Latest",
      items: [
        "Western Party Dress", "Indo-Western Gown", "Crop Top Set", "Maxi Dress", "Evening Gown",
        "Stylish Co-ord Set", "Blazer Dress", "Ruffle Midi Dress", "Pleated Skirt Set", "Satin Slip Dress",
        "Jumpsuit", "Wide Leg Trouser Set", "One Shoulder Dress", "Bodycon Dress", "Shirt Dress",
        "Denim Co-ord Set", "Linen Two-Piece Set", "Flared Midi Dress", "Ruched Mini Dress", "Sequin Party Dress"
      ]
    }
  };
  const IMAGE_MAP = {
    "kanjeevaram saree": "images/kanjivaramsaree.jpg",
    "banarasi silk saree": "images/banarasisaree.jpg",
    "cotton saree": "images/cottonsaree.webp",
    "half saree": "images/halfsaree.webp",
    "mysore silk saree": "images/mysoresilksaree.webp",
    "bridal saree": "images/bridalsaree.webp",
    "designer kurti": "images/designerkurti.webp",
    "anarkali suit": "images/anarkalisuit.webp",
    "lehenga choli": "images/lehengacholi.jpg",
    "salwar suit": "images/salwarsuit.webp",
    "palazzo kurta set": "images/DL_PALAZZO_SET_MOB_BANNER.webp",
    "festive kurti": "images/festivekurti.webp",
    "western party dress": "images/westernparty.jpeg",
    "indo-western gown": "images/indowesterngown.jpg",
    "crop top set": "images/croptopset.jpg",
    "maxi dress": "images/maxidress.webp",
    "evening gown": "images/eveninggown.webp",
    "stylish co-ord set": "images/coordset.webp",
    "patola saree": "images/patolasaree.webp",
    "paithani saree": "images/paithanisaree.webp",
    "chanderi saree": "images/chanderisaree.webp",
    "tussar silk saree": "images/tussarsaree.jpeg",
    "organza saree": "images/organzasaree.webp",
    "ikat saree": "images/ikat.webp",
    "kasavu saree": "images/kasavusaree.jpg",
    "linen saree": "images/linensaree.jpg",
    "bandhani saree": "images/bandhanisaree",
    "pochampally saree": "images/pochampaalisaree.webp",
    "jamdani saree": "images/jamdanisaree.webp",
    "baluchari saree": "images/bridalsaree.webp",
    "kota doria saree": "images/kotadoriasaree.webp",
    "gadwal saree": "images/gadwalsaree.webp",
    "sharara set": "images/anarkalisuit.webp",
    "gharara set": "images/anarkalisuit.webp",
    "straight kurta set": "images/designerkurti.webp",
    "printed kurta set": "images/festivekurti.webp",
    "peplum kurti set": "images/designerkurti.webp",
    "cape style lehenga": "images/lehengacholi.jpg",
    "mirror work kurti": "images/festivekurti.webp",
    "angrakha kurta": "images/designerkurti.webp",
    "a-line kurta": "images/designerkurti.webp",
    "chikankari kurti": "images/festivekurti.webp",
    "dhoti kurta set": "images/DL_PALAZZO_SET_MOB_BANNER.webp",
    "layered anarkali": "images/anarkalisuit.webp",
    "festive co-ord kurta": "images/festivekurti.webp",
    "embroidered suit set": "images/salwarsuit.webp",
    "blazer dress": "images/blazerdress.webp",
    "ruffle midi dress": "images/rufflemidydress.jpeg",
    "pleated skirt set": "images/pleatedskirtdress.webp",
    "satin slip dress": "images/satinslipdress.webp",
    jumpsuit: "images/jumpsuit",
    "wide leg trouser set": "images/widelegtrouser.jpeg",
    "one shoulder dress": "images/oneshoulderdress.webp",
    "bodycon dress": "images/bodycondress.webp",
    "shirt dress": "images/shirtdress.avif",
    "denim co-ord set": "images/denimcoorddress.webp",
    "linen two-piece set": "images/linentwopiece.jpeg",
    "flared midi dress": "images/flaredmididress.jpeg",
    "ruched mini dress": "images/ruchedminidress.webp",
    "sequin party dress": "images/sequinpartydress.avif"
  };
  const CATEGORY_FALLBACK_IMAGE = {
    traditional: "images/kanjivaramsaree.jpg",
    ethnic: "images/designerkurti.webp",
    latest: "images/westernparty.jpeg"
  };

  let outfitModal = null;
  let lastFocusedElement = null;

  const slugify = (v) => String(v || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const readJson = (key, fallback) => {
    try {
      return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
    } catch (_err) {
      return fallback;
    }
  };
  const writeJson = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const isLoggedIn = () => Boolean(localStorage.getItem(SESSION_KEY));
  const getImageForItem = (name, category) => {
    const normalized = String(name || "").trim().toLowerCase();
    return IMAGE_MAP[normalized] || CATEGORY_FALLBACK_IMAGE[category] || "images/westernparty.jpeg";
  };

  function ensureOutfitModal() {
    if (outfitModal) return outfitModal;
    const wrapper = document.createElement("div");
    wrapper.className = "story-modal";
    wrapper.setAttribute("aria-hidden", "true");
    wrapper.innerHTML = `
      <div class="story-modal__backdrop" data-close-story-modal></div>
      <article class="story-modal__panel" role="dialog" aria-modal="true" aria-labelledby="story-modal-title">
        <header class="story-modal__head">
          <div>
            <h2 id="story-modal-title">Outfit Story</h2>
            <p id="story-modal-meta"></p>
          </div>
          <button class="btn btn-outline" type="button" data-close-story-modal>Close</button>
        </header>
        <div class="outfit-detail-grid">
          <div>
            <h3>Overview</h3>
            <p id="story-modal-description"></p>
            <h3>History</h3>
            <p id="story-modal-history"></p>
          </div>
          <aside aria-label="Styling information">
            <h3>How to style it</h3>
            <p id="story-modal-styling"></p>
            <h3>Occasions</h3>
            <p id="story-modal-occasions"></p>
          </aside>
        </div>
      </article>
    `;
    document.documentElement.appendChild(wrapper);
    outfitModal = wrapper;
    return wrapper;
  }

  function openOutfitModal(name, category, triggerElement) {
    const modal = ensureOutfitModal();
    lastFocusedElement = triggerElement instanceof HTMLElement ? triggerElement : null;
    modal.querySelector("#story-modal-title").textContent = name;
    modal.querySelector("#story-modal-meta").textContent = `${category} Collection`;
    modal.querySelector("#story-modal-description").textContent = `${name} is part of AuraAttire's curated ${category.toLowerCase()} edit.`;
    modal.querySelector("#story-modal-history").textContent = "Each piece is chosen for comfort, visual appeal, and occasion-ready styling.";
    modal.querySelector("#story-modal-styling").textContent = "Pair with minimal accessories for day wear or statement pieces for festive evenings.";
    modal.querySelector("#story-modal-occasions").textContent = "Perfect for celebrations, family events, and special outings.";
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("story-modal-open");
    modal.querySelector("[data-close-story-modal]")?.focus();
  }

  function closeOutfitModal() {
    if (!outfitModal || outfitModal.getAttribute("aria-hidden") === "true") return;
    outfitModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("story-modal-open");
    if (lastFocusedElement) lastFocusedElement.focus();
    lastFocusedElement = null;
  }

  function closeMobileNav() {
    document.body.classList.remove("nav-open");
    const toggle = document.querySelector(".nav-toggle");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  function attachAuthHandlers() {
    const registerForm = document.querySelector("[data-register-form]");
    const loginForm = document.querySelector("[data-login-form]");
    const logoutBtn = document.querySelector("[data-logout]");
    const authState = document.querySelector("[data-auth-state]");

    const refreshAuthState = () => {
      const session = localStorage.getItem(SESSION_KEY);
      if (authState) authState.textContent = session ? `Logged in as ${session}` : "Not logged in";
      document.querySelectorAll("[data-requires-auth]").forEach((el) => {
        el.style.display = session ? "" : "none";
      });
    };

    registerForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(registerForm);
      const username = String(fd.get("username") || "").trim().toLowerCase();
      const password = String(fd.get("password") || "").trim();
      if (!username || !password) {
        alert("Enter username and password.");
        return;
      }
      const users = readJson(USER_KEY, []);
      if (users.some((u) => u.username === username)) {
        alert("User already exists. Please login.");
        return;
      }
      users.push({ username, password });
      writeJson(USER_KEY, users);
      localStorage.setItem(SESSION_KEY, username);
      registerForm.reset();
      refreshAuthState();
      alert("Registered successfully.");
    });

    loginForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(loginForm);
      const username = String(fd.get("username") || "").trim().toLowerCase();
      const password = String(fd.get("password") || "").trim();
      const users = readJson(USER_KEY, []);
      const valid = users.some((u) => u.username === username && u.password === password);
      if (!valid) {
        alert("Invalid credentials.");
        return;
      }
      localStorage.setItem(SESSION_KEY, username);
      loginForm.reset();
      refreshAuthState();
      alert("Login successful.");
    });

    logoutBtn?.addEventListener("click", () => {
      localStorage.removeItem(SESSION_KEY);
      refreshAuthState();
    });

    refreshAuthState();
  }

  function renderCategoryPage() {
    const container = document.querySelector("[data-category-page]");
    if (!(container instanceof HTMLElement)) return;

    const category = container.getAttribute("data-category-page");
    const config = CATEGORY_DATA[category];
    if (!config) return;

    const grid = container.querySelector("[data-product-grid]");
    const countBadge = container.querySelector("[data-count-badge]");
    const searchInput = container.querySelector("[data-product-search]");
    const editSelect = container.querySelector("[data-edit-select]");
    const addForm = container.querySelector("[data-add-item-form]");
    const editForm = container.querySelector("[data-edit-item-form]");

    const customItems = readJson(CUSTOM_ITEMS_KEY, {});
    customItems[category] = customItems[category] || [];
    writeJson(CUSTOM_ITEMS_KEY, customItems);

    const getItems = () => {
      const base = config.items.map((name, index) => ({
        id: `${category}-base-${index + 1}`,
        name,
        image: getImageForItem(name, category)
      }));
      return base.concat(customItems[category]);
    };

    const refreshEditOptions = () => {
      if (!(editSelect instanceof HTMLSelectElement)) return;
      const items = getItems();
      editSelect.innerHTML = `<option value="">Select item to edit</option>`;
      items.forEach((item) => {
        const opt = document.createElement("option");
        opt.value = item.id;
        opt.textContent = item.name;
        editSelect.appendChild(opt);
      });
    };

    const renderGrid = () => {
      if (!(grid instanceof HTMLElement)) return;
      const q = String(searchInput?.value || "").trim().toLowerCase();
      const items = getItems().filter((item) => item.name.toLowerCase().includes(q));
      grid.innerHTML = "";
      items.forEach((item) => {
        const card = document.createElement("article");
        card.className = "card product-card";
        card.innerHTML = `
          <div class="thumb"><img src="${item.image}" alt="${item.name}" loading="lazy" /></div>
          <div class="content">
            <h3>${item.name}</h3>
            <div class="actions">
              <button class="btn btn-outline view-details" type="button" data-name="${item.name}">View Story</button>
            </div>
          </div>
        `;
        grid.appendChild(card);
      });
      if (countBadge) countBadge.textContent = `${getItems().length} items`;
    };

    searchInput?.addEventListener("input", renderGrid);

    addForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!isLoggedIn()) {
        alert("Please login first.");
        return;
      }
      const fd = new FormData(addForm);
      const name = String(fd.get("name") || "").trim();
      const image = String(fd.get("image") || "").trim() || getImageForItem(name, category);
      if (!name) return;
      customItems[category].push({ id: `${category}-custom-${Date.now()}`, name, image });
      writeJson(CUSTOM_ITEMS_KEY, customItems);
      addForm.reset();
      refreshEditOptions();
      renderGrid();
    });

    editForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!isLoggedIn()) {
        alert("Please login first.");
        return;
      }
      const fd = new FormData(editForm);
      const itemId = String(fd.get("itemId") || "").trim();
      const name = String(fd.get("name") || "").trim();
      const image = String(fd.get("image") || "").trim();
      if (!itemId || !name) return;

      const baseIndex = config.items.findIndex((itemName, i) => `${category}-base-${i + 1}` === itemId);
      if (baseIndex >= 0) {
        config.items[baseIndex] = name;
      } else {
        const customIndex = customItems[category].findIndex((item) => item.id === itemId);
        if (customIndex >= 0) {
          customItems[category][customIndex] = {
            ...customItems[category][customIndex],
            name,
            image: image || customItems[category][customIndex].image
          };
        }
      }
      writeJson(CUSTOM_ITEMS_KEY, customItems);
      editForm.reset();
      refreshEditOptions();
      renderGrid();
    });

    refreshEditOptions();
    renderGrid();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.classList.add("page-ready");
    const toggle = document.querySelector(".nav-toggle");
    toggle?.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    attachAuthHandlers();
    renderCategoryPage();

    document.addEventListener("click", (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      if (t.closest(".nav-links a")) closeMobileNav();
      if (t.closest("[data-close-story-modal]")) closeOutfitModal();
      const viewBtn = t.closest("button.view-details");
      if (viewBtn) {
        e.preventDefault();
        const cardName = viewBtn.getAttribute("data-name") || viewBtn.closest(".product-card")?.querySelector("h3")?.textContent || "Outfit";
        const category = document.querySelector("[data-category-page]")?.getAttribute("data-category-page") || "Fashion";
        openOutfitModal(cardName, category, viewBtn);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeMobileNav();
        closeOutfitModal();
      }
    });

    const root = document.documentElement;
    const handleScroll = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      if (y > 10) root.classList.add("is-scrolled");
      else root.classList.remove("is-scrolled");
      root.style.setProperty("--hero-parallax", `${Math.min(y * 0.25, 140)}px`);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const revealables = Array.from(document.querySelectorAll(".hero, .section, .card, .panel, .footer"));
    revealables.forEach((el) => el.classList.add("reveal-on-scroll"));
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealables.forEach((el) => observer.observe(el));
    } else {
      revealables.forEach((el) => el.classList.add("in-view"));
    }
  });
})();
