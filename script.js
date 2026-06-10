const slides = Array.from(document.querySelectorAll(".slide"));
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const fullscreenButton = document.getElementById("fullscreen");
const counter = document.getElementById("counter");
const progressBar = document.getElementById("progressBar");
const deck = document.getElementById("deck");

let current = 0;

function showSlide(index) {
  current = Math.max(0, Math.min(index, slides.length - 1));

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === current);
  });

  counter.textContent = `${current + 1} / ${slides.length}`;
  progressBar.style.width = `${((current + 1) / slides.length) * 100}%`;
  prevButton.disabled = current === 0;
  nextButton.disabled = current === slides.length - 1;
}

function nextSlide() {
  showSlide(current + 1);
}

function prevSlide() {
  showSlide(current - 1);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
    event.preventDefault();
    nextSlide();
  }

  if (event.key === "ArrowLeft" || event.key === "PageUp") {
    event.preventDefault();
    prevSlide();
  }

  if (event.key === "Home") {
    event.preventDefault();
    showSlide(0);
  }

  if (event.key === "End") {
    event.preventDefault();
    showSlide(slides.length - 1);
  }
});

prevButton.addEventListener("click", prevSlide);
nextButton.addEventListener("click", nextSlide);

fullscreenButton.addEventListener("click", async () => {
  if (!document.fullscreenElement) {
    await document.documentElement.requestFullscreen();
    return;
  }

  await document.exitFullscreen();
});

document.querySelectorAll(".image-shell img").forEach((image) => {
  image.addEventListener("error", () => {
    image.closest(".image-shell").classList.add("missing");
  });
});

let touchStartX = 0;

deck.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

deck.addEventListener("touchend", (event) => {
  const distance = event.changedTouches[0].screenX - touchStartX;

  if (Math.abs(distance) < 60) {
    return;
  }

  if (distance < 0) {
    nextSlide();
  } else {
    prevSlide();
  }
}, { passive: true });

showSlide(0);
