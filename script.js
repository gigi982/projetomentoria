const hamburguer = document.getElementById("hamburguer");
const mobileMenu = document.getElementById("mobile-menu");
hamburguer.addEventListener("click", () => {
  mobileMenu.classList.toggle("menu-open");
});

const themeToggle = document.getElementById("themeToggle");
const body = document.body;
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
});

const backToTopBtn = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelectorAll('.nav a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    if (mobileMenu.classList.contains("menu-open")) {
      mobileMenu.classList.remove("menu-open");
    }
  });
});
