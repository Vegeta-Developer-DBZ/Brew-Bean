const MENU = {
  Coffee: [["Classic Espresso", "Rich and bold single shot", 120], ["Cappuccino", "Espresso with silky milk foam", 160], ["Caramel Latte", "Smooth latte with caramel", 190], ["Cold Brew", "Steeped for 18 hours", 180]],
  Snacks: [["Grilled Sandwich", "Cheese, veggies and herbs", 150], ["Peri Peri Fries", "Crispy with house seasoning", 130], ["Paneer Wrap", "Tandoori paneer and mint", 170], ["Garlic Bread", "Baked with butter and herbs", 120]],
  Desserts: [["Chocolate Brownie", "Warm with fudge sauce", 140], ["Blueberry Cheesecake", "Creamy and tangy", 210], ["Butter Croissant", "Baked fresh every morning", 110], ["Tiramisu Cup", "Coffee-soaked classic", 200]]
};
const tabs = document.getElementById("tabs"), list = document.getElementById("list");
function show(cat) {
  tabs.innerHTML = Object.keys(MENU).map(c => `<button class="${c === cat ? "on" : ""}" data-c="${c}">${c}</button>`).join("");
  list.innerHTML = MENU[cat].map(i => `<div class="item"><div><h3>${i[0]}</h3><p>${i[1]}</p></div><b>₹${i[2]}</b></div>`).join("");
}
tabs.addEventListener("click", e => { if (e.target.dataset.c) show(e.target.dataset.c); });
show("Coffee");

document.querySelector(".burger").onclick = () => document.querySelector(".links").classList.toggle("open");
document.querySelectorAll(".links a").forEach(a => a.onclick = () => document.querySelector(".links").classList.remove("open"));

document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const msg = document.getElementById("msg");
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const date = document.getElementById("date").value;
  if (name.length < 2 || !/^\d{10}$/.test(phone) || !date) {
    msg.className = "bad";
    msg.textContent = "Please enter your name, a 10-digit phone number and a date.";
    return;
  }
  msg.className = "ok";
  msg.textContent = "Thanks " + name + "! Your table request is noted. (Demo form: nothing is sent.)";
  e.target.reset();
});