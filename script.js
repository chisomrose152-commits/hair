const newArrivals = [
  {
    id: 1,
    name: "Melanin Goddess 30\"",
    hair: "Body Wave · HD Lace",
    desc: "Deep body wave with pre-plucked HD lace frontal. Glueless, beginner-friendly.",
    price: 185000,
    badge: "New",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80"
  },
  {
    id: 2,
    name: "Naija Queen Curls 24\"",
    hair: "Kinky Curly · 4×4 Closure",
    desc: "Bouncy kinky curls perfect for Afro-textured looks. Virgin human hair.",
    price: 142000,
    badge: "New",
    img: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&q=80"
  },
  {
    id: 3,
    name: "Lagos Silk Press 20\"",
    hair: "Straight · 13×4 Frontal",
    desc: "Bone-straight silky hair with invisible lace. Lay it flat or add a flip.",
    price: 165000,
    badge: "Limited",
    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&q=80"
  },
  {
    id: 4,
    name: "Aso Queen Deep Wave 26\"",
    hair: "Deep Wave · HD Lace",
    desc: "Lush deep wave pattern. Full density, pre-bleached knots, ready to install.",
    price: 210000,
    badge: "New",
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80"
  }
];

const bestSellers = [
  {
    id: 5,
    name: "Yoruba Babe Loose Wave 22\"",
    hair: "Loose Wave · 13×6 Frontal",
    desc: "Our #1 bestseller. Natural loose wave that blends perfectly.",
    price: 155000,
    badge: "Hot",
    img: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=600&q=80"
  },
  {
    id: 6,
    name: "Afro Kink Glueless 18\"",
    hair: "Kinky Straight · Glueless",
    desc: "Wear-and-go glueless wig. Elastic band, no glue, no lace cutting needed.",
    price: 98000,
    badge: "Best Seller",
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80"
  },
  {
    id: 7,
    name: "Eko Glam Water Wave 28\"",
    hair: "Water Wave · HD Lace",
    desc: "Long, voluminous water wave with natural sheen. Show-stopping length.",
    price: 230000,
    badge: "Best Seller",
    img: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&q=80"
  },
  {
    id: 8,
    name: "Ankara Babe Bob 14\"",
    hair: "Straight Bob · Lace Front",
    desc: "Chic lace front bob. Low maintenance, high glamour. Sold out twice already.",
    price: 88000,
    badge: "Sold Out",
    img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&q=80"
  }
];

const reviews = [
  {
    text: "The Yoruba Babe Loose Wave is everything! I've had it for 4 months and it still looks brand new. House of Sommie is the real deal.",
    author: "Chisom O.",
    location: "Lagos, Nigeria",
    stars: 5
  },
  {
    text: "I was skeptical ordering online but the hair is absolutely premium. The HD lace is so natural, people thought it was growing from my scalp!",
    author: "Abena K.",
    location: "Accra, Ghana",
    stars: 5
  },
  {
    text: "Ordered the glueless wig before my birthday. It arrived in 2 days beautifully packaged. I literally cried — it was so good.",
    author: "Tola B.",
    location: "Abuja, Nigeria",
    stars: 5
  },
  {
    text: "As a naturalista in London, finding quality human hair that actually matches my texture is hard. House of Sommie nailed it.",
    author: "Funmi A.",
    location: "London, UK",
    stars: 5
  },
  {
    text: "The customer service! They walked me through choosing the right density for my face shape via WhatsApp. Above and beyond.",
    author: "Ngozi E.",
    location: "Port Harcourt, Nigeria",
    stars: 5
  },
  {
    text: "I've bought 3 wigs now and every single one has been flawless. The Eko Glam Water Wave is my absolute favourite.",
    author: "Zainab M.",
    location: "Kano, Nigeria",
    stars: 5
  }
];

/* =====================
   CART STATE
===================== */
let cart = [];
const allProducts = [...newArrivals, ...bestSellers];

/* =====================
   FORMAT PRICE
===================== */
function formatPrice(n) {
  return "₦" + n.toLocaleString("en-NG");
}

