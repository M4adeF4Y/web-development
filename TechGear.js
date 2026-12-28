document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("search-input");

  const cartItemsList = document.getElementById("cart-items");
  const emptyMsg = document.getElementById("empty-msg");
  const navCount = document.getElementById("nav-count");
  const itemCount = document.getElementById("item-count");
  const totalPriceEl = document.getElementById("total-price");
  const checkoutBtn = document.querySelector(".checkout-btn");
  const clearBtn = document.querySelector(".clear-btn");
  const toast = document.getElementById("toast");

  let cart = [];
  let activeCategory = "all";
  let toastTimeout;

  // Show toast notification
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 2200);
  }

  // Filter products by category and search term
  function applyFilters() {
    const query = searchInput.value.trim().toLowerCase();

    cards.forEach((card) => {
      const name = card.dataset.name.toLowerCase();
      const title = card.querySelector("h3").textContent.toLowerCase();
      const desc = card.querySelector(".desc").textContent.toLowerCase();
      const category = card.dataset.category;

      const matchesCategory = activeCategory === "all" || category === activeCategory;
      const matchesSearch = name.includes(query) || title.includes(query) || desc.includes(query);

      card.style.display = matchesCategory && matchesSearch ? "flex" : "none";
    });
  }

  // Render Cart
  function renderCart() {
    // Clear existing items
    cartItemsList.innerHTML = "";

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    navCount.textContent = totalItems;
    itemCount.textContent = `${totalItems} ${totalItems === 1 ? "item" : "items"}`;
    totalPriceEl.textContent = totalPrice.toLocaleString();

    if (cart.length === 0) {
      cartItemsList.appendChild(emptyMsg);
      return;
    }

    cart.forEach((item, index) => {
      const li = document.createElement("li");
      li.className = "cart-item";
      li.innerHTML = `
        <div class="cart-item-info">
          <span class="cart-item-name">${item.name} ${item.qty > 1 ? `×${item.qty}` : ""}</span>
          <span class="cart-item-price">$${(item.price * item.qty).toLocaleString()}</span>
        </div>
        <button class="remove-btn" type="button" aria-label="Remove ${item.name}" data-index="${index}">✕</button>
      `;
      cartItemsList.appendChild(li);
    });
  }

  // Add item to cart
  function addToCart(name, price) {
    const existing = cart.find((item) => item.name === name);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name, price, qty: 1 });
    }
    renderCart();
    showToast(`Added "${name}" to cart!`);
  }

  // Card button click listeners
  cards.forEach((card) => {
    const btn = card.querySelector(".add-btn");
    btn.addEventListener("click", () => {
      const name = card.dataset.name;
      const price = Number(card.dataset.price);
      addToCart(name, price);
    });
  });

  // Remove item from cart
  cartItemsList.addEventListener("click", (e) => {
    if (e.target.classList.contains("remove-btn")) {
      const index = Number(e.target.dataset.index);
      const removedName = cart[index].name;
      cart.splice(index, 1);
      renderCart();
      showToast(`Removed "${removedName}"`);
    }
  });

  // Filter buttons
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.filter;
      applyFilters();
    });
  });

  // Live search
  searchInput.addEventListener("input", applyFilters);

  // Clear cart
  clearBtn.addEventListener("click", () => {
    if (cart.length === 0) return;
    cart = [];
    renderCart();
    showToast("Cart cleared");
  });

  // Checkout
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Your cart is empty!");
      return;
    }
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    showToast(`Order placed! Total: $${total.toLocaleString()}`);
    cart = [];
    renderCart();
  });
});
