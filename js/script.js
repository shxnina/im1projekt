const menuToggle = document.querySelector(".menu-toggle");
const topnav = document.querySelector(".topnav");
const menuIcon = document.querySelector(".menu-toggle img");

menuToggle.addEventListener("click", function () {
    topnav.classList.toggle("menu-open");

    if (topnav.classList.contains("menu-open")) {
        menuIcon.src = "img/menu-closed.svg";
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Menü schliessen");
    } else {
        menuIcon.src = "img/burger-menu.svg";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Menü öffnen");
    }

});

const themeToggle = document.querySelector(".theme-toggle");
const html = document.documentElement;

let theme = localStorage.getItem("theme") || "light";

html.setAttribute("data-theme", theme);

themeToggle.addEventListener("click", function () {
    if (theme === "light") {
        theme = "dark";
    } else {
        theme = "light";
    }

    html.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
});