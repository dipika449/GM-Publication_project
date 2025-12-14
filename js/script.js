// Login / Logout toggle
let isLogin = false;
document.getElementById("loginBtn").onclick = function() {
  isLogin = !isLogin;
  this.innerText = isLogin ? "Logout" : "Login";
};

// Menu toggle
document.querySelector(".gm-menu").addEventListener("click", function() {
  const sidebar = document.querySelector(".gm-sidebar");
  if(sidebar.style.display === "block"){
      sidebar.style.display = "none";
  } else {
      sidebar.style.display = "block";
  }
});

// Slider
let images = ["images/ad1.jpg", "images/ad2.jpg", "images/ad3.jpg"];
let i = 0;
setInterval(() => {
  i = (i + 1) % images.length;
  document.getElementById("sliderImg").src = images[i];
}, 3000);

// Copy referral code
function copyCode() {
  let code = document.getElementById("refCode");
  code.select();
  code.setSelectionRange(0, 99999); // mobile support
  document.execCommand("copy");
  alert("Referral code copied!");
}
