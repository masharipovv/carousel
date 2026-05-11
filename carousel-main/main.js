document.addEventListener("DOMContentLoaded", () => {

  // ===== MENU =====
  const bars = document.querySelector(".bars");
  const menu = document.querySelector(".menu");
  const closeBtn = document.querySelector(".close-btn");

 

  if (bars && menu) {
    bars.addEventListener("click", () => {
      menu.classList.add("show-menu");
    });
  }

  if (closeBtn && menu) {
    closeBtn.addEventListener("click", () => {
      menu.classList.remove("show-menu");
    });
  }

  // ===== CAROUSEL =====
  const carouselInner = document.querySelector(".carousel__inner");
  const slides = document.querySelectorAll(".carousel__slide");
  const dots = document.querySelectorAll(".dot");

  let current = 0;

  function updateSlide() {
    if (!carouselInner) return;

    carouselInner.style.transform = `translateX(-${current * 100}%)`;

    dots.forEach(d => d.classList.remove("active"));
    if (dots[current]) dots[current].classList.add("active");
  }

  function nextSlide() {
    current = (current + 1) % slides.length;
    updateSlide();
  }

  // dots click ishlashi
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      current = index;
      updateSlide();
    });
  });

  // start initial
  updateSlide();

  // auto slide (3 sekund)
  setInterval(nextSlide, 3000);

});



 const modal = document.getElementById("modal");
const signupBtn = document.querySelector(".signup");
const modalClose = document.getElementById("modalClose");

signupBtn.addEventListener("click", function (e) {
  e.preventDefault();
  modal.classList.add("show-modal");
});


modalClose.addEventListener("click", function () {
  modal.classList.remove("show-modal");
});


modal.addEventListener("click", function (e) {
  if (e.target === modal) {
    modal.classList.remove("show-modal");
  }
});




const modalLogin = document.getElementById("modalLogin");
const loginBtn = document.querySelector(".login");
const loginClose = document.getElementById("loginClose");


loginBtn.addEventListener("click", function (e) {
  e.preventDefault();
  modalLogin.classList.add("show-modal");
});


loginClose.addEventListener("click", function () {
  modalLogin.classList.remove("show-modal");
});


modalLogin.addEventListener("click", function (e) {
  if (e.target === modalLogin) {
    modalLogin.classList.remove("show-modal");
  }
});
 

const loginn = document.getElementById("loginn");

loginn.addEventListener("click", function (e) {
  e.preventDefault();
  modalLogin.classList.add("show-modal");

  modal.remove
});

