export function initLauncher() {
  document.querySelectorAll(".area-card").forEach((card) => {
    card.addEventListener("click", () => {
      const area = card.dataset.area;
      if (area === "Iyo") {
        window.location.href = "iyo/";
      }
    });
  });
}
