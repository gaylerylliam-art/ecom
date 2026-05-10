const products = [
  {
    id: "blueberry-cheesecake",
    name: "Blueberry Cheesecake with Strawberries",
    category: "Cheesecakes",
    price: 950,
    rating: 4.9,
    image: "Images/Blueberry Cheesecake.png",
    description: "Creamy cheesecake topped with blueberry filling, fresh strawberries, and gold accents.",
  },
  {
    id: "mels-cheesecake",
    name: "Mel's Signature Cheesecake",
    category: "Cheesecakes",
    price: 850,
    rating: 4.8,
    image: "Images/Mels Cheesecake.png",
    description: "A rich house-style cheesecake for birthdays, gifting, and family celebrations.",
  },
  {
    id: "sebastian-cheesecake",
    name: "Sebastian Cheesecake",
    category: "Cheesecakes",
    price: 890,
    rating: 4.7,
    image: "Images/Sebastan Cheesecake.png",
    description: "Special cheesecake design with smooth filling and a celebration-ready finish.",
  },
  {
    id: "strawberry-tartlets",
    name: "Strawberry Tartlets",
    category: "Pastries",
    price: 420,
    rating: 4.8,
    image: "Images/Strawberry Tartlets.png",
    description: "Box of buttery tartlets filled with cream and topped with fresh strawberries.",
  },
  {
    id: "kiwi-cupcakes",
    name: "Kiwi Cupcakes",
    category: "Cupcakes",
    price: 360,
    rating: 4.7,
    image: "Images/Kiwi Cupcakes Org.png",
    description: "Soft cupcakes finished with bright kiwi topping for a fresh fruit bite.",
  },
  {
    id: "birthday-cake-cupcakes",
    name: "Birthday Cake with Matching Cupcakes",
    category: "Custom Cakes",
    price: 1500,
    rating: 4.9,
    image: "Images/Birthday cake ith matching capcakes.png",
    description: "Custom birthday cake set with matching cupcakes. Final price depends on size and design.",
  },
  {
    id: "call-of-duty-cake",
    name: "Call of Duty Theme Cake",
    category: "Custom Cakes",
    price: 1350,
    rating: 4.8,
    image: "Images/Call of Duty Cakes.png",
    description: "Themed celebration cake for gamers and special occasions.",
  },
  {
    id: "first-birthday-cake",
    name: "1st Birthday Cake",
    category: "Custom Cakes",
    price: 1400,
    rating: 4.9,
    image: "Images/1 year old cake.png",
    description: "Custom first birthday cake made for milestone celebrations and family photos.",
  },
  {
    id: "avocado-banana-smoothies",
    name: "Avocado Banana Smoothies",
    category: "Drinks",
    price: 120,
    rating: 4.6,
    image: "Images/Avocado Banana Smoothies.png",
    description: "Creamy avocado banana smoothie for pairing with cakes and pastries.",
  },
];

const money = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
});

function loadSavedCart() {
  try {
    return JSON.parse(localStorage.getItem("mels-order-basket") || "{}");
  } catch {
    localStorage.removeItem("mels-order-basket");
    return {};
  }
}

const state = {
  cart: loadSavedCart(),
  search: "",
  category: "all",
  sort: "featured",
};

const productGrid = document.querySelector("#productGrid");
const categoryFilter = document.querySelector("#categoryFilter");
const sortFilter = document.querySelector("#sortFilter");
const searchInput = document.querySelector("#searchInput");
const cartButton = document.querySelector("#cartButton");
const closeCartButton = document.querySelector("#closeCartButton");
const cartDrawer = document.querySelector("#cartDrawer");
const cartItems = document.querySelector("#cartItems");
const cartCount = document.querySelector("#cartCount");
const cartSubtotal = document.querySelector("#cartSubtotal");
const cartTotal = document.querySelector("#cartTotal");
const shippingCost = document.querySelector("#shippingCost");
const orderItemsField = document.querySelector("#orderItemsField");

function saveCart() {
  localStorage.setItem("mels-order-basket", JSON.stringify(state.cart));
}

function getCartEntries() {
  return Object.entries(state.cart)
    .map(([id, quantity]) => ({
      product: products.find((item) => item.id === id),
      quantity,
    }))
    .filter((entry) => entry.product && entry.quantity > 0);
}

