const filterButtons = document.querySelectorAll(".filter-button");
const exchangeCards = document.querySelectorAll(".exchange-card");
const shortcutCards = document.querySelectorAll("[data-filter-shortcut]");
const exchangeList = document.querySelector(".exchange-list");
const originalCards = Array.from(exchangeCards);

function applyFilter(filter) {
  filterButtons.forEach((item) => {
    item.classList.toggle("is-active", item.dataset.filter === filter);
  });

  const sortedCards =
    filter === "advanced"
      ? [...originalCards].sort((a, b) => {
          const aIsBitbank = a.querySelector("h3")?.textContent.trim() === "bitbank";
          const bIsBitbank = b.querySelector("h3")?.textContent.trim() === "bitbank";
          return Number(bIsBitbank) - Number(aIsBitbank);
        })
      : originalCards;

  sortedCards.forEach((card) => {
    exchangeList.appendChild(card);
    const tags = card.dataset.tags.split(" ");
    const shouldShow = filter === "all" || tags.includes(filter);
    card.classList.toggle("is-hidden", !shouldShow);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyFilter(button.dataset.filter);
  });
});

shortcutCards.forEach((card) => {
  card.addEventListener("click", () => {
    applyFilter(card.dataset.filterShortcut);
  });
});
