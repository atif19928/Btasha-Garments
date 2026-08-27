// ============ MENU TOGGLE ============
var menuBtn = document.getElementById("menu-btn");
var navMenu = document.getElementById("navbar-nav");
if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", function(){
        navMenu.classList.toggle("active");
        var icon = this.querySelector("i");
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
    });
}

// ============ SCROLL REVEAL ============
var observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
        if(entry.isIntersecting) entry.target.classList.add("visible");
        else entry.target.classList.remove("visible");
    });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(function(el){ observer.observe(el); });

// ============ CART BADGE ============
var cartData = JSON.parse(localStorage.getItem("tw_cart_items") || "[]");
var cartCount = cartData.reduce(function(sum, item) { return sum + item.qty; }, 0);
var badge = document.getElementById("cartBadge");
if (badge) {
    badge.textContent = cartCount;
    if (cartCount > 0) badge.classList.add("show");
}

// ============ RENDER CART ITEMS ============
var cartItemsEl = document.getElementById("cartItems");
var cartSummary = document.getElementById("cartSummary");
var subtotalEl = document.getElementById("subtotal");
var shippingEl = document.getElementById("shippingCost");
var taxEl = document.getElementById("taxAmount");
var totalEl = document.getElementById("total");
var promoApplied = false;
var promoDiscount = 0;

function renderCart() {
    if (!cartItemsEl) return;
    cartItemsEl.innerHTML = "";

    if (cartData.length === 0) {
        cartItemsEl.innerHTML =
            '<div class="cart-empty">' +
                '<i class="fa-solid fa-bag-shopping"></i>' +
                '<h3>Your cart is empty</h3>' +
                '<p>Looks like you haven\'t added anything yet</p>' +
                '<a href="../nav.html" class="view-more-btn" style="max-width:220px;margin:0 auto;display:block;text-decoration:none;"><span>Start Shopping <i class="fa-solid fa-arrow-right"></i></span></a>' +
            '</div>';
        if (cartSummary) cartSummary.style.display = "none";
        updateSummary();
        return;
    }

    if (cartSummary) cartSummary.style.display = "block";

    cartData.forEach(function(item, index) {
        var div = document.createElement("div");
        div.className = "cart-item reveal visible";
        div.setAttribute("data-index", index);
        div.innerHTML =
            '<button class="remove-btn" title="Remove" data-index="' + index + '"><i class="fa-solid fa-xmark"></i></button>' +
            '<div class="item-img"><img src="' + item.image + '" alt="' + item.name + '"></div>' +
            '<div class="item-info">' +
                '<div class="item-category">' + item.category + '</div>' +
                '<h5>' + item.name + '</h5>' +
                '<div class="item-price">$' + item.price.toFixed(2) + '</div>' +
            '</div>' +
            '<div class="qty-controls">' +
                '<button class="qty-minus" data-index="' + index + '">&#8722;</button>' +
                '<span class="qty">' + item.qty + '</span>' +
                '<button class="qty-plus" data-index="' + index + '">+</button>' +
            '</div>' +
            '<div class="item-total">$' + (item.price * item.qty).toFixed(2) + '</div>';
        cartItemsEl.appendChild(div);
    });

    attachCartEvents();
    updateSummary();
}

function attachCartEvents() {
    document.querySelectorAll(".qty-plus").forEach(function(btn){
        btn.addEventListener("click", function(){
            var idx = parseInt(this.getAttribute("data-index"));
            cartData[idx].qty++;
            localStorage.setItem("tw_cart_items", JSON.stringify(cartData));
            cartCount = cartData.reduce(function(s, i) { return s + i.qty; }, 0);
            if (badge) { badge.textContent = cartCount; }
            renderCart();
        });
    });
    document.querySelectorAll(".qty-minus").forEach(function(btn){
        btn.addEventListener("click", function(){
            var idx = parseInt(this.getAttribute("data-index"));
            if (cartData[idx].qty > 1) {
                cartData[idx].qty--;
                localStorage.setItem("tw_cart_items", JSON.stringify(cartData));
                cartCount = cartData.reduce(function(s, i) { return s + i.qty; }, 0);
                if (badge) { badge.textContent = cartCount; }
                renderCart();
            }
        });
    });
    document.querySelectorAll(".remove-btn").forEach(function(btn){
        btn.addEventListener("click", function(){
            var idx = parseInt(this.getAttribute("data-index"));
            var itemEl = this.closest(".cart-item");
            itemEl.style.opacity = "0";
            itemEl.style.transform = "translateX(40px)";
            itemEl.style.transition = "0.3s ease";
            setTimeout(function(){
                cartData.splice(idx, 1);
                localStorage.setItem("tw_cart_items", JSON.stringify(cartData));
                cartCount = cartData.reduce(function(s, i) { return s + i.qty; }, 0);
                if (badge) { badge.textContent = cartCount; if (cartCount === 0) badge.classList.remove("show"); }
                renderCart();
            }, 300);
        });
    });
}

function updateSummary() {
    var subtotal = 0;
    cartData.forEach(function(item) {
        subtotal += item.price * item.qty;
    });
    var shipping = subtotal > 0 ? 5.99 : 0;
    var tax = subtotal * 0.09;
    var discount = promoApplied ? subtotal * promoDiscount : 0;
    var total = subtotal - discount + shipping + tax;
    if (subtotalEl) subtotalEl.textContent = "$" + (subtotal - discount).toFixed(2);
    if (shippingEl) shippingEl.textContent = "$" + shipping.toFixed(2);
    if (taxEl) taxEl.textContent = "$" + tax.toFixed(2);
    if (totalEl) totalEl.textContent = "$" + total.toFixed(2);
}

renderCart();

// ============ PROMO CODE ============
var promoBtn = document.getElementById("promoBtn");
if (promoBtn) {
    promoBtn.addEventListener("click", function(){
        var input = document.getElementById("promoInput");
        var code = input.value.trim().toUpperCase();
        if (code === "TREND40") {
            promoApplied = true;
            promoDiscount = 0.40;
            updateSummary();
            this.textContent = "40% Applied!";
            this.style.background = "#2ecc71";
            input.disabled = true;
        } else if (code === "SUMMER30") {
            promoApplied = true;
            promoDiscount = 0.30;
            updateSummary();
            this.textContent = "30% Applied!";
            this.style.background = "#2ecc71";
            input.disabled = true;
        } else {
            alert("Invalid promo code. Try SUMMER30 or TREND40");
        }
    });
}
