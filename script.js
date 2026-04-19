const products = [
{
id:1,
name:"Smartphone",
price:300,
category:"electronics",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
description:"High quality smartphone with camera"
},
{
id:2,
name:"Laptop",
price:800,
category:"electronics",
image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
description:"Powerful laptop"
},
{
id:3,
name:"Shirt",
price:25,
category:"clothing",
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
description:"Cotton shirt"
},
{
id:4,
name:"Shoes",
price:60,
category:"clothing",
image:"https://images.unsplash.com/photo-1528701800489-20be3c8e7b3b",
description:"Running shoes"
},
{
id:5,
name:"Headphones",
price:120,
category:"electronics",
image:"https://images.unsplash.com/photo-1518444028785-8f6f8c2f1d2b",
description:"Noise cancelling"
},
{
id:6,
name:"Watch",
price:150,
category:"electronics",
image:"https://images.unsplash.com/photo-1519741497674-611481863552",
description:"Smart watch"
},
{
id:7,
name:"Jacket",
price:90,
category:"clothing",
image:"https://images.unsplash.com/photo-1520975916090-3105956dac38",
description:"Winter jacket"
},
{
id:8,
name:"Backpack",
price:40,
category:"clothing",
image:"https://images.unsplash.com/photo-1506744038136-46273834b3fb",
description:"Travel bag"
}
];

// CART
function getCart(){
return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart){
localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(id){
let cart = getCart();
let item = cart.find(i=>i.id===id);

if(item) item.qty++;
else cart.push({id, qty:1});

saveCart(cart);
updateCartCount();
alert("Added to cart");
}

function updateCartCount(){
let cart = getCart();
let count = cart.reduce((sum,i)=>sum+i.qty,0);
let el = document.getElementById("cart-count");
if(el) el.innerText = count;
}

// DISPLAY
function displayProducts(list, containerId){
let container = document.getElementById(containerId);
if(!container) return;

container.innerHTML = list.map(p=>`
<div class="card">
<a href="product-detail.html?id=${p.id}">
<img src="${p.image}">
<h3>${p.name}</h3>
</a>
<p>$${p.price}</p>
<button onclick="addToCart(${p.id})">Add to Cart</button>
</div>
`).join("");
}

// DETAIL PAGE
function displayProductDetail(){
let params = new URLSearchParams(window.location.search);
let id = parseInt(params.get("id"));

let product = products.find(p=>p.id===id);
let container = document.getElementById("product-detail");

if(product){
container.innerHTML = `
<div class="detail">
<img src="${product.image}">
<div>
<h2>${product.name}</h2>
<p>${product.description}</p>
<h3>$${product.price}</h3>
<button onclick="addToCart(${product.id})">Add to Cart</button>
</div>
</div>
`;
}
}

// FILTER
function filterProducts(){
let search = document.getElementById("search").value.toLowerCase();
let category = document.getElementById("category-filter").value;

let filtered = products.filter(p =>
p.name.toLowerCase().includes(search) &&
(category==="all" || p.category===category)
);

displayProducts(filtered,"product-list");
}

// CART PAGE
function displayCart(){
let cart = getCart();
let container = document.getElementById("cart-items");
let total = 0;

if(!container) return;

container.innerHTML = cart.map(item=>{
let p = products.find(pr=>pr.id===item.id);
total += p.price * item.qty;

return `
<div class="cart-item">
<img src="${p.image}" width="80">
<div>
<h3>${p.name}</h3>
<p>$${p.price} x ${item.qty}</p>
</div>
</div>`;
}).join("");

document.getElementById("total").innerText = total;
}

// INIT
document.addEventListener("DOMContentLoaded",()=>{
updateCartCount();

displayProducts(products.slice(0,4),"featured-products");
displayProducts(products,"product-list");

let search = document.getElementById("search");
let filter = document.getElementById("category-filter");

if(search) search.addEventListener("input",filterProducts);
if(filter) filter.addEventListener("change",filterProducts);

displayProductDetail();
displayCart();
});