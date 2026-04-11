export default function () {
  const contentDiv = document.querySelector("#content");
  contentDiv.innerHTML = "";
  
  const h1 = document.createElement("h1");
  h1.textContent = "Healthy Food";

  const p1 = document.createElement("p");
  p1.textContent = "Only best high protein food";

  const p2 = document.createElement("p");
  p2.textContent = "Quick and easy";

  contentDiv.appendChild(h1);
  contentDiv.appendChild(p1);
  contentDiv.appendChild(p2);
}
