
/* =====================================
   MEVA MIX - MAIN WEBSITE JAVASCRIPT
===================================== */

/* PRODUCTS */

const products = [

    // 7 TA MEVA

    {
        id: 1,
        name: "Tarvuz",
        category: "fruits",
        price: 5000,
        unit: "kg",
        image: "images/watermelon.png.jpg"
    },
    {
        id: 2,
        name: "Qovun",
        category: "fruits",
        price: 8000,
        unit: "kg",
        image: "images/melon.png.jpg"
    },
    {
        id: 3,
        name: "Mango",
        category: "fruits",
        price: 20000,
        unit: "dona",
        image: "images/mango.png.jpg"
    },
    {
        id: 4,
        name: "Shaftoli",
        category: "fruits",
        price: 25000,
        unit: "kg",
        image: "images/peach.png.jpg"
    },
    {
        id: 5,
        name: "Uzum",
        category: "fruits",
        price: 30000,
        unit: "kg",
        image: "images/grapes.png.jpg"
    },
    {
        id: 6,
        name: "Apelsin",
        category: "fruits",
        price: 30000,
        unit: "kg",
        image: "images/orange.png.jpg"
    },
    {
        id: 7,
        name: "Banan",
        category: "fruits",
        price: 20000,
        unit: "kg",
        image: "images/banana.png.jpg"
    },

    // SWEETS

    {
        id: 8,
        name: "Milka Nussini",
        category: "sweets",
        price: 15000,
        unit: "dona",
        image: "images/milka-nussini.png.jpg"
    },
    {
        id: 9,
        name: "Chocolate",
        category: "sweets",
        price: 20000,
        unit: "dona",
        image: "images/chocolate.png.jpg"
    },

    // DRINKS

    {
        id: 10,
        name: "Water",
        category: "drinks",
        price: 5000,
        unit: "dona",
        image: "images/water.png.jpg"
    },
    {
        id: 11,
        name: "Orange Juice",
        category: "drinks",
        price: 12000,
        unit: "dona",
        image: "images/orange-juice.png.jpg"
    }

];


/* ELEMENTS */

const productGrid = document.getElementById("productGrid");
const cartBtn = document.getElementById("cartBtn");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutOverlay = document.getElementById("checkoutOverlay");
const closeCheckout = document.getElementById("closeCheckout");
const checkoutForm = document.getElementById("checkoutForm");

const categoryButtons = document.querySelectorAll(".category");
const productSearch = document.getElementById("productSearch");
const searchInput = document.getElementById("searchInput");
const searchToggle = document.getElementById("searchToggle");
const searchBox = document.getElementById("searchBox");
const sortProducts = document.getElementById("sortProducts");

const mobileMenu = document.getElementById("mobileMenu");
const menu = document.getElementById("menu");


/* VARIABLES */

let cart = [];
let currentCategory = "all";
let currentSearch = "";
let currentSort = "default";


/* PRICE FORMAT */

function formatPrice(price) {
    return price.toLocaleString("uz-UZ") + " so'm";
}


/* SHOW PRODUCTS */

function showProducts() {

    let filtered = products.filter(product => {

        const categoryMatch =
            currentCategory === "all" ||
            product.category === currentCategory;

        const searchMatch =
            product.name.toLowerCase().includes(
                currentSearch.toLowerCase()
            );

        return categoryMatch && searchMatch;

    });

    if (currentSort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (currentSort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    productGrid.innerHTML = "";

    if (filtered.length === 0) {
        productGrid.innerHTML = `
            <div class="empty-products">
                <h2>😔 Mahsulot topilmadi</h2>
                <p>Boshqa nom bilan qidirib ko'ring.</p>
            </div>
        `;
        return;
    }

    filtered.forEach((product, index) => {

        const card = document.createElement("div");

        card.className = "product-card";
        card.style.animationDelay = `${index * 0.06}s`;

        card.innerHTML = `
            <div class="product-image">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="this.style.opacity='0'; this.parentElement.style.background='#f5f9f1';"
                >
            </div>

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>MEVA MIX Premium</p>

                <div class="product-bottom">

                    <span class="product-price">
                        ${formatPrice(product.price)}
                        <small> / ${product.unit}</small>
                    </span>

                    <button
                        class="add-cart"
                        data-id="${product.id}"
                        title="Savatga qo'shish"
                    >
                        +
                    </button>

                </div>

            </div>
        `;

        productGrid.appendChild(card);

    });

}


/* CATEGORY FILTER */

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentCategory = button.dataset.category;

        showProducts();

    });

});


/* PRODUCT SEARCH */

productSearch.addEventListener("input", () => {

    currentSearch = productSearch.value.trim();

    showProducts();

});


/* TOP SEARCH */

searchToggle.addEventListener("click", () => {

    searchBox.classList.toggle("show");

    if (searchBox.classList.contains("show")) {
        searchInput.focus();
    }

});

searchInput.addEventListener("input", () => {

    currentSearch = searchInput.value.trim();

    productSearch.value = currentSearch;

    showProducts();

});


/* SORT PRODUCTS */

sortProducts.addEventListener("change", () => {

    currentSort = sortProducts.value;

    showProducts();

});


