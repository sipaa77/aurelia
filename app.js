const products = [
    {
        id: 1,
        name: "Kalung Mutiara Celestine",
        category: "kalung",
        price: 385000,
        tag: "Terlaris",
        material: "18K Gold Vermeil & Mutiara Air Tawar",
        desc: "Kalung rantai halus dengan liontin mutiara air tawar alami yang memberikan kesan anggun dan klasik.",
        svg: `<svg width="120" height="120" viewBox="0 0 120 120"><path d="M20 20 Q60 95 100 20" fill="none" stroke="#B68D2C" stroke-width="2.5"/><circle cx="60" cy="68" r="11" fill="#FFFDF9" stroke="#B68D2C" stroke-width="2"/></svg>`
    },
    {
        id: 2,
        name: "Cincin Solitaire Lumina",
        category: "cincin",
        price: 295000,
        tag: "Baru",
        material: "Sterling Silver 925 Lapis Emas 18K",
        desc: "Cincin minimalis dengan mata batu zirkonia potong brilian yang memantulkan cahaya dari segala sudut.",
        svg: `<svg width="120" height="120" viewBox="0 0 120 120"><circle cx="60" cy="66" r="28" fill="none" stroke="#B68D2C" stroke-width="5"/><polygon points="60,26 68,36 60,44 52,36" fill="#FFFFFF" stroke="#B68D2C" stroke-width="2"/></svg>`
    },
    {
        id: 3,
        name: "Kalung Layering Aurelia",
        category: "kalung",
        price: 440000,
        tag: "Favorit",
        material: "18K Gold Plated Brass (Anti Karat)",
        desc: "Dua lapis rantai elegan dengan liontin koin ukiran matahari untuk tampilan modern sehari-hari.",
        svg: `<svg width="120" height="120" viewBox="0 0 120 120"><path d="M22 18 Q60 75 98 18" fill="none" stroke="#B68D2C" stroke-width="2"/><path d="M18 18 Q60 105 102 18" fill="none" stroke="#8F6C1B" stroke-width="2"/><circle cx="60" cy="68" r="10" fill="#E5C158" stroke="#8F6C1B" stroke-width="1.5"/></svg>`
    },
    {
        id: 4,
        name: "Cincin Twist Seraphina",
        category: "cincin",
        price: 260000,
        tag: "Minimalis",
        material: "18K Gold Vermeil",
        desc: "Desain cincin pilin lembut yang nyaman dipakai sendiri maupun ditumpuk (stacking) dengan cincin lain.",
        svg: `<svg width="120" height="120" viewBox="0 0 120 120"><ellipse cx="60" cy="62" rx="30" ry="22" fill="none" stroke="#B68D2C" stroke-width="5"/><ellipse cx="60" cy="62" rx="30" ry="22" transform="rotate(25 60 62)" fill="none" stroke="#E5C158" stroke-width="2.5"/></svg>`
    },
    {
        id: 5,
        name: "Gelang Rantai Vivienne",
        category: "gelang",
        price: 310000,
        tag: "Terlaris",
        material: "18K Gold Plated Stainless Steel",
        desc: "Gelang paperclip ringan dengan pengait kokoh dan panjang rantai yang dapat disesuaikan.",
        svg: `<svg width="120" height="120" viewBox="0 0 120 120"><ellipse cx="60" cy="60" rx="36" ry="24" fill="none" stroke="#B68D2C" stroke-width="4" stroke-dasharray="12 5"/></svg>`
    },
    {
        id: 6,
        name: "Anting Hoop Elise",
        category: "anting",
        price: 245000,
        tag: "Baru",
        material: "Sterling Silver 925 & Gold Vermeil",
        desc: "Anting hoop berongga yang sangat ringan di telinga dengan kilau halus untuk acara formal maupun kasual.",
        svg: `<svg width="120" height="120" viewBox="0 0 120 120"><circle cx="44" cy="62" r="20" fill="none" stroke="#B68D2C" stroke-width="4.5"/><circle cx="76" cy="62" r="20" fill="none" stroke="#B68D2C" stroke-width="4.5"/></svg>`
    }
];

let cart = JSON.parse(localStorage.getItem("aurelia_cart")) || [];
let currentFilter = "all";
let searchQuery = "";

const formatRupiah = (num) => "Rp " + num.toLocaleString("id-ID");

