
const menuButton = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("nav ul");

menuButton.addEventListener("click", function () {
    navMenu.classList.toggle("open");

    menuButton.textContent =
        navMenu.classList.contains("open") ? "✕" : "☰";
});
