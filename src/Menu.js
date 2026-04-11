export default function () {
  const contentDiv = document.querySelector("#content");
  contentDiv.innerHTML = "";

  const h1 = document.createElement("h1");
  h1.textContent = "Menu";

  const p1 = document.createElement("p");
  p1.textContent = "Breakfast";

  const p2 = document.createElement("p");
  p2.textContent = "Lunch";

  const p3 = document.createElement("p");
  p3.textContent = "Dinner";

  contentDiv.appendChild(h1);
  contentDiv.appendChild(p1);
  contentDiv.appendChild(p2);
  contentDiv.appendChild(p3);
}