function renderProducts() {
    const grid = document.getElementById("productGrid");
    const filtered = products.filter(p => {
        const matchCat = currentFilter === "all" || p.category === currentFilter;
        const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#6B655E;">Produk tidak ditemukan.</p>`;
        return;
    }

    grid.innerHTML = filtered.map(product => `
        <article class="product-card">
            <div class="product-thumb" onclick="openModal(${product.id})">
                <span class="product-tag">${product.tag}</span>
                ${product.svg}
            </div>
            <div class="product-info">
                <span class="product-cat">${product.category}</span>
                <h3 class="product-title" onclick="openModal(${product.id})">${product.name}</h3>
                <div class="product-price">${formatRupiah(product.price)}</div>
                <div class="card-actions">
                    <button class="btn btn-primary btn-sm" onclick="addToCart(${product.id})">+ Keranjang</button>
                    <button class="btn btn-outline btn-sm" onclick="openModal(${product.id})">Detail</button>
                </div>
            </div>
        </article>
    `).join("");
}

function addToCart(id) {
    const item = cart.find(c => c.id === id);
    if (item) {
        item.qty += 1;
    } else {
        const product = products.find(p => p.id === id);
        cart.push({ ...product, qty: 1 });
    }
    saveAndRenderCart();
    openCart();
}

function updateQty(id, delta) {
    const idx = cart.findIndex(c => c.id === id);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
        cart.splice(idx, 1);
    }
    saveAndRenderCart();
}

function saveAndRenderCart() {
    localStorage.setItem("aurelia_cart", JSON.stringify(cart));
    const countEl = document.getElementById("cartCount");
    const itemsEl = document.getElementById("cartItems");
    const totalEl = document.getElementById("cartTotal");

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    countEl.textContent = totalQty;
    totalEl.textContent = formatRupiah(totalPrice);

    if (cart.length === 0) {
        itemsEl.innerHTML = `<p class="empty-msg">Keranjang belanja Anda masih kosong.</p>`;
        return;
    }

    itemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <span>${formatRupiah(item.price)}</span>
            </div>
            <div class="qty-controls">
                <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join("");
}

function openModal(id) {
    const p = products.find(item => item.id === id);
    if (!p) return;
    const modalBody = document.getElementById("modalBody");
    modalBody.innerHTML = `
        <div class="modal-grid">
            <div class="modal-art">${p.svg}</div>
            <div>
                <span class="subtitle">${p.category.toUpperCase()}</span>
                <h3 style="font-family:var(--font-serif); font-size:1.8rem; margin-bottom:8px;">${p.name}</h3>
                <p style="font-weight:600; color:var(--gold-dark); margin-bottom:12px;">${formatRupiah(p.price)}</p>
                <p style="font-size:0.92rem; color:var(--text-muted); margin-bottom:12px;">${p.desc}</p>
                <p style="font-size:0.85rem; margin-bottom:20px;"><strong>Material:</strong> ${p.material}</p>
                <button class="btn btn-primary btn-block" onclick="addToCart(${p.id}); closeModal();">Tambah ke Keranjang</button>
            </div>
        </div>
    `;
    document.getElementById("productModal").classList.add("open");
}

function closeModal() {
    document.getElementById("productModal").classList.remove("open");
}

function openCart() {
    document.getElementById("cartDrawer").classList.add("open");
    document.getElementById("drawerBackdrop").classList.add("open");
}

function closeCart() {
    document.getElementById("cartDrawer").classList.remove("open");
    document.getElementById("drawerBackdrop").classList.remove("open");
}

// Event Listeners
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderProducts();
    });
});

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("drawerBackdrop").addEventListener("click", closeCart);
document.getElementById("closeModal").addEventListener("click", closeModal);

document.getElementById("searchToggle").addEventListener("click", () => {
    const bar = document.getElementById("searchBar");
    bar.classList.toggle("active");
    if (bar.classList.contains("active")) {
        document.getElementById("searchInput").focus();
    }
});

document.getElementById("closeSearch").addEventListener("click", () => {
    document.getElementById("searchBar").classList.remove("active");
    searchQuery = "";
    document.getElementById("searchInput").value = "";
    renderProducts();
});

document.getElementById("searchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
});

document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("active");
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Keranjang Anda masih kosong.");
        return;
    }
    const lines = cart.map(i => `- ${i.name} (${i.qty}x) = ${formatRupiah(i.price * i.qty)}`).join("%0A");
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const msg = `Halo AURELIA Jewelry, saya ingin memesan:%0A${lines}%0A%0ATotal: ${formatRupiah(total)}`;
    window.open(`https://wa.me/6281234567890?text=${msg}`, "_blank");
});

// Initialize
renderProducts();
saveAndRenderCart();
