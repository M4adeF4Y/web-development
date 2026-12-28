const MENU_ITEMS = [
  {
    id: "miso-salmon",
    name: "Charred Miso Salmon Bowl",
    category: "bowls",
    price: 18.5,
    tag: "Signature",
    tagClass: "",
    desc: "Crispy-skin salmon, sushi rice, pickled ginger, charred broccolini, yuzu-sesame glaze.",
  },
  {
    id: "chili-noodles",
    name: "Sichuan Chili Crisp Noodles",
    category: "bowls",
    price: 14.75,
    tag: "Spicy",
    tagClass: "spicy",
    desc: "Hand-cut wheat noodles, roasted peanuts, scallions, black vinegar, house chili oil.",
  },
  {
    id: "harvest-grain",
    name: "Roasted Harvest Grain Bowl",
    category: "bowls",
    price: 15.25,
    tag: "Plant-Based",
    tagClass: "veg",
    desc: "Farro, roasted squash, crispy chickpeas, avocado, lemon-tahini drizzle.",
  },
  {
    id: "double-smash",
    name: "Double Lace-Edge Smash Burger",
    category: "burgers",
    price: 15.5,
    tag: "Popular",
    tagClass: "",
    desc: "Two seared chuck patties, aged cheddar, dill pickles, charred onion, potato bun.",
  },
  {
    id: "hot-honey-chicken",
    name: "Crispy Hot-Honey Chicken Melt",
    category: "burgers",
    price: 16.0,
    tag: "Spicy",
    tagClass: "spicy",
    desc: "Buttermilk thigh, cabbage slaw, jalapeño ranch, fermented habanero honey.",
  },
  {
    id: "halloumi-melt",
    name: "Charred Halloumi & Herb Sub",
    category: "burgers",
    price: 14.25,
    tag: "Vegetarian",
    tagClass: "veg",
    desc: "Griddled halloumi, blistered tomatoes, arugula, preserved lemon mayo.",
  },
  {
    id: "gyoza",
    name: "Pan-Seared Pork & Ginger Gyoza",
    category: "sides",
    price: 9.5,
    tag: "Shareable",
    tagClass: "",
    desc: "Six dumplings with lacy skirts, soy-scallion dipping sauce, toasted sesame.",
  },
  {
    id: "tallow-fries",
    name: "Rosemary Sea-Salt Fries",
    category: "sides",
    price: 6.75,
    tag: "Vegetarian",
    tagClass: "veg",
    desc: "Double-fried russet potatoes tossed with flaky salt and roasted garlic aioli.",
  },
  {
    id: "yuzu-soda",
    name: "Sparkling Yuzu Ginger Cooler",
    category: "drinks",
    price: 5.25,
    tag: "Plant-Based",
    tagClass: "veg",
    desc: "Cold-pressed yuzu, fresh ginger syrup, botanical seltzer, mint.",
  },
  {
    id: "basque-cake",
    name: "Burnt Basque Cheesecake Slice",
    category: "drinks",
    price: 8.5,
    tag: "House Dessert",
    tagClass: "",
    desc: "Caramelized top, custardy center, sea-salt caramel ribbon.",
  },
];

const STORAGE_KEY = "hearth_ember_cart_v1";
const DELIVERY_FEE = 3.5;

const state = {
  category: "all",
  search: "",
  cart: loadCart(),
  promoRate: 0,
};