/* ADD TO CART */

productGrid.addEventListener("click", event => {

    const button = event.target.closest(".add-cart");

    if (!button) return;

    const id = Number(button.dataset.id);

    const product = products.find(item => item.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    button.textContent = "✓";

    setTimeout(() => {
        button.textContent = "+";
    }, 700);

});


/* UPDATE CART */

function updateCart() {

    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    cartCount.textContent = totalItems;

    cartTotal.textContent = formatPrice(totalPrice);

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-products">
                <h2>🛒</h2>
                <p>Savatchangiz hozircha bo'sh</p>
            </div>
        `;

    }

    cart.forEach(item => {

        const element = document.createElement("div");

        element.className = "cart-item";

        element.innerHTML = `

            <div>
                <b>${item.name}</b>
                <p>${formatPrice(item.price)} / ${item.unit}</p>
                <small>Miqdor: ${item.quantity}</small>
            </div>

            <div>
                <button data-action="minus" data-id="${item.id}">−</button>
                <button data-action="plus" data-id="${item.id}">+</button>
                <button data-action="remove" data-id="${item.id}">✕</button>
            </div>

        `;

        cartItems.appendChild(element);

    });

}


/* CART QUANTITY BUTTONS */

cartItems.addEventListener("click", event => {

    const button = event.target.closest("button");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    const item = cart.find(product => product.id === id);

    if (!item) return;

    if (action === "plus") {
        item.quantity++;
    }

    if (action === "minus") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.id !== id);
        }
    }

    if (action === "remove") {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();

});


/* OPEN CART */

cartBtn.addEventListener("click", () => {

    cartOverlay.classList.add("open");

    document.body.style.overflow = "hidden";

});


/* CLOSE CART */

function hideCart() {

    cartOverlay.classList.remove("open");

    document.body.style.overflow = "";

}

closeCart.addEventListener("click", hideCart);

cartOverlay.addEventListener("click", event => {

    if (event.target === cartOverlay) {
        hideCart();
    }

});


/* CHECKOUT OPEN */

checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Avval savatga mahsulot qo'shing!");
        return;
    }

    hideCart();

    checkoutOverlay.classList.add("open");

    document.body.style.overflow = "hidden";

});


/* CHECKOUT CLOSE */

function hideCheckout() {

    checkoutOverlay.classList.remove("open");

    document.body.style.overflow = "";

}

closeCheckout.addEventListener("click", hideCheckout);

checkoutOverlay.addEventListener("click", event => {

    if (event.target === checkoutOverlay) {
        hideCheckout();
    }

});


/* DELIVERY ADDRESS */

const deliveryType = document.getElementById("deliveryType");
const customerAddress = document.getElementById("customerAddress");

deliveryType.addEventListener("change", () => {

    const isDelivery = deliveryType.value === "delivery";

    customerAddress.required = isDelivery;
    customerAddress.disabled = !isDelivery;

    if (!isDelivery) {
        customerAddress.value = "";
    }

});


/* SUBMIT ORDER */

checkoutForm.addEventListener("submit", event => {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Savatcha bo'sh!");
        return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = customerAddress.value.trim();

    const delivery = deliveryType.value;
    const payment = document.getElementById("paymentType").value;

    if (!name || !phone) {
        alert("Ism va telefon raqamini kiriting!");
        return;
    }

    if (delivery === "delivery" && !address) {
        alert("Manzilingizni kiriting!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const orderProducts = cart.map(item => {

        return `${item.name} x ${item.quantity} = ${formatPrice(item.price * item.quantity)}`;

    }).join("\n");

    const orderText = `
MEVA MIX - BUYURTMA

Ism: ${name}
Telefon: ${phone}
Manzil: ${delivery === "delivery" ? address : "Borib olish"}

Yetkazish: ${delivery === "delivery" ? "Dostavka" : "Borib olish"}

To'lov: ${payment === "cash" ? "Naqd pul" : "Kartaga o'tkazish"}

MAHSULOTLAR:
${orderProducts}

JAMI: ${formatPrice(total)}
`;

    console.log(orderText);

    alert(
        "Buyurtma ma'lumotlari tayyor!\n\n" +
        "Jami: " + formatPrice(total) +
        "\n\nTelegram/backend ulanishi keyingi bosqichda qilinadi."
    );

    cart = [];

    updateCart();

    checkoutForm.reset();

    customerAddress.required = true;
    customerAddress.disabled = false;

    hideCheckout();

});


/* MOBILE MENU */

mobileMenu.addEventListener("click", () => {

    menu.classList.toggle("show");

    mobileMenu.textContent =
        menu.classList.contains("show") ? "✕" : "☰";

});


/* CLOSE MOBILE MENU ON LINK CLICK */

menu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        menu.classList.remove("show");

        mobileMenu.textContent = "☰";

    });

});


/* ESCAPE KEY */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        hideCart();
        hideCheckout();

        searchBox.classList.remove("show");

        menu.classList.remove("show");

    }

});


/* INITIALIZE */

showProducts();

updateCart();

console.log("🍓 MEVA MIX website successfully loaded!");

