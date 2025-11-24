const products = [
  { 
    id: 1, 
    name: "Laptop Pro 15”", 
    price: 899990, 
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    description: "Laptop profesional de alto rendimiento, ideal para trabajo y estudio."
  },
  { 
    id: 2, 
    name: "Auriculares Bluetooth Pro", 
    price: 59990, 
    img: "https://images.unsplash.com/photo-1580894908361-967195033215",
    description: "Sonido envolvente, cancelación de ruido y batería de larga duración."
  },
  { 
    id: 3, 
    name: "Smartphone X12 Ultra", 
    price: 699990, 
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    description: "Pantalla AMOLED, cámara triple y procesador de última generación."
  }
];

const productList = document.getElementById("productList");
const cartItems = [];

// Renderizar productos
products.forEach(p => {
  productList.innerHTML += `

    <div class="card">
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <button class="btn" onclick="viewProduct(${p.id})">Ver más</button>
    </div>`;
});

function viewProduct(id) {
  const p = products.find(x => x.id === id);
  const page = document.getElementById("productPage");
  page.innerHTML = `
    <span class="back" onclick="showHome()">← Volver</span>
    <img src="${p.img}" style="width:100%; max-height:300px; object-fit:cover; border-radius:12px;" />
    <h2>${p.name}</h2>
    <p style="font-size: 18px;">$${p.price}</p>
    <p>${p.description}</p>
    <button class="btn" onclick="addToCart(${p.id})">Añadir al carro</button>
  `;
  showPage("productPage");
}

function addToCart(id) {
  const p = products.find(x => x.id === id);
  cartItems.push(p);
  document.getElementById("cartMessage").textContent = "";
  renderCart();
  showCart();
}

function renderCart() {
  const list = document.getElementById("cartItems");
  list.innerHTML = "";

  cartItems.forEach(item => {
    list.innerHTML += `<li>${item.name} - $${item.price}</li>`;
  });

  if (cartItems.length === 0) {
    document.getElementById("cartMessage").textContent = "Tu carro está vacío.";
  }
}

function showHome() { showPage("homePage"); }
function showCart() { showPage("cartPage"); }

function showPage(pageId) {
  document.getElementById("homePage").style.display = "none";
  document.getElementById("productPage").style.display = "none";
  document.getElementById("cartPage").style.display = "none";
  document.getElementById(pageId).style.display = "block";
}