/* =====================
   RENDER PRODUCTS
===================== */
function renderProducts(items, containerId) {
  const grid = document.getElementById(containerId);
  grid.innerHTML = "";
  items.forEach(item => {
    const soldOut = item.badge === "Sold Out";
    const badgeClass = item.badge === "Hot" ? "hot" : soldOut ? "sold-out" : "";
    grid.innerHTML += `
      <div class="product-card">
        <div class="product-img-wrap">
          <img src="${item.img}" alt="${item.name}" loading="lazy"/>
          <span class="product-badge ${badgeClass}">${item.badge}</span>
        </div>
        <div class="product-body">
          <div class="product-name">${item.name}</div>
          <div class="product-meta">
            ${item.hair.split(" · ").map(t => `<span>${t}</span>`).join("")}
          </div>
          <div class="product-desc">${item.desc}</div>
          <div class="product-footer">
            <span class="product-price">${formatPrice(item.price)}</span>
            <button class="btn-add-cart"
              onclick="addToCart(${item.id})"
              ${soldOut ? "disabled" : ""}
              id="btn-${item.id}">
              ${soldOut ? "Sold Out" : "Add to Bag"}
            </button>
          </div>
        </div>
      </div>`;
  });
}

/* =====================
   RENDER REVIEWS
===================== */
function renderReviews() {
  const grid = document.getElementById("reviewsGrid");
  grid.innerHTML = reviews.map(r => `
    <div class="review-card">
      <div class="review-quote">"</div>
      <div class="review-stars">${"★".repeat(r.stars)}</div>
      <p class="review-text">${r.text}</p>
      <div class="review-author">${r.author}</div>
      <div class="review-location">${r.location}</div>
    </div>`).join("");
}

/* =====================
   CART LOGIC
===================== */
function addToCart(id) {
  const product = allProducts.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  showToast(`"${product.name}" added to your bag! 💛`);
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById("cartCount").textContent = count;

  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.getElementById("cartTotal").textContent = formatPrice(total);

  const itemsEl = document.getElementById("cartItems");
  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="cart-empty">Your bag is empty.</p>';
  } else {
    itemsEl.innerHTML = cart.map(c => `
      <div class="cart-item">
        <img class="cart-item-img" src="${c.img}" alt="${c.name}"/>
        <div class="cart-item-info">
          <div class="cart-item-name">${c.name}${c.qty > 1 ? " × " + c.qty : ""}</div>
          <div class="cart-item-price">${formatPrice(c.price * c.qty)}</div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${c.id})">
          <i class="fas fa-times"></i>
        </button>
      </div>`).join("");
  }

  // Update order form summary
  const summaryEl = document.getElementById("summaryText");
  if (cart.length === 0) {
    summaryEl.textContent = "No items in cart yet.";
  } else {
    const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
    summaryEl.textContent = cart.map(c => `${c.name} × ${c.qty}`).join(", ") + ` — Total: ${formatPrice(total)}`;
  }
}

/* =====================
   CART SIDEBAR TOGGLE
===================== */
function toggleCart() {
  const sidebar = document.getElementById("cartSidebar");
  const overlay = document.getElementById("cartOverlay");
  sidebar.classList.toggle("open");
  overlay.classList.toggle("open");
  document.body.style.overflow = sidebar.classList.contains("open") ? "hidden" : "";
}

/* =====================
   MOBILE MENU
===================== */
function toggleMenu() {
  document.getElementById("mobileMenu").classList.toggle("open");
}

/* =====================
   TOAST
===================== */
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

/* =====================
   ORDER SUBMIT
===================== */
function submitOrder(e) {
  e.preventDefault();
  if (cart.length === 0) {
    showToast("Add a wig to your bag first! 👜");
    return;
  }
  showToast("Order placed! We'll confirm via WhatsApp shortly 🎉");
  cart = [];
  updateCartUI();
  e.target.reset();
}

/* =====================
   INIT
===================== */
document.addEventListener("DOMContentLoaded", () => {
  renderProducts(newArrivals, "newArrivalsGrid");
  renderProducts(bestSellers, "bestSellersGrid");
  renderReviews();
});