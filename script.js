const DISHES = [
  [
    "Paneer Tikka",
    "Starters",
    260,
    "🧀",
    "Charred cottage cheese with mint chutney.",
  ],
  [
    "Chicken Seekh Kebab",
    "Starters",
    320,
    "🍢",
    "Smoky minced skewers off the tandoor.",
  ],
  [
    "Crispy Veg Samosa",
    "Starters",
    120,
    "🥟",
    "Spiced potato and peas, tamarind dip.",
  ],
  [
    "Butter Chicken",
    "Mains",
    380,
    "🍛",
    "Tandoori chicken in a silky tomato gravy.",
  ],
  ["Dal Makhani", "Mains", 280, "🍲", "Black lentils simmered overnight."],
  [
    "Veg Biryani",
    "Mains",
    300,
    "🍚",
    "Fragrant basmati, saffron and fried onion.",
  ],
  [
    "Garlic Naan",
    "Breads",
    80,
    "🫓",
    "Soft, blistered and brushed with butter.",
  ],
  [
    "Tandoori Roti",
    "Breads",
    40,
    "🫓",
    "Whole wheat, straight from the clay oven.",
  ],
  ["Gulab Jamun", "Desserts", 140, "🍮", "Warm, syrupy and cardamom scented."],
  ["Kesar Kulfi", "Desserts", 160, "🍨", "Saffron pistachio frozen treat."],
  ["Mango Lassi", "Drinks", 130, "🥭", "Thick, chilled and sweet."],
  ["Masala Chai", "Drinks", 60, "☕", "Ginger and spice, brewed strong."],
];
const $ = (id) => document.getElementById(id);
const money = (n) => "₹" + n.toLocaleString("en-IN");
const load = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch {
    return d;
  }
};
let cart = load("se-cart", {});
document.documentElement.classList.add("js");
$("year").textContent = new Date().getFullYear();

function renderMenu(cat = "All") {
  $("filters").innerHTML = ["All", ...new Set(DISHES.map((d) => d[1]))]
    .map(
      (c) =>
        `<button class="${c === cat ? "on" : ""}" data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`,
    )
    .join("");
  $("dishes").innerHTML = DISHES.map((d, i) =>
    cat !== "All" && d[1] !== cat
      ? ""
      : `<article class="dish"><div class="pic" aria-hidden="true">${d[3]}</div><div class="info"><h3>${d[0]}</h3><p>${d[4]}</p>
     <div class="buy"><b>${money(d[2])}</b><button class="btn" data-add="${i}">Add +</button></div></div></article>`,
  ).join("");
}
function renderCart() {
  const ids = Object.keys(cart).filter((i) => DISHES[i]);
  $("items").innerHTML = ids.length
    ? ids
        .map(
          (i) =>
            `<li><span>${DISHES[i][0]}<br><small>${money(DISHES[i][2] * cart[i])}</small></span>
     <span class="qty"><button data-q="${i}" data-d="-1" aria-label="Remove one">−</button> ${cart[i]} <button data-q="${i}" data-d="1" aria-label="Add one">+</button></span></li>`,
        )
        .join("")
    : "<li>Your order is empty. Add a dish from the menu.</li>";
  $("count").textContent = ids.reduce((s, i) => s + cart[i], 0);
  $("total").textContent = money(
    ids.reduce((s, i) => s + cart[i] * DISHES[i][2], 0),
  );
  try {
    localStorage.setItem("se-cart", JSON.stringify(cart));
  } catch {}
}
let timer;
function toast(msg) {
  $("toast").textContent = msg;
  $("toast").classList.add("show");
  clearTimeout(timer);
  timer = setTimeout(() => $("toast").classList.remove("show"), 2200);
}
const setCart = (open) => {
  document.body.classList.toggle("open", open);
  $("cart").inert = !open;
};

document.addEventListener("click", (e) => {
  const t = e.target.closest("button, a");
  if (!t) return;
  if (t.dataset.cat) renderMenu(t.dataset.cat);
  if (t.dataset.add) {
    cart[t.dataset.add] = (cart[t.dataset.add] || 0) + 1;
    renderCart();
    toast(DISHES[t.dataset.add][0] + " added");
  }
  if (t.dataset.q) {
    const i = t.dataset.q;
    cart[i] += +t.dataset.d;
    if (cart[i] < 1) delete cart[i];
    renderCart();
  }
  if (t.closest("#links")) $("links").classList.remove("show");
});
$("burger").onclick = () =>
  $("burger").setAttribute(
    "aria-expanded",
    $("links").classList.toggle("show"),
  );
$("openCart").onclick = () => setCart(true);
$("closeCart").onclick = $("shade").onclick = () => setCart(false);
addEventListener("keydown", (e) => e.key === "Escape" && setCart(false));
$("checkout").onclick = () => {
  if (!Object.keys(cart).length) return toast("Add a dish first");
  cart = {};
  renderCart();
  setCart(false);
  toast("Demo order placed! No payment taken.");
};
let user = null;
try {
  user = localStorage.getItem("se-user");
} catch {}
if (user) {
  $("loginLink").textContent = "Log out";
  $("loginLink").onclick = (e) => {
    e.preventDefault();
    try {
      localStorage.removeItem("se-user");
    } catch {}
    $("loginLink").textContent = "Log in";
    $("loginLink").onclick = null;
    toast("Logged out");
  };
  toast("Welcome, " + user);
}
renderMenu();
renderCart();
