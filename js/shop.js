const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("navbar-nav");
menuBtn.addEventListener("click", function(){
    navMenu.classList.toggle("active");
    const icon = this.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
});
const observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
        if(entry.isIntersecting) entry.target.classList.add("visible");
        else entry.target.classList.remove("visible");
    });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(function(el){ observer.observe(el); });

// Category Filter + Scroll to Section
document.querySelectorAll(".filter-btn").forEach(function(btn){
    btn.addEventListener("click", function(){
        document.querySelectorAll(".filter-btn").forEach(function(b){ b.classList.remove("active"); });
        this.classList.add("active");
        var filter = this.getAttribute("data-filter");
        document.querySelectorAll(".shop-section").forEach(function(section){
            if (filter === "all" || section.getAttribute("data-category") === filter) {
                section.style.display = "block";
            } else {
                section.style.display = "none";
            }
        });
        if (filter !== "all") {
            var target = document.querySelector('.shop-section[data-category="' + filter + '"]');
            if (target) {
                setTimeout(function(){
                    target.scrollIntoView({ behavior: "smooth", block: "start" });
                }, 100);
            }
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    });
});

// Color Selection
document.querySelectorAll(".color-dot").forEach(function(dot) {
    dot.addEventListener("click", function(){
        var parent = this.closest(".color-options");
        parent.querySelectorAll(".color-dot").forEach(function(d){ d.classList.remove("active"); });
        this.classList.add("active");
    });
});

// Size Selection
document.querySelectorAll(".size-btn").forEach(function(btn) {
    btn.addEventListener("click", function(){
        var parent = this.closest(".size-options");
        parent.querySelectorAll(".size-btn").forEach(function(b){ b.classList.remove("active"); });
        this.classList.add("active");
    });
});

// ============ CART SYSTEM ============
var cartData = JSON.parse(localStorage.getItem("tw_cart_items") || "[]");
var cartCount = cartData.reduce(function(sum, item) { return sum + item.qty; }, 0);

function saveCart() {
    localStorage.setItem("tw_cart_items", JSON.stringify(cartData));
    cartCount = cartData.reduce(function(sum, item) { return sum + item.qty; }, 0);
    localStorage.setItem("tw_cart_count", cartCount);
}

function updateCartBadge() {
    var badge = document.getElementById("cartBadge");
    if (!badge) return;
    badge.textContent = cartCount;
    if (cartCount > 0) {
        badge.classList.add("show");
    } else {
        badge.classList.remove("show");
    }
}
updateCartBadge();

function showToast(msg) {
    var toast = document.getElementById("cartToast");
    if (!toast) return;
    toast.querySelector("span").textContent = msg || "Added to cart!";
    toast.classList.add("show");
    setTimeout(function(){ toast.classList.remove("show"); }, 2500);
}

// ============ CART MODAL ============
var modal = document.getElementById("cartModal");
var modalImg = document.getElementById("cartModalImg");
var modalCat = document.getElementById("cartModalCat");
var modalName = document.getElementById("cartModalName");
var modalPrice = document.getElementById("cartModalPrice");
var modalRating = document.getElementById("cartModalRating");
var modalSizes = document.getElementById("cartModalSizes");
var modalColors = document.getElementById("cartModalColors");
var qtyNum = document.getElementById("qtyNum");
var modalTotal = document.getElementById("cartModalTotal");
var basePrice = 0;
var selectedQty = 1;

function openCartModal(card) {
    var img = card.querySelector(".img-wrap img");
    var cat = card.querySelector(".category");
    var name = card.querySelector("h5");
    var price = card.querySelector(".price");
    var rating = card.querySelector(".rating");
    var sizes = card.querySelectorAll(".size-options .size-btn");
    var colors = card.querySelectorAll(".color-options .color-dot");

    modalImg.src = img ? img.src : "";
    modalCat.textContent = cat ? cat.textContent : "";
    modalName.textContent = name ? name.textContent : "";

    var priceText = price ? price.textContent.trim() : "$0";
    basePrice = parseFloat(priceText.replace(/[^0-9.]/g, "")) || 0;
    modalPrice.textContent = "$" + basePrice.toFixed(2);
    modalTotal.textContent = "$" + basePrice.toFixed(2);
    selectedQty = 1;
    qtyNum.textContent = "1";

    if (rating) {
        modalRating.innerHTML = rating.innerHTML;
    }

    modalSizes.innerHTML = "";
    sizes.forEach(function(s) {
        var btn = document.createElement("button");
        btn.className = "modal-size-btn" + (s.classList.contains("active") ? " active" : "");
        btn.textContent = s.textContent;
        btn.addEventListener("click", function(){
            modalSizes.querySelectorAll(".modal-size-btn").forEach(function(b){ b.classList.remove("active"); });
            btn.classList.add("active");
        });
        modalSizes.appendChild(btn);
    });

    modalColors.innerHTML = "";
    colors.forEach(function(c) {
        var dot = document.createElement("span");
        dot.className = "modal-color-dot" + (c.classList.contains("active") ? " active" : "");
        dot.style.background = c.style.background;
        dot.addEventListener("click", function(){
            modalColors.querySelectorAll(".modal-color-dot").forEach(function(d){ d.classList.remove("active"); });
            dot.classList.add("active");
        });
        modalColors.appendChild(dot);
    });

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeCartModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
}

document.getElementById("cartModalClose").addEventListener("click", closeCartModal);
modal.addEventListener("click", function(e) { if (e.target === this) closeCartModal(); });

document.getElementById("qtyMinus").addEventListener("click", function(){
    if (selectedQty > 1) { selectedQty--; qtyNum.textContent = selectedQty; updateTotal(); }
});
document.getElementById("qtyPlus").addEventListener("click", function(){
    if (selectedQty < 10) { selectedQty++; qtyNum.textContent = selectedQty; updateTotal(); }
});

function updateTotal() {
    var total = basePrice * selectedQty;
    modalTotal.textContent = "$" + total.toFixed(2);
}

document.getElementById("cartModalAdd").addEventListener("click", function(){
    var item = {
        name: modalName.textContent,
        category: modalCat.textContent,
        price: basePrice,
        image: modalImg.src,
        qty: selectedQty
    };
    var existing = cartData.find(function(c){ return c.name === item.name; });
    if (existing) {
        existing.qty += selectedQty;
    } else {
        cartData.push(item);
    }
    saveCart();
    updateCartBadge();
    closeCartModal();
    showToast(modalName.textContent + " added to cart!");
});

document.getElementById("cartModalBuy").addEventListener("click", function(){
    var item = {
        name: modalName.textContent,
        category: modalCat.textContent,
        price: basePrice,
        image: modalImg.src,
        qty: selectedQty
    };
    var existing = cartData.find(function(c){ return c.name === item.name; });
    if (existing) {
        existing.qty += selectedQty;
    } else {
        cartData.push(item);
    }
    saveCart();
    updateCartBadge();
    closeCartModal();
    window.location.href = "cart.html";
});

// Attach Add to Cart button listeners
document.querySelectorAll(".product-card .add-cart").forEach(function(btn) {
    btn.addEventListener("click", function(e) {
        e.preventDefault();
        var card = this.closest(".product-card");
        openCartModal(card);
    });
});

// Open modal on image click
document.querySelectorAll(".product-card .img-wrap").forEach(function(wrap) {
    wrap.addEventListener("click", function(e) {
        e.preventDefault();
        var card = this.closest(".product-card");
        openCartModal(card);
    });
});

// ============ AUTO-FILTER FROM URL HASH ============
(function(){
    var hash = window.location.hash.replace("#","");
    if (!hash) return;
    var targetBtn = document.querySelector('.filter-btn[data-filter="' + hash + '"]');
    if (targetBtn) {
        setTimeout(function(){
            targetBtn.click();
        }, 300);
    }
})();