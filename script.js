// =========================
// ADD TO CART
// =========================

function addToCart(name, price, image){

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    name:name,
    price:price,
    image:image
  });

  localStorage.setItem("cart", JSON.stringify(cart));

  alert(name + " added to cart successfully!");

}

// =========================
// PRODUCT DETAILS PAGE
// =========================

const params = new URLSearchParams(window.location.search);

const productName = params.get("name");
const productPrice = params.get("price");
const productImage = params.get("image");
const productDesc = params.get("desc");

if(document.getElementById("product-name")){

  document.getElementById("product-name").innerHTML =
  productName;

  document.getElementById("product-price").innerHTML =
  "$" + productPrice;

  document.getElementById("product-image").src =
  productImage;

  document.getElementById("product-desc").innerHTML =
  productDesc;

  document.getElementById("add-cart-detail")
  .addEventListener("click", () => {

    addToCart(productName, productPrice, productImage);

  });

}

// =========================
// SHOW CART ITEMS
// =========================

const cartContainer = document.getElementById("cart-items");

if(cartContainer){

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let total = 0;

  cart.forEach((item,index) => {

    total += Number(item.price);

    cartContainer.innerHTML += `

      <div class="cart-item">

        <img src="${item.image}">

        <div>

          <h3>${item.name}</h3>

          <p>$${item.price}</p>

          <button onclick="removeItem(${index})">
            Remove
          </button>

        </div>

      </div>

    `;

  });

  document.getElementById("total-price").innerHTML =
  "Total: $" + total;

}

// =========================
// REMOVE ITEM
// =========================

function removeItem(index){

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.splice(index,1);

  localStorage.setItem("cart", JSON.stringify(cart));

  location.reload();

}