const carousel = document.getElementById("carousel");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const scrollAmount = 280;

prevBtn.addEventListener("click", () => {
  carousel.scrollBy({ left: -scrollAmount, behavior: "smooth" });
});

nextBtn.addEventListener("click", () => {
  carousel.scrollBy({ left: scrollAmount, behavior: "smooth" });
});

carousel.addEventListener("wheel", (event) => {
  event.preventDefault();
  carousel.scrollBy({ left: event.deltaY, behavior: "smooth" });
});

carousel.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    carousel.scrollBy({ left: scrollAmount, behavior: "smooth" });
  }
  if (event.key === "ArrowLeft") {
    carousel.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  }
});

carousel.setAttribute("tabindex", "0");