const els = {
  menuGrid: document.getElementById("menuGrid"),
  categoryFilters: document.getElementById("categoryFilters"),
  menuSearch: document.getElementById("menuSearch"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartItems: document.getElementById("cartItems"),
  cartCount: document.getElementById("cartCount"),
  backdrop: document.getElementById("backdrop"),
  openCartBtn: document.getElementById("openCartBtn"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  heroOrderBtn: document.getElementById("heroOrderBtn"),
  promoForm: document.getElementById("promoForm"),
  promoInput: document.getElementById("promoInput"),
  promoFeedback: document.getElementById("promoFeedback"),
  subtotalVal: document.getElementById("subtotalVal"),
  discountRow: document.getElementById("discountRow"),
  discountVal: document.getElementById("discountVal"),
  deliveryVal: document.getElementById("deliveryVal"),
  totalVal: document.getElementById("totalVal"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  checkoutModal: document.getElementById("checkoutModal"),
  closeCheckoutBtn: document.getElementById("closeCheckoutBtn"),
  checkoutForm: document.getElementById("checkoutForm"),
  confirmModal: document.getElementById("confirmModal"),
  confirmSummary: document.getElementById("confirmSummary"),
  doneConfirmBtn: document.getElementById("doneConfirmBtn"),
};

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
}

function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

function renderMenu() {
  const query = state.search.trim().toLowerCase();
  const filtered = MENU_ITEMS.filter((item) => {
    const matchesCat = state.category === "all" || item.category === state.category;
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  if (!filtered.length) {
    els.menuGrid.innerHTML = `<p class="muted">No dishes match "${state.search}". Try clearing the filter.</p>`;
    return;
  }

  els.menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="dish-card">
        <div>
          <div class="dish-meta">
            <span class="diet-tag ${item.tagClass}">${item.tag}</span>
            <span class="price">${formatMoney(item.price)}</span>
          </div>
          <h3 class="dish-title">${item.name}</h3>
          <p class="dish-desc">${item.desc}</p>
        </div>
        <div class="dish-footer">
          <span class="muted" style="font-size:0.82rem;">Prep ~15 min</span>
          <button type="button" class="add-btn" data-add-id="${item.id}">+ Add</button>
        </div>
      </article>
    `
    )
    .join("");
}

function addToCart(id) {
  const item = MENU_ITEMS.find((entry) => entry.id === id);
  if (!item) return;
  state.cart[id] = (state.cart[id] || 0) + 1;
  saveCart();
  renderCart();
}

function updateQty(id, delta) {
  const next = (state.cart[id] || 0) + delta;
  if (next <= 0) {
    delete state.cart[id];
  } else {
    state.cart[id] = next;
  }
  saveCart();
  renderCart();
}

function renderCart() {
  const entries = Object.entries(state.cart)
    .map(([id, qty]) => {
      const item = MENU_ITEMS.find((entry) => entry.id === id);
      return item ? { item, qty } : null;
    })
    .filter(Boolean);

  const totalQty = entries.reduce((sum, { qty }) => sum + qty, 0);
  els.cartCount.textContent = String(totalQty);

  if (!entries.length) {
    els.cartItems.innerHTML = `<p class="muted">Your bag is empty. Add a bowl or burger to get started.</p>`;
    els.subtotalVal.textContent = formatMoney(0);
    els.discountRow.hidden = true;
    els.deliveryVal.textContent = formatMoney(0);
    els.totalVal.textContent = formatMoney(0);
    els.checkoutBtn.disabled = true;
    return;
  }

  els.cartItems.innerHTML = entries
    .map(
      ({ item, qty }) => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <div class="muted" style="font-size:0.85rem;">${formatMoney(item.price)} each</div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty="${item.id}:-1" aria-label="Decrease quantity">−</button>
            <span>${qty}</span>
            <button type="button" class="qty-btn" data-qty="${item.id}:1" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div class="price">${formatMoney(item.price * qty)}</div>
      </div>
    `
    )
    .join("");

  const subtotal = entries.reduce((sum, { item, qty }) => sum + item.price * qty, 0);
  const discount = subtotal * state.promoRate;
  const delivery = subtotal >= 35 ? 0 : DELIVERY_FEE;
  const total = Math.max(0, subtotal - discount + delivery);

  els.subtotalVal.textContent = formatMoney(subtotal);
  els.discountRow.hidden = discount <= 0;
  els.discountVal.textContent = `-${formatMoney(discount)}`;
  els.deliveryVal.textContent = delivery === 0 ? "FREE" : formatMoney(delivery);
  els.totalVal.textContent = formatMoney(total);
  els.checkoutBtn.disabled = false;
}

function openDrawer() {
  els.backdrop.hidden = false;
  els.cartDrawer.classList.add("is-open");
  els.cartDrawer.setAttribute("aria-hidden", "false");
}

function closeAllOverlays() {
  els.cartDrawer.classList.remove("is-open");
  els.cartDrawer.setAttribute("aria-hidden", "true");
  els.checkoutModal.hidden = true;
  els.confirmModal.hidden = true;
  els.backdrop.hidden = true;
}

// Event Listeners
els.categoryFilters.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-category]");
  if (!btn) return;
  state.category = btn.dataset.category;
  els.categoryFilters.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("is-active", chip === btn);
  });
  renderMenu();
});

els.menuSearch.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderMenu();
});

document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add-id]");
  if (addBtn) {
    addToCart(addBtn.dataset.addId);
    openDrawer();
    return;
  }

  const quickAdd = e.target.closest("[data-quick-add]");
  if (quickAdd) {
    addToCart(quickAdd.dataset.quickAdd);
    openDrawer();
    return;
  }

  const qtyBtn = e.target.closest("[data-qty]");
  if (qtyBtn) {
    const [id, delta] = qtyBtn.dataset.qty.split(":");
    updateQty(id, Number(delta));
  }
});

els.openCartBtn.addEventListener("click", openDrawer);
els.heroOrderBtn.addEventListener("click", openDrawer);
els.closeCartBtn.addEventListener("click", closeAllOverlays);
els.backdrop.addEventListener("click", closeAllOverlays);

els.promoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const code = els.promoInput.value.trim().toUpperCase();
  if (code === "FEAST15") {
    state.promoRate = 0.15;
    els.promoFeedback.textContent = "FEAST15 applied — 15% off subtotal.";
  } else {
    state.promoRate = 0;
    els.promoFeedback.textContent = "Invalid code. Try FEAST15.";
  }
  renderCart();
});

els.checkoutBtn.addEventListener("click", () => {
  els.cartDrawer.classList.remove("is-open");
  els.checkoutModal.hidden = false;
});

els.closeCheckoutBtn.addEventListener("click", closeAllOverlays);

els.checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(els.checkoutForm);
  const orderCode = `HE-${Math.floor(1000 + Math.random() * 9000)}`;
  els.confirmSummary.textContent = `Ticket ${orderCode} is heading to ${data.get("address")} for ${data.get("customerName")}. Estimated arrival: 28 minutes.`;

  state.cart = {};
  state.promoRate = 0;
  saveCart();
  renderCart();
  els.checkoutForm.reset();

  els.checkoutModal.hidden = true;
  els.confirmModal.hidden = false;
});

els.doneConfirmBtn.addEventListener("click", closeAllOverlays);

renderMenu();
renderCart();
