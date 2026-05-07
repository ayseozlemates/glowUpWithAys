function register() {
  const user = {
    username: document.getElementById("username").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  };

  localStorage.setItem("user_" + user.email, JSON.stringify(user));
  alert("Kayıt başarılı!");
  window.location.href = "login.html";
}

function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const user = JSON.parse(localStorage.getItem("user_" + email));

  if(user && user.password === password){
    sessionStorage.setItem("loggedInUser", user.email);
    sessionStorage.setItem("loggedInUserName", user.username);
    alert("Giriş başarılı!");
    window.location.href = "dashboard.html";
  } else {
    alert("Hatalı giriş veya kayıt bulunamadı!");
  }
}

function logout() {
  sessionStorage.removeItem("loggedInUser");
  sessionStorage.removeItem("loggedInUserName");
  alert("Çıkış yapıldı!");
  window.location.href = "login.html";
}

// Tüm sayfalarda navbar'ı güncelle
document.addEventListener("DOMContentLoaded", () => {
  const loggedInName = sessionStorage.getItem("loggedInUserName");
  const loginBtn = document.getElementById("loginBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const userNameSpan = document.getElementById("userName");

  if (loggedInName) {
    if(loginBtn) loginBtn.style.display = "none";
    if(logoutBtn) logoutBtn.style.display = "inline-block";
    if(userNameSpan) userNameSpan.textContent = "Hoşgeldin, " + loggedInName;
  } else {
    if(loginBtn) loginBtn.style.display = "inline-block";
    if(logoutBtn) logoutBtn.style.display = "none";
    if(userNameSpan) userNameSpan.textContent = "";
  }
});

function toggleMobileMenu() {
  const menu = document.getElementById('mobileNav');
  if (menu) {
    menu.classList.toggle('active');
  }
}