let slides = document.querySelector(".slides");
let images = document.querySelectorAll(".slides img");
let prevBtn = document.querySelector(".prev");
let nextBtn = document.querySelector(".next");

let index = 0;

function showSlide() {
    slides.style.transform = `translateX(-${index * 100}%)`;
}

prevBtn.addEventListener("click", () => {
    index--;
    if (index < 0) index = images.length - 1;
    showSlide();
});

nextBtn.addEventListener("click", () => {
    index++;
    if (index >= images.length) index = 0;
    showSlide();
});

setInterval(() => {
    index++;
    if (index >= images.length) index = 0;
    showSlide();
}, 4000);

const searchInput = document.querySelector("#movieinput");

function debounce(func, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => func(...args), delay);
    };
}

function searchMovies(searchTerm) {
    let cleanSearch = searchTerm.trim().toLowerCase();
    let items = document.querySelectorAll(
        ".movie-section a, .events-section a, .premiers-section a"
    );

    items.forEach((element) => {
        let altText = element.querySelector("img")?.alt.toLowerCase() ?? "";
        let spanText = element.querySelector("span")?.textContent.toLowerCase() ?? "";

        if (cleanSearch === "" || altText.includes(cleanSearch) || spanText.includes(cleanSearch)) {
            element.style.display = "";
        } else {
            element.style.display = "none";
        }
    });
}

let debouncedSearch = debounce(searchMovies, 500);
searchInput.addEventListener("input", (e) => debouncedSearch(e.target.value));