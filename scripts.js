document.addEventListener("DOMContentLoaded", () => {
  const fills = document.querySelectorAll(".skill-fill");
  fills.forEach(f => {
    const v = getComputedStyle(f).getPropertyValue("--value");
    f.style.width = v.trim();
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const photo = document.querySelector(".photo-container");
  photo.style.opacity = "0";
  photo.style.transform = "scale(0.8)";
  setTimeout(() => {
    photo.style.transition = "all 0.8s ease";
    photo.style.opacity = "1";
    photo.style.transform = "scale(1)";
  }, 200);
});