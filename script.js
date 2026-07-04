// ===================== PRODUCTS =====================

const products = [
{
id:1,
name:"Laptop",
price:850,
category:"Electronics",
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
description:"Powerful laptop for work and gaming."
},
{
id:2,
name:"Smartphone",
price:650,
category:"Electronics",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
description:"Latest Android smartphone with amazing camera."
},
{
id:3,
name:"Headphones",
price:120,
category:"Electronics",
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
description:"Wireless headphones with deep bass."
},
{
id:4,
name:"Sneakers",
price:90,
category:"Fashion",
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
description:"Comfortable sports sneakers."
},
{
id:5,
name:"T-Shirt",
price:30,
category:"Fashion",
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
description:"Premium cotton t-shirt."
},
{
id:6,
name:"Backpack",
price:60,
category:"Accessories",
image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
description:"Stylish travel backpack."
},
{
id:7,
name:"Watch",
price:180,
category:"Accessories",
image:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500",
description:"Luxury wrist watch."
},
{
id:8,
name:"Sunglasses",
price:75,
category:"Accessories",
image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
description:"UV protected sunglasses."
}
];

// ===================== CART =====================

let cart=[];

const container=document.getElementById("product-container");
const cartItems=document.getElementById("cart-items");
const cartCount=document.getElementById("cart-count");
const total=document.getElementById("total");

// ===================== DISPLAY PRODUCTS =====================

function displayProducts(list){

container.innerHTML="";

list.forEach(product=>{

container.innerHTML+=`

<div class="card">

<img src="${product.image}" loading="lazy">

<div class="card-content">

<h3>${product.name}</h3>

<p class="category">${product.category}</p>

<p class="price">$${product.price}</p>

<button onclick="viewProduct(${product.id})">
View Details
</button>

<button onclick="addToCart(${product.id})">
Add To Cart
</button>

</div>

</div>

`;

});

}

// ===================== SEARCH =====================

function searchProducts(){

const text=document
.getElementById("search")
.value
.toLowerCase();

const result=products.filter(product=>

product.name.toLowerCase().includes(text)

);

displayProducts(result);

}

// ===================== FILTER =====================

function filterProducts(category){

if(category==="All"){

displayProducts(products);

return;

}

const result=products.filter(product=>

product.category===category

);

displayProducts(result);

}

// ===================== ADD CART =====================

function addToCart(id){

const product=products.find(p=>p.id===id);

cart.push(product);

updateCart();

}

// ===================== UPDATE CART =====================

function updateCart(){

cartItems.innerHTML="";

let sum=0;

cart.forEach((item,index)=>{

sum+=item.price;

cartItems.innerHTML+=`

<div class="cart-item">

<div>

<h4>${item.name}</h4>

<p>$${item.price}</p>

</div>

<button onclick="removeCart(${index})">

Remove

</button>

</div>

`;

});

cartCount.innerHTML=cart.length;

total.innerHTML="Total : $"+sum;

}

// ===================== REMOVE =====================

function removeCart(index){

cart.splice(index,1);

updateCart();

}

// ===================== MODAL =====================

function viewProduct(id){

const product=products.find(p=>p.id===id);

const modal=document.getElementById("product-modal");

const body=document.getElementById("modal-body");

body.innerHTML=`

<img src="${product.image}">

<h2>${product.name}</h2>

<h3 style="color:#00c896">$${product.price}</h3>

<p><b>Category:</b> ${product.category}</p>

<br>

<p>${product.description}</p>

<br>

<button onclick="addToCart(${product.id})">

Add To Cart

</button>

`;

modal.style.display="block";

}

// ===================== CLOSE MODAL =====================

function closeModal(){

document.getElementById("product-modal").style.display="none";

}

window.onclick=function(event){

const modal=document.getElementById("product-modal");

if(event.target==modal){

modal.style.display="none";

}

}

// ===================== CONTACT FORM =====================

const form=document.querySelector("form");

form.addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Your message has been sent.");

form.reset();

});

// ===================== START =====================

displayProducts(products);