const cards = document.querySelector(".cards");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

next.addEventListener("click", () => {
    cards.scrollBy({
        left: 240,
        behavior: "smooth"
    });
});

prev.addEventListener("click", () => {
    cards.scrollBy({
        left: -240,
        behavior: "smooth"
    });
});
