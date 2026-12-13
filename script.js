const products = [
 {id:1,name:"Celeste Pendant",category:"kalung",price:89000,badge:"BEST SELLER",art:"necklace"},
 {id:2,name:"Daisy Bloom Ring",category:"cincin",price:65000,badge:"NEW",art:"ring"},
 {id:3,name:"Golden Hour Bracelet",category:"gelang",price:79000,badge:"",art:"bracelet"},
 {id:4,name:"Pearl Muse Earrings",category:"anting",price:72000,badge:"FAVORITE",art:"earrings"},
 {id:5,name:"Luna Layer Necklace",category:"kalung",price:99000,badge:"",art:"layer"},
 {id:6,name:"Twinkle Band",category:"cincin",price:59000,badge:"",art:"band"},
 {id:7,name:"Charm Link Bracelet",category:"gelang",price:85000,badge:"",art:"chain"},
 {id:8,name:"Mini Star Studs",category:"anting",price:55000,badge:"",art:"studs"}
];
const money=n=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
function artSvg(type){
 const gold="#c49a50",light="#f5dfa0",white="#fff8e7";
 const shapes={
 necklace:`<path d="M35 15 C55 100 85 120 100 120 C115 120 145 100 165 15" fill="none" stroke="${gold}" stroke-width="4"/><circle cx="100" cy="125" r="24" fill="${light}" stroke="${gold}" stroke-width="3"/><circle cx="100" cy="125" r="14" fill="${white}"/><path d="M100 113 L104 123 L115 125 L106 132 L108 143 L100 137 L92 143 L94 132 L85 125 L96 123Z" fill="${gold}"/>`,
 ring:`<ellipse cx="100" cy="110" rx="48" ry="35" fill="none" stroke="${gold}" stroke-width="14"/><ellipse cx="100" cy="110" rx="48" ry="35" fill="none" stroke="${light}" stroke-width="5"/><path d="M100 48 L119 67 L100 86 L81 67Z" fill="${white}" stroke="${gold}" stroke-width="3"/>`,
 bracelet:`<circle cx="100" cy="100" r="57" fill="none" stroke="${gold}" stroke-width="12" stroke-dasharray="4 5"/><circle cx="100" cy="100" r="57" fill="none" stroke="${light}" stroke-width="3"/><circle cx="100" cy="43" r="12" fill="${white}" stroke="${gold}" stroke-width="3"/>`,
 earrings:`<g fill="none" stroke="${gold}" stroke-width="4"><path d="M65 35 C40 45 48 85 65 85 C82 85 90 45 65 35Z"/><path d="M135 35 C110 45 118 85 135 85 C152 85 160 45 135 35Z"/></g><circle cx="65" cy="105" r="22" fill="${white}" stroke="${gold}" stroke-width="3"/><circle cx="135" cy="105" r="22" fill="${white}" stroke="${gold}" stroke-width="3"/>`,
 layer:`<path d="M30 12 C45 110 80 130 100 130 C120 130 155 110 170 12" fill="none" stroke="${gold}" stroke-width="3"/><path d="M50 12 C60 85 90 105 100 105 C110 105 140 85 150 12" fill="none" stroke="${gold}" stroke-width="3"/><circle cx="100" cy="135" r="20" fill="${white}" stroke="${gold}" stroke-width="3"/>`,
 band:`<ellipse cx="100" cy="105" rx="53" ry="40" fill="none" stroke="${gold}" stroke-width="13"/><ellipse cx="100" cy="105" rx="53" ry="40" fill="none" stroke="${light}" stroke-width="4"/><circle cx="100" cy="57" r="9" fill="${white}" stroke="${gold}" stroke-width="3"/>`,
 chain:`<circle cx="100" cy="100" r="55" fill="none" stroke="${gold}" stroke-width="5" stroke-dasharray="11 6"/><circle cx="100" cy="100" r="55" fill="none" stroke="${light}" stroke-width="2"/><heart transform="translate(85 83) scale(.8)" fill="${white}" stroke="${gold}" stroke-width="3"/>`,
 studs:`<g fill="${white}" stroke="${gold}" stroke-width="3"><circle cx="65" cy="75" r="28"/><circle cx="135" cy="75" r="28"/></g><g fill="${light}"><path d="M65 53 L71 69 L87 75 L71 81 L65 97 L59 81 L43 75 L59 69Z"/><path d="M135 53 L141 69 L157 75 L141 81 L135 97 L129 81 L113 75 L129 69Z"/></g>`
 };
 return `<svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${light}"/><stop offset="1" stop-color="${gold}"/></linearGradient></defs>${shapes[type]||shapes.necklace}</svg>`;
}
let cart={};
const grid=document.getElementById("product-grid");
function renderProducts(filter="all"){
 grid.innerHTML=products.filter(p=>filter==="all"||p.category===filter).map(p=>`<article class="product-card"><div class="product-image">${p.badge?`<span class="badge">${p.badge}</span>`:""}${artSvg(p.art)}</div><div class="product-info"><span class="category">${p.category}</span><h3>${p.name}</h3><div class="price">${money(p.price)}</div><button class="add-button" data-add="${p.id}">+ Tambahkan ke keranjang</button></div></article>`).join("");
}
renderProducts();
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");btn.classList.add("active");renderProducts(btn.dataset.filter)}));
function addToCart(id){cart[id]=(cart[id]||0)+1;renderCart();openCart();}
function renderCart(){
 const ids=Object.keys(cart);document.getElementById("cart-count").textContent=ids.reduce((sum,id)=>sum+cart[id],0);
 document.getElementById("cart-total").textContent=money(ids.reduce((sum,id)=>sum+products.find(p=>p.id==id).price*cart[id],0));
 const box=document.getElementById("cart-items");
 box.innerHTML=ids.length?ids.map(id=>{let p=products.find(x=>x.id==id);return `<div class="cart-item"><div><strong>${p.name}</strong><small>${money(p.price)} · ${p.category}</small></div><div class="quantity"><button data-minus="${id}" aria-label="Kurangi">−</button><span>${cart[id]}</span><button data-plus="${id}" aria-label="Tambah">+</button></div></div>`}).join(""):`<p class="empty-cart">Keranjang masih kosong. Yuk, temukan favoritmu!</p>`;
}
function openCart(){document.getElementById("cart-drawer").classList.add("open");document.getElementById("cart-overlay").classList.add("open");document.getElementById("cart-drawer").setAttribute("aria-hidden","false")}
function closeCart(){document.getElementById("cart-drawer").classList.remove("open");document.getElementById("cart-overlay").classList.remove("open");document.getElementById("cart-drawer").setAttribute("aria-hidden","true")}
grid.addEventListener("click",e=>{let b=e.target.closest("[data-add]");if(b)addToCart(+b.dataset.add)});
document.getElementById("cart-items").addEventListener("click",e=>{let plus=e.target.closest("[data-plus]"),minus=e.target.closest("[data-minus]");if(plus){cart[plus.dataset.plus]++;renderCart()}if(minus){let id=minus.dataset.minus;cart[id]--;if(cart[id]<=0)delete cart[id];renderCart()}});
document.getElementById("cart-open").addEventListener("click",openCart);document.getElementById("cart-close").addEventListener("click",closeCart);document.getElementById("cart-overlay").addEventListener("click",closeCart);
document.getElementById("checkout").addEventListener("click",()=>{
 const ids=Object.keys(cart);if(!ids.length){alert("Keranjangmu masih kosong.");return}
 const lines=ids.map(id=>{const p=products.find(x=>x.id==id);return `${p.name} x${cart[id]} — ${money(p.price*cart[id])}`});
 const total=ids.reduce((s,id)=>s+products.find(p=>p.id==id).price*cart[id],0);
 const message=`Halo Aurelia! Saya ingin memesan:\\n${lines.join("\\n")}\\nSubtotal: ${money(total)}\\nMohon info ketersediaan dan ongkir ya.`;
 // Replace the placeholder number below with the shop's WhatsApp number (country code, no +).
 const whatsappNumber="6281234567890";
 window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,"_blank");
});
document.getElementById("newsletter-form").addEventListener("submit",e=>{e.preventDefault();document.getElementById("newsletter-message").textContent="Terima kasih! Kamu sudah masuk daftar kabar Aurelia ♡";e.target.reset()});
document.getElementById("year").textContent=new Date().getFullYear();
