let products = [
  { id: 1, name: "Smartphone", price: 699.99, rating: 4.5, category: "Electronics" },
  { id: 2, name: "Vacuum Cleaner", price: 129.5, rating: 4.0, category: "Home" },
  { id: 3, name: "T-Shirt", price: 19.99, rating: 3.8, category: "Clothing" },
  { id: 4, name: "JavaScript Book", price: 39.0, rating: 4.7, category: "Books" }
];

let lastColumn = "";
let asc = true;
let selectedId = null;

function init() {
  render();
  clearForm();
}

function render() {
  const searchName = (document.getElementById("searchName").value || "").toLowerCase();
  const filterCategory = document.getElementById("filterCategory").value;
  const minPrice = parseFloat(document.getElementById("minPrice").value) || -Infinity;
  const maxPrice = parseFloat(document.getElementById("maxPrice").value) || Infinity;
  const minRating = parseFloat(document.getElementById("minRating").value) || -Infinity;

  const filtered = products.filter(p => {
    const matchesName = p.name.toLowerCase().includes(searchName);
    const matchesCategory = !filterCategory || p.category === filterCategory;
    const matchesPrice = p.price >= minPrice && p.price <= maxPrice;
    const matchesRating = p.rating >= minRating;
    return matchesName && matchesCategory && matchesPrice && matchesRating;
  });

  const container = document.getElementById("tableContainer");
  const tableHtml = `
    <table>
      <thead>
        <tr>
          <th onclick="sortBy('id')">ID ${colArrow('id')}</th>
          <th onclick="sortBy('name')">Name ${colArrow('name')}</th>
          <th onclick="sortBy('price')">Price ${colArrow('price')}</th>
          <th onclick="sortBy('rating')">Rating ${colArrow('rating')}</th>
          <th onclick="sortBy('category')">Category ${colArrow('category')}</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        ${filtered.map(p => `<tr>
          <td>${p.id}</td>
          <td>${escapeHtml(p.name)}</td>
          <td>${p.price.toFixed(2)}</td>
          <td>${p.rating.toFixed(1)}</td>
          <td>${escapeHtml(p.category)}</td>
          <td>
            <button onclick="editProduct(${p.id})">Edit</button>
            <button onclick="removeProduct(${p.id})">Delete</button>
          </td>
        </tr>`).join('')}
      </tbody>
    </table>
    <!-- Sort controls below the table with clear, descriptive names -->
    <div style="margin-top:12px; display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
      <strong>Sort:</strong>
      <button onclick="sortByField('name', true)">Sort by Name (A → Z)</button>
      <button onclick="sortByField('name', false)">Sort by Name (Z → A)</button>
      <button onclick="sortByField('price', true)">Sort by Price (Low → High)</button>
      <button onclick="sortByField('price', false)">Sort by Price (High → Low)</button>
      <button onclick="sortByField('category', true)">Sort by Category (A → Z)</button>
      <button onclick="sortByField('category', false)">Sort by Category (Z → A)</button>
      <button onclick="sortByField('rating', true)">Sort by Rating (Low → High)</button>
      <button onclick="sortByField('rating', false)">Sort by Rating (High → Low)</button>
    </div>
  `;
  container.innerHTML = tableHtml;
}

function colArrow(column) {
  if (lastColumn !== column) return "";
  return asc ? "▲" : "▼";
}

function sortBy(column) {
  if (lastColumn === column) asc = !asc;
  else asc = true;
  lastColumn = column;

  products.sort((a, b) => {
    let x = a[column];
    let y = b[column];

    if (column === "price" || column === "rating" || column === "id") {
      return asc ? x - y : y - x;
    }
    // string compare
    return asc ? String(x).localeCompare(String(y)) : String(y).localeCompare(String(x));
  });

  render();
}

// explicit sort helper: sort by a specific column with given direction
function sortByField(column, ascending) {
  asc = !!ascending;
  lastColumn = column;

  products.sort((a, b) => {
    let x = a[column];
    let y = b[column];

    if (column === "price" || column === "rating" || column === "id") {
      return asc ? x - y : y - x;
    }
    return asc ? String(x).localeCompare(String(y)) : String(y).localeCompare(String(x));
  });

  render();
}

function addProduct() {
  const name = document.getElementById("prodName").value.trim();
  const price = parseFloat(document.getElementById("prodPrice").value);
  const rating = parseFloat(document.getElementById("prodRating").value);
  const category = document.getElementById("prodCategory").value.trim();

  if (!name || Number.isNaN(price) || Number.isNaN(rating) || !category) {
    alert("Please enter valid product details.");
    return;
  }

  const maxId = products.reduce((m, p) => Math.max(m, p.id), 0);
  const newProduct = { id: maxId + 1, name, price, rating, category };
  products.push(newProduct);
  clearForm();
  render();
}

function editProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  selectedId = id;
  document.getElementById("prodId").value = p.id;
  document.getElementById("prodName").value = p.name;
  document.getElementById("prodPrice").value = p.price;
  document.getElementById("prodRating").value = p.rating;
  document.getElementById("prodCategory").value = p.category;
}

function updateProduct() {
  if (!selectedId) {
    alert("Select a product to update (click Edit).");
    return;
  }
  const name = document.getElementById("prodName").value.trim();
  const price = parseFloat(document.getElementById("prodPrice").value);
  const rating = parseFloat(document.getElementById("prodRating").value);
  const category = document.getElementById("prodCategory").value.trim();

  if (!name || Number.isNaN(price) || Number.isNaN(rating) || !category) {
    alert("Please enter valid product details.");
    return;
  }

  const idx = products.findIndex(p => p.id === selectedId);
  if (idx === -1) return;

  products[idx].name = name;
  products[idx].price = price;
  products[idx].rating = rating;
  products[idx].category = category;

  selectedId = null;
  clearForm();
  render();
}

function removeProduct(id) {
  if (!confirm("Delete this product?")) return;
  products = products.filter(p => p.id !== id);
  if (selectedId === id) selectedId = null;
  render();
}

function clearForm() {
  selectedId = null;
  document.getElementById("prodId").value = "";
  document.getElementById("prodName").value = "";
  document.getElementById("prodPrice").value = "";
  document.getElementById("prodRating").value = "";
  document.getElementById("prodCategory").value = "";
}

function clearFilters() {
  document.getElementById("searchName").value = "";
  document.getElementById("filterCategory").value = "";
  document.getElementById("minPrice").value = "";
  document.getElementById("maxPrice").value = "";
  document.getElementById("minRating").value = "";
  render();
}

// small helper to avoid HTML injection when rendering names/categories
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}