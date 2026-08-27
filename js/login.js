const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("navbar-nav");
menuBtn.addEventListener("click", function(){
    navMenu.classList.toggle("active");
    const icon = this.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
});

document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const pass = document.getElementById("loginPass").value;
    const users = JSON.parse(localStorage.getItem("trendwear_users") || "[]");
    var found = null;
    for (var i = 0; i < users.length; i++) {
        if (users[i].email === email && users[i].password === pass) {
            found = users[i];
            break;
        }
    }
    if (found) {
        localStorage.setItem("trendwear_loggedin", JSON.stringify(found));
        alert("Welcome back, " + found.fName + "!");
        window.location.href = "../nav.html";
    } else {
        alert("Invalid email or password!");
    }
});