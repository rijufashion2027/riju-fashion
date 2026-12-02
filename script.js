
const products = [
 {id:1,name:"Classic T-Shirt",cat:"Men",price:499},
 {id:2,name:"Premium Shirt",cat:"Men",price:799},
 {id:3,name:"Denim Jeans",cat:"Men",price:999},
 {id:4,name:"Fashion Dress",cat:"Women",price:1199},
 {id:5,name:"Women's Top",cat:"Women",price:599},
 {id:6,name:"Kids Clothing",cat:"Kids",price:399},
 {id:7,name:"Sport Shoes",cat:"Shoes",price:1499},
 {id:8,name:"Casual Sneakers",cat:"Shoes",price:1299},
 {id:9,name:"Fashion Backpack",cat:"Bags",price:699},
 {id:10,name:"Ladies Handbag",cat:"Bags",price:899},
 {id:11,name:"Classic Watch",cat:"Accessories",price:999},
 {id:12,name:"Sunglasses",cat:"Accessories",price:499}
];

let cart = [];
let wishlist = [];
let currentFilter = "All";
let discount = 0;

function render() {
 const search = document.getElementById("search").value.toLowerCase();

 const list = products.filter(p =>
  (currentFilter === "All" || p.cat === currentFilter) &&
  p.name.toLowerCase().includes(search)
 );

 document.getElementById("productList").innerHTML =
 list.map(p => `
 <div class="product">
 <h3>${p.name}</h3>
 <p class="price">₹${p.price}</p>
 <button onclick="buyNow(${p.id})">BUY NOW</button>
 <button onclick="addCart(${p.id})">ADD TO CART</button>
 <button onclick="addWish(${p.id})">❤️ WISHLIST</button>
 </div>
 `).join("") || "No products found";
}

function filter(cat) {
 currentFilter = cat;
 render();
}

function addCart(id) {
 const p = products.find(x => x.id === id);
 const item = cart.find(x => x.id === id);

 if (item) item.qty++;
 else cart.push({...p,qty:1});

 updateCart();
 alert(p.name + " added to cart!");
}

function removeCart(id) {
 cart = cart.filter(p => p.id !== id);
 updateCart();
}

function changeQty(id,amount) {
 const item = cart.find(p => p.id === id);
 if (!item) return;

 item.qty += amount;

 if (item.qty <= 0) {
  removeCart(id);
 } else {
  updateCart();
 }
}

function updateCart() {
 const count = cart.reduce((s,p) => s+p.qty,0);

 document.getElementById("count").innerText = count;

 document.getElementById("cartItems").innerHTML =
 cart.map(p => `
 <div class="cartitem">
 <span>${p.name}<br>₹${p.price} × ${p.qty}</span>
 <div>
 <button onclick="changeQty(${p.id},1)">+</button>
 <button onclick="changeQty(${p.id},-1)">-</button>
 <button onclick="removeCart(${p.id})">Remove</button>
 </div>
 </div>
 `).join("") || "Your cart is empty.";

 const total = cart.reduce((s,p) => s+p.price*p.qty,0);

 document.getElementById("total").innerText =
 "Total: ₹" + Math.max(0,total-discount);
}

function addWish(id) {
 if (!wishlist.includes(id)) {
  wishlist.push(id);
  alert("Added to Wishlist!");
 } else {
  alert("Already in Wishlist!");
 }
}

function showWishlist() {
 const names = wishlist.map(id =>
  products.find(p => p.id === id).name
 );

 alert(names.length ? names.join("\n") : "Wishlist is empty!");
}

function buyNow(id) {
 addCart(id);
 document.getElementById("cart").scrollIntoView();
}

function applyCoupon() {
 const code = document.getElementById("coupon").value.trim().toUpperCase();
 const total = cart.reduce((s,p) => s+p.price*p.qty,0);

 if (code === "RIJU10" && total > 0) {
  discount = Math.round(total * 0.10);
  document.getElementById("discountMsg").innerText =
  "10% Discount Applied!";
 } else {
  discount = 0;
  document.getElementById("discountMsg").innerText =
  "Invalid Coupon Code!";
 }

 updateCart();
}

function toggleDark() {
 document.body.classList.toggle("dark");
}

function showCart() {
 document.getElementById("cart").scrollIntoView();
}

function checkout() {
 if (cart.length === 0) {
  alert("Your cart is empty!");
  return;
 }

 alert("Your order summary is ready. Real payment and delivery are not connected yet.");
}

function showDetails(id) {
 const p = products.find(x => x.id === id);

 document.getElementById("modalContent").innerHTML = `
 <h2>${p.name}</h2>
 <h3>₹${p.price}</h3>
 <button onclick="addCart(${id});closeModal()">Add to Cart</button>
 <button onclick="closeModal()">Close</button>
 `;

 document.getElementById("modal").style.display = "flex";
}

function closeModal() {
 document.getElementById("modal").style.display = "none";
}

render();
updateCart();
