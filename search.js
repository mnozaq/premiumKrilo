document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("siteSearch");
  const message = document.getElementById("searchMessage");
  if (!input) return;

  const cards = Array.from(document.querySelectorAll(".product, .lab-card"));
  input.addEventListener("input", function () {
    const query = input.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach(function (card) {
      const text = card.innerText.toLowerCase();
      const match = !query || text.includes(query);
      card.hidden = !match;
      if (match) visible++;
    });
    if (message) {
      message.textContent = query
        ? (visible ? "Найдено товаров: " + visible : "Ничего не найдено. Попробуйте другое название.")
        : "";
    }
  });
});
