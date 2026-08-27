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