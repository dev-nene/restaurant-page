import "./styles.css";

import Home from "./Home.js";
import Menu from "./Menu.js";
import About from "./About.js";

const homeButton = document.querySelector(".home");
const menuButton = document.querySelector(".menu");
const aboutButton = document.querySelector(".about");


homeButton.addEventListener("click", () => {
  homeButton.classList.add("active");
  menuButton.classList.remove("active");
  aboutButton.classList.remove("active");
  Home();
});

menuButton.addEventListener("click", () => {
  homeButton.classList.remove("active");
  menuButton.classList.add("active");
  aboutButton.classList.remove("active");
  Menu();
});

aboutButton.addEventListener("click", () => {
  homeButton.classList.remove("active");
  menuButton.classList.remove("active");
  aboutButton.classList.add("active");
  About();
});

console.log("Hello");
