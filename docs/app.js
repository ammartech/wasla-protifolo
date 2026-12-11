import { edges, nodes, places } from "./damietta.js";
import { quote } from "./quote.js";

const form = document.querySelector("form");
const pickup = form.elements.namedItem("pickup");
const destination = form.elements.namedItem("destination");
const service = form.elements.namedItem("service");
const offerTable = document.querySelector("#offers");
const offerRows = offerTable.tBodies[0];
const message = document.querySelector("#message");
const journey = document.querySelector("#journey");
const distance = document.querySelector("#distance");
const duration = document.querySelector("#duration");
const canvas = document.querySelector("#map");
const map = canvas.getContext("2d");
const currency = new Intl.NumberFormat("en", { style: "currency", currency: "EGP", maximumFractionDigits: 0 });
const kilometers = new Intl.NumberFormat("en", { maximumFractionDigits: 1 });

// Display the original demo graph around the landmarks available in this preview.
const bounds = { left: 102, top: 105, width: 720, height: 427 };
const river = new Path2D("M81 -35 C189 105 192 157 174 235 S189 355 241 409 S252 530 271 590 S322 650 312 704");

function drawLine(points, color, width) {
  map.beginPath();
  map.moveTo(...points[0]);
  for (const [x, y] of points.slice(1)) map.lineTo(x, y);
  map.strokeStyle = color;
  map.lineWidth = width;
  map.stroke();
}

function drawMap(result) {
  map.setTransform(1, 0, 0, 1, 0, 0);
  map.fillStyle = "#edf2e9";
  map.fillRect(0, 0, canvas.width, canvas.height);
  map.scale(canvas.width / bounds.width, canvas.height / bounds.height);
  map.translate(-bounds.left, -bounds.top);
  map.lineCap = "round";
  map.lineJoin = "round";

  for (let x = 112; x < 830; x += 25) drawLine([[x, 105], [x, 532]], "#e3eae0", 1);
  for (let y = 112; y < 535; y += 25) drawLine([[102, y], [822, y]], "#e3eae0", 1);

  map.strokeStyle = "#cce6f5";
  map.lineWidth = 88;
  map.stroke(river);
  map.fillStyle = "#416b88";
  map.font = "600 14px system-ui";
  map.fillText("Nile River", 127, 303);

  for (const [a, b] of edges) drawLine([nodes[a], nodes[b]], "white", 9);
  if (result) {
    drawLine(result.path, "white", 12);
    drawLine(result.path, "#365af1", 6);
  }

  for (const place of places) {
    const [x, y] = nodes[place.node];
    const start = result && place.id === pickup.value;
    const end = result && place.id === destination.value;
    map.fillStyle = start ? "#365af1" : end ? "#087f60" : "#6d8292";
    map.strokeStyle = "white";
    map.lineWidth = 2.5;
    map.beginPath();
    if (end) map.rect(x - 6, y - 6, 12, 12);
    else map.arc(x, y, start ? 7 : 4, 0, Math.PI * 2);
    map.fill();
    map.stroke();
    map.font = start || end ? "700 14px system-ui" : "500 14px system-ui";
    map.fillStyle = "#20374f";
    map.textAlign = x > 620 ? "right" : "left";
    map.fillText(place.name, x > 620 ? x - 10 : x + 10, y - 10);
  }
  map.textAlign = "left";
}

function render() {
  const result = quote(pickup.value, destination.value, service.value);
  message.hidden = Boolean(result);
  offerTable.hidden = !result;
  message.textContent = result ? "" : "Choose different landmarks for pickup and destination.";
  distance.textContent = result ? kilometers.format(result.meters / 1000) + " km" : "—";
  duration.textContent = result ? result.minutes + " min" : "—";
  journey.textContent = result ? pickup.selectedOptions[0].text + " → " + destination.selectedOptions[0].text : "";

  offerRows.replaceChildren();
  for (const offer of result?.offers ?? []) {
    const row = offerRows.insertRow();
    const name = document.createElement("th");
    name.scope = "row";
    name.textContent = offer.name;
    row.append(name);
    row.insertCell().textContent = offer.seats || "—";
    row.insertCell().textContent = currency.format(offer.fare);
  }
  drawMap(result);
}

for (const place of places) {
  pickup.add(new Option(place.name, place.id));
  destination.add(new Option(place.name, place.id));
}
pickup.value = "corniche";
destination.value = "station";

form.addEventListener("submit", event => event.preventDefault());
form.addEventListener("change", render);
form.querySelector(".swap").addEventListener("click", () => {
  const start = pickup.value;
  pickup.value = destination.value;
  destination.value = start;
  render();
});
render();
