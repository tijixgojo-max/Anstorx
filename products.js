
if(sessionStorage.getItem("anStorxEntryPassed") !== "true"){
 location.replace("customer-login.html");
}


const products = [
 {
  id: 101,
  name: "Striped Shirt",
  price: 1299,
  category: "Clothing",
  sizes: ["S", "M", "L", "XL", "XXL"],
  images: [
   "images/striped-1.jpg",
   "images/striped-2.jpg",
   "images/striped-3.jpg",
   "images/striped-4.jpg"
  ]
 },
 {
  id: 102,
  name: "White Jeans",
  price: 999,
  category: "Clothing",
  sizes: [],
  images: [
   "images/jeans-1.jpg",
   "images/jeans-2.jpg",
   "images/jeans-hem.jpg"
  ]
 },
 {
  id: 103,
  name: "White Band-Collar Shirt",
  price: 1449,
  category: "Clothing",
  sizes: ["S", "M", "L", "XL", "XXL"],
  images: [
   "images/white-shirt-1.jpg",
   "images/white-shirt-2.jpg",
   "images/white-shirt-3.jpg",
   "images/white-shirt-4.jpg"
  ]
 },
 {
  id: 104,
  name: "Maroon Shirt",
  price: 1399,
  category: "Clothing",
  sizes: ["S", "M", "L", "XL", "XXL"],
  images: [
   "images/maroon-1.jpg",
   "images/maroon-2.jpg",
   "images/maroon-3.jpg"
  ]
 },
 {
  id: 105,
  name: "Black Long Coat",
  price: 1999,
  category: "Clothing",
  sizes: ["XL", "XXL"],
  images: [
   "images/coat-1.jpg",
   "images/coat-2.jpg"
  ]
 },
 {
  id: 106,
  name: "Black 3-Piece Suit",
  price: 1199,
  category: "Clothing",
  sizes: ["XL"],
  images: [
   "images/suit-1.jpg",
   "images/suit-2.jpg"
  ]
 },
 {
  id: 107,
  name: "Black Oxford Shoes",
  price: 2000,
  category: "Footwear",
  sizes: ["6", "7", "8", "9", "10", "11"],
  images: [
   "images/oxford-1.jpg",
   "images/oxford-2.jpg"
  ]
 },
 {
  id: 108,
  name: "Black Utility Pants",
  price: 1999,
  category: "Clothing",
  sizes: ["S", "M", "L", "XL", "XXL"],
  images: [
   "images/black-utility-pants-1.jpg",
   "images/black-utility-pants-2.jpg",
   "images/black-utility-pants-3.jpg",
   "images/black-utility-pants-4.jpg"
  ]
 },
 {
  id: 109,
  name: "Charcoal Cargo Jeans",
  price: 899,
  category: "Clothing",
  sizes: ["S", "M", "L", "XL", "XXL"],
  images: [
   "images/charcoal-cargo-jeans-1.jpg",
   "images/charcoal-cargo-jeans-2.jpg",
   "images/charcoal-cargo-jeans-3.jpg",
   "images/charcoal-cargo-jeans-4.jpg"
  ]
 }
];


const money=p=>"₹"+p.price.toLocaleString("en-IN");
const buyable=p=>p.sizes.length>0;

let selectedSize="",frame=0,startX=null;
let selectedProduct=null;

function safeText(value){
 return String(value).replace(/[&<>"']/g,c=>({
 "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
 })[c]);
}

function renderProducts(){
 const query=document.getElementById("search").value.toLowerCase();
 const category=document.getElementById("category").value;

 let list=products.filter(p=>
  p.name.toLowerCase().includes(query)&&
  (category==="All"||p.category===category)
 );

 const sort=document.getElementById("sort").value;
 if(sort==="low")list.sort((a,b)=>a.price-b.price);
 if(sort==="high")list.sort((a,b)=>b.price-a.price);

 document.getElementById("productGrid").innerHTML=list.map(p=>`
  <article class="card">
   <div class="card-img">
    <img src="${p.images[0]}" alt="${safeText(p.name)}" loading="lazy">
    <span class="tag">${safeText(p.category.toUpperCase())}</span>
   </div>
   <div class="card-info">
    <small>AN.STORX SIGNATURE</small>
    <h3>${safeText(p.name)}</h3>
    <div class="price">${money(p)}</div>
    <div class="actions">
     <button class="view-btn" onclick="openDetails(${p.id})">VIEW PRODUCT</button>
     <button class="cart-btn" onclick="openDetails(${p.id})" ${buyable(p)?"":"disabled"}>
      ${buyable(p)?"SELECT SIZE":"COMING SOON"}
     </button>
    </div>
   </div>
  </article>
 `).join("")||"<p>No products found.</p>";
}

