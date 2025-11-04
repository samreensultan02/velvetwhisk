var firebaseConfig = {
  apiKey: "AIzaSyBFW3pQSRFWOpB1G9oOd-OpptKHXi4UTQo",
  authDomain: "velvet-whisk-web.firebaseapp.com",
  databaseURL: "https://velvet-whisk-web-default-rtdb.firebaseio.com",
  projectId: "velvet-whisk-web",
  storageBucket: "velvet-whisk-web.firebasestorage.app",
  messagingSenderId: "804200516195",
  appId: "1:804200516195:web:0a002959b562a252510656"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
var database = firebase.database();

document.addEventListener("DOMContentLoaded", function() {
  var orderItemsDiv = document.getElementById("order-items");
  var deliveryFee = 50;
  var grandTotalEl = document.getElementById("grand-total");
  var placeOrderBtn = document.getElementById("place-order");

  //  Function to load cart data from localStorage
  function loadCartData() {
    var cart = JSON.parse(localStorage.getItem("cart")) || [];
    orderItemsDiv.innerHTML = "";
    var total = 0;

    cart.forEach(function(item, index) {
      var div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <p>${item.name} - ₹${item.price}</p>
        <div class="qty-controls">
          <button class="qty-btn minus" data-index="${index}">-</button>
          <span class="qty">${item.quantity}</span>
          <button class="qty-btn plus" data-index="${index}">+</button>
          <button class="del-btn" data-index="${index}">Delete</button>
        </div>
      `;
      orderItemsDiv.appendChild(div);
      total += item.price * item.quantity;
    });

    var grandTotal = total + deliveryFee;
    grandTotalEl.textContent = grandTotal;
  }

  // Quantity and Delete button handlers
  orderItemsDiv.addEventListener("click", function(e) {
    var cart = JSON.parse(localStorage.getItem("cart")) || [];
    var index = e.target.dataset.index;

    if (e.target.classList.contains("plus")) {
      cart[index].quantity++;
    } else if (e.target.classList.contains("minus") && cart[index].quantity > 1) {
      cart[index].quantity--;
    } else if (e.target.classList.contains("del-btn")) {
      cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    loadCartData();
  });

  // Place Order button functionality
  placeOrderBtn.addEventListener("click", function() {
    var name = document.getElementById("name").value;
    var phone = document.getElementById("phone").value;
    var address = document.getElementById("address").value;
    var cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (!name || !phone || !address || cart.length === 0) {
      alert("Please fill all fields and add items before placing an order!");
      return;
    }

    var orderData = {
      name: name,
      phone: phone,
      address: address,
      items: cart,
      grandTotal: document.getElementById("grand-total").textContent,
      date: new Date().toLocaleString()
    };

    database.ref("orders").push(orderData)
      .then(function() {
        alert("Order placed successfully!");
        localStorage.removeItem("cart");
        loadCartData();
      })
      .catch(function(error) {
        console.error("Error saving order:", error);
      });
  });

  // Load cart on page load
  loadCartData();
});