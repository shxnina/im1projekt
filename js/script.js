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