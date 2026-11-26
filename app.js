const initialProducts = [
 {id:1,name:"NOVA MOBILE PACK",category:"มือถือ",price:129,icon:"✦",tag:"ยอดนิยม",desc:"แพ็กเกจดิจิทัลสำหรับมือถือ รายละเอียดและเงื่อนไขแจ้งก่อนสั่งซื้อ"},
 {id:2,name:"AURORA APP PLUS",category:"มือถือ",price:89,icon:"◈",tag:"แนะนำ",desc:"บริการแอปพลิเคชันแบบดิจิทัล พร้อมคำแนะนำการใช้งาน"},
 {id:3,name:"PIXEL PRO TOOL",category:"คอมพิวเตอร์",price:199,icon:"⌘",tag:"PC",desc:"เครื่องมือดิจิทัลสำหรับคอมพิวเตอร์ โปรดตรวจสอบความเข้ากันได้"},
 {id:4,name:"ORBIT DESKTOP KIT",category:"คอมพิวเตอร์",price:249,icon:"▣",tag:"PC",desc:"ชุดเครื่องมือสำหรับเดสก์ท็อป พร้อมรายละเอียดการติดตั้ง"},
 {id:5,name:"STARTER ID CODE",category:"ไอดีและโค้ด",price:49,icon:"◇",tag:"มีสินค้า",desc:"รหัสดิจิทัลสำหรับเริ่มต้น ตรวจสอบเงื่อนไขก่อนทำรายการ"},
 {id:6,name:"PREMIUM ACCESS",category:"ไอดีและโค้ด",price:159,icon:"✧",tag:"พรีเมียม",desc:"สิทธิ์การเข้าถึงแบบดิจิทัล ระยะเวลาเป็นไปตามรายละเอียดสินค้า"},
 {id:7,name:"SETUP SERVICE",category:"บริการดิจิทัล",price:99,icon:"⚙",tag:"บริการ",desc:"บริการช่วยตั้งค่าและแนะนำการใช้งานผ่านช่องทางออนไลน์"},
 {id:8,name:"PRIORITY SUPPORT",category:"บริการดิจิทัล",price:79,icon:"☏",tag:"บริการ",desc:"บริการช่วยเหลือและตอบคำถามเกี่ยวกับรายการที่ซื้อ"}
];
let products = JSON.parse(localStorage.getItem("nexoraProducts") || "null") || initialProducts;
let cart = JSON.parse(localStorage.getItem("nexoraCart") || "{}");
let activeFilter = "ทั้งหมด";
const $ = s => document.querySelector(s);
const money = n => "฿" + Number(n).toLocaleString("th-TH",{minimumFractionDigits:2,maximumFractionDigits:2});
function save(){localStorage.setItem("nexoraCart",JSON.stringify(cart));localStorage.setItem("nexoraProducts",JSON.stringify(products));}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),2300)}
function renderProducts(){
 let q=$("#searchInput").value.toLowerCase();
 let list=products.filter(p=>(activeFilter==="ทั้งหมด"||p.category===activeFilter)&&(p.name+" "+p.desc+" "+p.category).toLowerCase().includes(q));
 const sort=$("#sortSelect").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 $("#productGrid").innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-visual"><span class="product-tag">${p.tag}</span>${p.icon}</div><div class="product-info"><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.desc)}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">＋ เพิ่มลงตะกร้า</button></div></div></article>`).join(""):`<div class="empty-state">ไม่พบสินค้าที่ค้นหา</div>`;
 $("#productStat").textContent=String(products.length).padStart(2,"0");
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function cartCount(){return Object.values(cart).reduce((a,b)=>a+b,0)}
function total(){return Object.entries(cart).reduce((sum,[id,qty])=>sum+(products.find(p=>p.id===Number(id))?.price||0)*qty,0)}
function renderCart(){
 $("#cartCount").textContent=cartCount();
 let entries=Object.entries(cart).filter(([id,qty])=>qty>0&&products.some(p=>p.id===Number(id)));
 $("#cartItems").innerHTML=entries.length?entries.map(([id,qty])=>{let p=products.find(x=>x.id===Number(id));return `<div class="cart-row"><div><b>${escapeHTML(p.name)}</b><small>${money(p.price)} / ชิ้น</small></div><div class="qty"><button data-qty="${id}" data-delta="-1">−</button><span>${qty}</span><button data-qty="${id}" data-delta="1">＋</button></div></div>`}).join(""):`<div class="empty">ยังไม่มีสินค้าในตะกร้า<br>เลือกสินค้าที่สนใจได้เลย</div>`;
 $("#cartTotal").textContent=money(total());$("#checkoutTotal").textContent=money(total());$("#checkoutBtn").disabled=!entries.length;$("#checkoutBtn").style.opacity=entries.length?1:.5;
}
function openPanel(el){$("#overlay").classList.add("show");el.classList.add(el.classList.contains("drawer")?"open":"show")}
function closePanels(){$("#overlay").classList.remove("show");document.querySelectorAll(".drawer,.modal").forEach(x=>x.classList.remove("open","show"))}
document.addEventListener("click",e=>{
 const add=e.target.closest("[data-add]");if(add){let id=add.dataset.add;cart[id]=(cart[id]||0)+1;save();renderCart();toast("เพิ่มสินค้าลงตะกร้าแล้ว");}
 const qty=e.target.closest("[data-qty]");if(qty){let id=qty.dataset.qty;cart[id]=(cart[id]||0)+Number(qty.dataset.delta);if(cart[id]<=0)delete cart[id];save();renderCart();}
 const filter=e.target.closest("[data-filter]");if(filter){activeFilter=filter.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===filter));renderProducts();}
 const cat=e.target.closest("[data-category]");if(cat){activeFilter=cat.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));renderProducts();$("#products").scrollIntoView({behavior:"smooth"});}
 if(e.target.matches("[data-close]")||e.target===$("#overlay"))closePanels();
});
$("#cartBtn").onclick=()=>{renderCart();openPanel($("#cartDrawer"))};
$("#loginBtn").onclick=()=>openPanel($("#loginModal"));
$("#checkoutBtn").onclick=()=>{if(cartCount())openPanel($("#checkoutModal"))};
$("#searchInput").addEventListener("input",renderProducts);$("#sortSelect").addEventListener("change",renderProducts);
$("#checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();const data=Object.fromEntries(new FormData(e.target));const order={id:"NX"+Date.now().toString().slice(-8),date:new Date().toISOString(),customer:data,items:Object.entries(cart).map(([id,qty])=>({product:products.find(p=>p.id===Number(id))?.name,qty})),total:total(),status:"รอตรวจสอบ"};
 const orders=JSON.parse(localStorage.getItem("nexoraOrders")||"[]");orders.unshift(order);localStorage.setItem("nexoraOrders",JSON.stringify(orders));cart={};save();renderCart();e.target.reset();closePanels();
 $("#checkoutModal").classList.remove("show");alert("สร้างคำสั่งซื้อเรียบร้อย (ตัวอย่าง)\\nเลขคำสั่งซื้อ: "+order.id+"\\nยอดรวม: "+money(order.total)+"\\n\\nข้อมูลถูกเก็บไว้ในเบราว์เซอร์เครื่องนี้เท่านั้น");toast("สร้างคำสั่งซื้อแล้ว");
});
$("#loginForm").addEventListener("submit",e=>{e.preventDefault();closePanels();e.target.reset();toast("ระบบสมาชิกยังเป็นตัวอย่างเท่านั้น")});
$("#mobileMenu").onclick=()=>$("#mainNav").classList.toggle("open");
$("#year").textContent=new Date().getFullYear();
renderProducts();renderCart();
