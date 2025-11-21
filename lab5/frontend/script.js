const API_URL = "http://localhost:3000/shoes";
const container = document.getElementById("shoesContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const sortToggle = document.getElementById("sortToggle");
const countBtn = document.getElementById("countBtn");
const totalPrice = document.getElementById("totalPrice");
const createBtn = document.getElementById("createShoeBtn");

let shoes = [];

async function loadShoes() {
  const res = await fetch(API_URL);
  shoes = await res.json();
  renderItems(shoes);
}

function renderItems(list) {
  container.innerHTML = "";
  list.forEach(item => {
    container.insertAdjacentHTML("beforeend", `
      <div class="card">
        <img src="${item.img}" alt="${item.manufacturer}">
        <h3>${item.manufacturer}</h3>
        <p>Price: ${item.price} грн</p>
        <p>Size: ${item.size}</p>
        <p>Color: ${item.color}</p>
        <div class="actions">
          <button class="edit-btn" onclick="editShoe(${item.id})">Edit</button>
          <button class="remove-btn" onclick="removeShoe(${item.id})">Remove</button>
        </div>
      </div>
    `);
  });
}

createBtn.addEventListener("click", async () => {
  const manufacturer = prompt("Enter brand name:");
  const price = prompt("Enter price:");
  const size = prompt("Enter size:");
  const color = prompt("Enter color:");
  const img = prompt("Enter image URL (or leave blank):") || "http://localhost:3000/images/nike.jpg";

  const newShoe = { manufacturer, price: Number(price), size: Number(size), color, img };

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newShoe)
  });

  loadShoes();
});

async function editShoe(id) {
  const newPrice = prompt("Enter new price:");
  if (newPrice) {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price: Number(newPrice) })
    });
    loadShoes();
  }
}

async function removeShoe(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadShoes();
}

searchBtn.addEventListener("click", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = shoes.filter(
    s => s.manufacturer.toLowerCase().includes(keyword) || s.color.toLowerCase().includes(keyword)
  );
  renderItems(filtered);
});

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  renderItems(shoes);
});

sortToggle.addEventListener("change", () => {
  let sorted = [...shoes];
  sorted.sort((a, b) => sortToggle.checked ? b.price - a.price : a.id - b.id);
  renderItems(sorted);
});

countBtn.addEventListener("click", () => {
  const total = shoes.reduce((sum, s) => sum + s.price, 0);
  totalPrice.textContent = `Total: ${total} грн`;
});

loadShoes();
