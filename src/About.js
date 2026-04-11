export default function () {
  const contentDiv = document.querySelector("#content");
  contentDiv.innerHTML = "";

  const h1 = document.createElement("h1");
  h1.textContent = "About";

  const p1 = document.createElement("p");
  p1.textContent = "Prepare healthy food for your self";

  const p2 = document.createElement("p");
  p2.textContent = "Phone: 555 555";

  const p3 = document.createElement("p");
  p3.textContent = "Street 2400/23";

  contentDiv.appendChild(h1);
  contentDiv.appendChild(p1);
  contentDiv.appendChild(p2);
  contentDiv.appendChild(p3);
}
