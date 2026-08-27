const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("navbar-nav");
menuBtn.addEventListener("click", function(){
    navMenu.classList.toggle("active");
    const icon = this.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
});

document.getElementById("signupForm").addEventListener("submit", function(e){
    e.preventDefault();
    const fName = document.getElementById("fName").value.trim();
    const lName = document.getElementById("lName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const pass = document.getElementById("signupPass").value;
    const cPass = document.getElementById("confirmPass").value;

    if (pass !== cPass) { alert("Passwords do not match!"); return; }
    if (pass.length < 6) { alert("Password must be at least 6 characters!"); return; }

    const users = JSON.parse(localStorage.getItem("trendwear_users") || "[]");
    if (users.some(function(u){ return u.email === email; })) {
        alert("Email already registered! Please login.");
        return;
    }
    users.push({ fName: fName, lName: lName, email: email, password: pass });
    localStorage.setItem("trendwear_users", JSON.stringify(users));
    localStorage.setItem("trendwear_loggedin", JSON.stringify({ fName: fName, lName: lName, email: email }));
    alert("Account created successfully!");
    window.location.href = "../nav.html";
});