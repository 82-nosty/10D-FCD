const photos = document.querySelectorAll("[data-file]");
for (const button of photos) {
  button.addEventListener("click", () => {
    const photo = document.querySelector("#device-photo");
    photo.src = "photos/" + button.dataset.file + ".jpg";
    photo.alt = "PC 내부 LCD의 " + button.textContent + " 표시 모습";
    for (const item of photos) item.setAttribute("aria-pressed", String(item === button));
  });
}
const rail = document.querySelector(".rail");
const prev = document.querySelector("#prev");
const next = document.querySelector("#next");
function updateArrows() {
  prev.disabled = rail.scrollLeft < 2;
  next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
}
for (const [button, direction] of [[prev,-1],[next,1]]) {
  button.addEventListener("click", () => rail.scrollBy({left: direction * rail.clientWidth * .8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"}));
}
rail.addEventListener("scroll", updateArrows);
window.addEventListener("resize", updateArrows);
updateArrows();
