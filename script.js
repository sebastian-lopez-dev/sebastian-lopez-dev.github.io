const menuButton = document.getElementById("menu-button");
const navbar = document.getElementById("navbar");
const navigationLinks = navbar.querySelectorAll("a");

function closeMenu() {
  menuButton.classList.remove("is-open");
  navbar.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
  const menuIsOpen = navbar.classList.toggle("is-open");

  menuButton.classList.toggle("is-open", menuIsOpen);
  menuButton.setAttribute("aria-expanded", String(menuIsOpen));
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});
