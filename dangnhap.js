const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const tabs = document.querySelectorAll(".tab-btn");

function showLogin(){
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
    tabs[0].classList.add("active");
    tabs[1].classList.remove("active");
}

function showRegister(){
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    tabs[1].classList.add("active");
    tabs[0].classList.remove("active");
}

document
.getElementById("register-form")
.addEventListener("submit",
function(event){
    event.preventDefault();
    alert("Đăng ký thành công!");
    window.location.href = "Thu.html";
});

document
.getElementById("login-form")
.addEventListener("submit",
function(event){
    event.preventDefault();
    alert("Đăng nhập thành công!");
    window.location.href = "Thu.html";
});