function filteredProducts() {
  const search = state.search.trim().toLowerCase();
  let list = products.filter((product) => {
    const matchesCategory = state.category === "all" || product.category === state.category;
    const matchesSearch =
      !search ||
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  if (state.sort === "price-low") {
    list = [...list].sort((a, b) => a.price - b.price);
  }

  if (state.sort === "price-high") {
    list = [...list].sort((a, b) => b.price - a.price);
  }

  if (state.sort === "rating") {
    list = [...list].sort((a, b) => b.rating - a.rating);
  }

  return list;
}

function renderCategories() {
  const categories = [...new Set(products.map((product) => product.category))];
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.append(option);
  });
}

function renderProducts() {
  const list = filteredProducts();

  if (!list.length) {
    productGrid.innerHTML = '<p class="empty-products">No menu items match your filters.</p>';
    return;
  }

  productGrid.innerHTML = list
    .map(
      (product) => `
        <article class="product-card">
          <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy" />
          <div class="product-body">
            <span class="category">${product.category}</span>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-meta">
              <span class="price">${money.format(product.price)}</span>
              <span class="rating">${product.rating.toFixed(1)} / 5</span>
            </div>
            <button class="button primary" type="button" data-add="${product.id}">
              Add to basket
            </button>
          </div>
        </article>
      `
    )
    .join("");
}

function renderCart() {
  const entries = getCartEntries();
  const itemCount = entries.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = entries.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);

  cartCount.textContent = itemCount;
  cartSubtotal.textContent = money.format(subtotal);
  shippingCost.textContent = subtotal === 0 ? "Confirm with shop" : "Confirm with shop";
  cartTotal.textContent = money.format(subtotal);
  orderItemsField.value = entries
    .map(({ product, quantity }) => `${quantity} x ${product.name} - ${money.format(product.price * quantity)}`)
    .join("; ");

  if (!entries.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your basket is empty.</p>';
    return;
  }

  cartItems.innerHTML = entries
    .map(
      ({ product, quantity }) => `
        <article class="cart-item">
          <div class="cart-item-top">
            <div>
              <h3>${product.name}</h3>
              <p>${money.format(product.price)} each</p>
            </div>
            <strong>${money.format(product.price * quantity)}</strong>
          </div>
          <div class="quantity-row">
            <div class="quantity" aria-label="Quantity controls for ${product.name}">
              <button type="button" data-decrease="${product.id}" aria-label="Decrease quantity">-</button>
              <span>${quantity}</span>
              <button type="button" data-increase="${product.id}" aria-label="Increase quantity">+</button>
            </div>
            <button class="remove-button" type="button" data-remove="${product.id}">Remove</button>
          </div>
        </article>
      `
    )
    .join("");
}

function addToCart(productId) {
  state.cart[productId] = (state.cart[productId] || 0) + 1;
  saveCart();
  renderCart();
}

function updateQuantity(productId, change) {
  state.cart[productId] = (state.cart[productId] || 0) + change;

  if (state.cart[productId] <= 0) {
    delete state.cart[productId];
  }

  saveCart();
  renderCart();
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const increaseButton = event.target.closest("[data-increase]");
  const decreaseButton = event.target.closest("[data-decrease]");
  const removeButton = event.target.closest("[data-remove]");

  if (addButton) {
    addToCart(addButton.dataset.add);
    openCart();
  }

  if (increaseButton) {
    updateQuantity(increaseButton.dataset.increase, 1);
  }

  if (decreaseButton) {
    updateQuantity(decreaseButton.dataset.decrease, -1);
  }

  if (removeButton) {
    delete state.cart[removeButton.dataset.remove];
    saveCart();
    renderCart();
  }
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderProducts();
});

categoryFilter.addEventListener("change", (event) => {
  state.category = event.target.value;
  renderProducts();
});

sortFilter.addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderProducts();
});

cartButton.addEventListener("click", openCart);
closeCartButton.addEventListener("click", closeCart);
cartDrawer.addEventListener("click", (event) => {
  if (event.target === cartDrawer) {
    closeCart();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCart();
  }
});

renderCategories();
renderProducts();
renderCart();
