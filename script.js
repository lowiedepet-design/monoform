const products = [
 {id:'stickers',name:'MONO Stickers',price:3.50,type:'physical',category:'STICKER SET',symbol:'M/',desc:'A set of clean, monochrome stickers made to add a quiet graphic detail to your everyday items.',delivery:'Physical product — shipping details would be confirmed by the store.'},
 {id:'keychain',name:'MONO Keychain',price:5.00,type:'physical',category:'EVERYDAY OBJECT',symbol:'MF',desc:'A minimal keychain concept with a simple mark and an understated finish.',delivery:'Physical product — shipping details would be confirmed by the store.'},
 {id:'planner',name:'Weekly Planner',price:2.50,type:'digital',category:'DIGITAL DOWNLOAD',symbol:'W.',desc:'A simple weekly planning layout to organise tasks, priorities and the small details of your week.',delivery:'Digital concept — no file download is enabled in this demo.'},
 {id:'wallpaper',name:'Wallpaper Pack',price:2.00,type:'digital',category:'DIGITAL DOWNLOAD',symbol:'///',desc:'A set of monochrome-inspired phone wallpaper concepts with clean shapes and plenty of space.',delivery:'Digital concept — no file download is enabled in this demo.'},
 {id:'cards',name:'MONO Cards',price:4.00,type:'physical',category:'PAPER GOODS',symbol:'01',desc:'Minimal monochrome cards for notes, messages and everyday moments.',delivery:'Physical product — shipping details would be confirmed by the store.'},
 {id:'tracker',name:'Habit Tracker',price:2.50,type:'digital',category:'DIGITAL DOWNLOAD',symbol:'+1',desc:'A straightforward habit-tracking layout designed to make routines easy to see at a glance.',delivery:'Digital concept — no file download is enabled in this demo.'}
];
let cart = [];
let activeFilter = 'all';
let modalProduct = null;
const money = n => new Intl.NumberFormat('nl-BE',{style:'currency',currency:'EUR'}).format(n);
const grid = document.getElementById('productGrid');
function renderProducts(){
 const shown = products.filter(p=>activeFilter==='all'||p.type===activeFilter);
 document.getElementById('productTotal').textContent=String(shown.length).padStart(2,'0')+' PRODUCTS';
 grid.innerHTML=shown.map(p=>`<article class="product-card">
  <div class="product-visual" data-view="${p.id}" role="button" tabindex="0" aria-label="Bekijk ${p.name}">
   <span class="product-label">${p.category}</span><span class="product-symbol">${p.symbol}</span><span class="quick-view">QUICK VIEW ↗</span>
  </div>
  <div class="product-meta"><div><h3>${p.name}</h3><p>${p.type==='digital'?'DIGITAL PRODUCT':'PHYSICAL PRODUCT'}</p></div><strong>${money(p.price)}</strong></div>
  <button class="add-small" data-add="${p.id}">ADD TO BAG ＋</button>
 </article>`).join('');
}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});renderCart();toast(products.find(p=>p.id===id).name+' added to your bag');}
function renderCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0);
 document.getElementById('cartCount').textContent=count;
 const el=document.getElementById('cartItems');
 if(!cart.length){el.innerHTML='<p class="cart-empty">Your bag is currently empty.</p>';}
 else{el.innerHTML=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-line"><div class="cart-thumb">${p.symbol}</div><div><h3>${p.name}</h3><p>${money(p.price)} · ${p.type==='digital'?'DIGITAL':'PHYSICAL'}</p><div class="quantity"><button data-qty="${p.id}" data-change="-1" aria-label="Verlaag aantal">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-change="1" aria-label="Verhoog aantal">＋</button></div><button class="remove" data-remove="${p.id}">REMOVE</button></div><strong>${money(p.price*x.qty)}</strong></div>`}).join('');}
 document.getElementById('cartSubtotal').textContent=money(cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0));
}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),2100);}
function openCart(){document.getElementById('cartDrawer').classList.add('open');document.getElementById('cartDrawer').setAttribute('aria-hidden','false');document.getElementById('overlay').classList.add('show');}
function closeCart(){document.getElementById('cartDrawer').classList.remove('open');document.getElementById('cartDrawer').setAttribute('aria-hidden','true');document.getElementById('overlay').classList.remove('show');}
function openProduct(id){const p=products.find(x=>x.id===id);if(!p)return;modalProduct=p;document.getElementById('modalArt').textContent=p.symbol;document.getElementById('modalType').textContent=p.category;document.getElementById('modalName').textContent=p.name;document.getElementById('modalPrice').textContent=money(p.price);document.getElementById('modalDescription').textContent=p.desc;document.getElementById('modalDelivery').textContent=p.delivery;document.getElementById('productModal').classList.add('show');}
function closeProduct(){document.getElementById('productModal').classList.remove('show');}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');activeFilter=b.dataset.filter;renderProducts();}));
grid.addEventListener('click',e=>{const add=e.target.closest('[data-add]');const view=e.target.closest('[data-view]');if(add)addToCart(add.dataset.add);else if(view)openProduct(view.dataset.view);});
grid.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-view]')){e.preventDefault();openProduct(e.target.dataset.view);}});
document.getElementById('openCart').addEventListener('click',openCart);
document.getElementById('closeCart').addEventListener('click',closeCart);
document.getElementById('continueShopping').addEventListener('click',closeCart);
document.getElementById('overlay').addEventListener('click',closeCart);
document.getElementById('cartItems').addEventListener('click',e=>{const q=e.target.closest('[data-qty]');const r=e.target.closest('[data-remove]');if(q){const item=cart.find(x=>x.id===q.dataset.qty);item.qty+=Number(q.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id);renderCart();}if(r){cart=cart.filter(x=>x.id!==r.dataset.remove);renderCart();}});
document.getElementById('closeModal').addEventListener('click',closeProduct);
document.getElementById('productModal').addEventListener('click',e=>{if(e.target.id==='productModal')closeProduct();});
document.getElementById('modalAdd').addEventListener('click',()=>{if(modalProduct)addToCart(modalProduct.id);closeProduct();});
document.getElementById('checkoutButton').addEventListener('click',()=>toast('Demo only — no payment or order has been placed.'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();closeProduct();}});
renderProducts();renderCart();