function openDetails(id){
 selectedProduct=products.find(p=>p.id===id);
 if(!selectedProduct)return;

 document.getElementById("detailName").textContent=selectedProduct.name;
 document.getElementById("detailPrice").textContent=money(selectedProduct);
 document.getElementById("mainPhoto").src=selectedProduct.images[0];

 document.getElementById("thumbs").innerHTML=selectedProduct.images.map((src,i)=>`
  <img src="${src}" class="${i===0?"active":""}" alt="Product image ${i+1}"
   onclick="changePhoto(${i})">
 `).join("");

 frame=0;
 selectedSize="";

 const cartBtn=document.getElementById("detailCart");
 cartBtn.disabled=!buyable(selectedProduct);
 cartBtn.textContent=buyable(selectedProduct)?"ADD TO CART":"COMING SOON";
 cartBtn.onclick=()=>addToCart(id);

 document.getElementById("sizes").innerHTML=selectedProduct.sizes.map(s=>
  `<button onclick="pickSize('${s}',this)">${s}</button>`
 ).join("");

 document.getElementById("detail3D").onclick=spin;
 document.getElementById("detailModal").classList.add("open");
 document.body.style.overflow="hidden";
}

function changePhoto(index){
 frame=index;
 document.getElementById("mainPhoto").src=selectedProduct.images[index];
 document.querySelectorAll(".thumbs img").forEach((img,i)=>
  img.classList.toggle("active",img===document.querySelectorAll(".thumbs img")[index])
 );
}

function turn(d){
 const el=document.getElementById("mainPhoto");
 const n=selectedProduct.images.length;
 el.style.transform=`perspective(900px) rotateY(${d*70}deg)`;
 setTimeout(()=>{
  changePhoto((frame+d+n)%n);
  el.style.transform="";
 },180);
}

function spin(){
 const p=selectedProduct;
 let k=0;
 const t=setInterval(()=>{
  if(p!==selectedProduct){clearInterval(t);return;}
  turn(1);
  if(++k>=p.images.length)clearInterval(t);
 },700);
}

function pickSize(size,el){
 selectedSize=size;
 document.querySelectorAll(".sizes button").forEach(b=>
  b.classList.toggle("active",b===el)
 );
}

const photo=document.getElementById("mainPhoto");
photo.draggable=false;
photo.onpointerdown=e=>startX=e.clientX;
photo.onpointerup=e=>{
 if(startX===null)return;
 const d=e.clientX-startX;
 startX=null;
 if(Math.abs(d)>30)turn(d<0?1:-1);
};

function addToCart(id){
 if(!selectedSize){
  alert("Pehle size chunein.");
  return;
 }

 let cart=[];
 try{
  cart=JSON.parse(localStorage.getItem("anStorxCart"))||[];
 }catch(e){}

 const item=cart.find(x=>
  Number(x.id)===Number(id)&&x.size===selectedSize
 );

 if(item)item.qty=(Number(item.qty)||0)+1;
 else cart.push({id:id,qty:1,size:selectedSize});

 localStorage.setItem("anStorxCart",JSON.stringify(cart));
 alert("Added to your AN.STORX cart!");
}

function closeModal(id){
 document.getElementById(id).classList.remove("open");
 selectedProduct=null;
 document.body.style.overflow="";
}

function outsideClose(event,id){
 if(event.target.id===id)closeModal(id);
}

document.addEventListener("keydown",e=>{
 if(e.key==="Escape")closeModal("detailModal");
});

renderProducts();
