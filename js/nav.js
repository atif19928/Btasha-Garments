// Sale Popup
setTimeout(function(){ document.getElementById("saleOverlay").classList.add("open"); }, 3500);
document.getElementById("popupClose").addEventListener("click", function(){
    document.getElementById("saleOverlay").classList.remove("open");
});
document.getElementById("saleOverlay").addEventListener("click", function(e){
    if(e.target===this) this.classList.remove("open");
});

// Mobile Menu
const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("navbar-nav");
menuBtn.addEventListener("click", function(){
    navMenu.classList.toggle("active");
    const icon = this.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
});

// Scroll Reveal - triggers every time
const observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
        if(entry.isIntersecting) entry.target.classList.add("visible");
        else entry.target.classList.remove("visible");
    });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(function(el){ observer.observe(el); });

// Hero Banner Carousel
(function(){
    var track = document.getElementById("heroTrack");
    var dots = document.querySelectorAll("#heroDots .h-dot");
    var prev = document.getElementById("heroPrev");
    var next = document.getElementById("heroNext");
    var progress = document.getElementById("heroProgress");
    var slides = track ? track.querySelectorAll(".hero-banner-slide") : [];
    if (!track || slides.length === 0) return;
    var current = 0;
    var total = slides.length;
    var autoTimer;
    var progressTimer;
    var interval = 5000;

    function goTo(index) {
        if (index < 0) index = total - 1;
        if (index >= total) index = 0;
        slides[current].classList.remove("active");
        current = index;
        slides[current].classList.add("active");
        track.style.transform = "translateX(-" + (current * 100) + "%)";
        dots.forEach(function(d, i) {
            d.classList.toggle("active", i === current);
        });
        resetProgress();
    }

    function resetProgress() {
        if (!progress) return;
        progress.style.transition = "none";
        progress.style.width = "0%";
        setTimeout(function(){
            progress.style.transition = "width " + interval + "ms linear";
            progress.style.width = "100%";
        }, 50);
    }

    function startAuto() {
        stopAuto();
        resetProgress();
        progress.style.transition = "width " + interval + "ms linear";
        progress.style.width = "100%";
        autoTimer = setInterval(function(){ goTo(current + 1); }, interval);
    }

    function stopAuto() {
        clearInterval(autoTimer);
        if (progress) {
            var computed = getComputedStyle(progress).width;
            progress.style.transition = "none";
            progress.style.width = computed;
        }
    }

    if (prev) prev.addEventListener("click", function(){ stopAuto(); goTo(current - 1); startAuto(); });
    if (next) next.addEventListener("click", function(){ stopAuto(); goTo(current + 1); startAuto(); });
    dots.forEach(function(dot) {
        dot.addEventListener("click", function(){
            stopAuto();
            goTo(parseInt(this.getAttribute("data-index")));
            startAuto();
        });
    });

    startAuto();
})();

// Color & Size Selection
document.querySelectorAll(".color-dot").forEach(function(dot) {
    dot.addEventListener("click", function(){
        var parent = this.closest(".color-options");
        parent.querySelectorAll(".color-dot").forEach(function(d){ d.classList.remove("active"); });
        this.classList.add("active");
    });
});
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

// Offer Code Copy
document.getElementById("offerCode")?.addEventListener("click", function(){
    navigator.clipboard.writeText(this.textContent).then(() => {
        const orig = this.textContent;
        this.textContent = "Copied!";
        this.style.background = "rgba(46,204,113,0.2)";
        this.style.borderColor = "#2ecc71";
        setTimeout(() => {
            this.textContent = orig;
            this.style.background = "";
            this.style.borderColor = "";
        }, 1500);
    });
});

// Live Counter
function animateCounter(el, target) {
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(function(){
        current += step;
        if(current >= target) { current = target; clearInterval(timer); }
        el.textContent = current + "+";
    }, 25);
}
const counterEl = document.querySelector(".trust-grid .trust-item:last-child h6");
if(counterEl) {
    const counterObserver = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
            if(entry.isIntersecting) {
                animateCounter(counterEl, 50000);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    counterObserver.observe(counterEl);
}

// ============ SUMMER CODE COPY (one-time) ============
var summerCopyBtn = document.getElementById("summerCodeCopy");
if (summerCopyBtn) {
    summerCopyBtn.addEventListener("click", function(){
        var btn = this;
        navigator.clipboard.writeText("SUMMER30").then(function(){
            btn.classList.add("copied");
            btn.innerHTML = '<i class="fa-solid fa-check"></i>';
            var msg = document.getElementById("summerCopiedMsg");
            if (msg) msg.classList.add("show");
        });
    });
}