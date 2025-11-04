// ✅ Firebase Config
var firebaseConfig = {
  apiKey: "AIzaSyBFW3pQSRFWOpB1G9oOd-OpptKHXi4UTQo",
  authDomain: "velvet-whisk-web.firebaseapp.com",
  databaseURL: "https://velvet-whisk-web-default-rtdb.firebaseio.com",
  projectId: "velvet-whisk-web",
  storageBucket: "velvet-whisk-web.firebasestorage.app",
  messagingSenderId: "804200516195",
  appId: "1:804200516195:web:0a002959b562a252510656"
};
firebase.initializeApp(firebaseConfig);
var database = firebase.database();

// ✅ Cart from localStorage
var cart = JSON.parse(localStorage.getItem("cart")) || [];

document.addEventListener("DOMContentLoaded", function () {
  var items = document.querySelectorAll(".item");
  var checkoutBtn = document.getElementById("checkout-btn");

  items.forEach(function (itemDiv) {
    var name = itemDiv.getAttribute("data-name");
    var price = parseInt(itemDiv.getAttribute("data-price"));
    var addBtn = itemDiv.querySelector(".add-btn");

    // ✅ Quantity Controls
    var controlsDiv = document.createElement("div");
    controlsDiv.className = "quantity-controls";
    controlsDiv.style.display = "none";

    var minusBtn = document.createElement("button");
    minusBtn.textContent = "–";
    minusBtn.className = "qty-btn";

    var qtyDisplay = document.createElement("span");
    qtyDisplay.textContent = "1";
    qtyDisplay.className = "qty-display";

    var plusBtn = document.createElement("button");
    plusBtn.textContent = "+";
    plusBtn.className = "qty-btn";

    var deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "del-btn";

    controlsDiv.appendChild(minusBtn);
    controlsDiv.appendChild(qtyDisplay);
    controlsDiv.appendChild(plusBtn);
    controlsDiv.appendChild(deleteBtn);
    itemDiv.appendChild(controlsDiv);

    // ✅ If item already in cart (show controls)
    var existing = cart.find(x => x.name === name);
    if (existing) {
      addBtn.style.display = "none";
      controlsDiv.style.display = "flex";
      qtyDisplay.textContent = existing.qty;
    }

    // ✅ Add Button Click
    addBtn.addEventListener("click", function () {
      addBtn.style.display = "none";
      controlsDiv.style.display = "flex";

      var existing = cart.find(x => x.name === name);
      if (existing) {
        existing.qty++;
      } else {
        cart.push({ name: name, price: price, qty: 1 });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
    });

    // ✅ Plus Button
    plusBtn.addEventListener("click", function () {
      var existing = cart.find(x => x.name === name);
      if (existing) {
        existing.qty++;
        qtyDisplay.textContent = existing.qty;
        localStorage.setItem("cart", JSON.stringify(cart));
      }
    });

    // ✅ Minus Button
    minusBtn.addEventListener("click", function () {
      var existing = cart.find(x => x.name === name);
      if (existing) {
        if (existing.qty > 1) {
          existing.qty--;
          qtyDisplay.textContent = existing.qty;
        } else {
          cart = cart.filter(x => x.name !== name);
          controlsDiv.style.display = "none";
          addBtn.style.display = "inline-block";
        }
        localStorage.setItem("cart", JSON.stringify(cart));
      }
    });

    // ✅ Delete Button
    deleteBtn.addEventListener("click", function () {
      cart = cart.filter(x => x.name !== name);
      controlsDiv.style.display = "none";
      addBtn.style.display = "inline-block";
      localStorage.setItem("cart", JSON.stringify(cart));
    });
  });

  // ✅ Checkout Button
  checkoutBtn.addEventListener("click", function () {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    window.location.href = "../contact.html";
  });
});