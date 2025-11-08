let currentIndex = 0;
const items = document.querySelectorAll(".carousel-item");
const totalItems = items.length;

function changeSlide() {
  currentIndex = (currentIndex + 1) % totalItems;
  const carousel = document.querySelector(".carousel");
  carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
}

setInterval(changeSlide, 3000);
