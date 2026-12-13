// 1. Find the burger button and the menu using their ids
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

// 2. Only continue if both were found (this stops crashes)
if (burger && menu) {

  // 3. When the burger is clicked...
  burger.addEventListener("click", function () {
    // ...add or remove the class "nav-open" on the menu
    const isOpen = menu.classList.toggle("nav-open");

    // ...and change the icon between the burger and an X
    burger.innerHTML = isOpen ? "&#10005;" : "&#9776;";
  });

  // 4. When a menu link is clicked, close the menu again
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menu.classList.remove("nav-open");
      burger.innerHTML = "&#9776;";
    });
  });
}