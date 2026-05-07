const currentUser = sessionStorage.getItem("loggedInUser");

if (!currentUser) {
  // Kullanıcı giriş yapmamışsa login sayfasına yönlendir
  window.location.href = "login.html";
}

function getStorageKey() {
  return "products_" + currentUser;
}

function addProduct() {
  const input = document.getElementById("productName");
  const name = input.value.trim();
  
  if (!name) return;

  let products = JSON.parse(localStorage.getItem(getStorageKey())) || [];
  products.push(name);
  localStorage.setItem(getStorageKey(), JSON.stringify(products));
  
  input.value = "";
  renderProducts();
}

function deleteProduct(index) {
  let products = JSON.parse(localStorage.getItem(getStorageKey())) || [];
  products.splice(index, 1);
  localStorage.setItem(getStorageKey(), JSON.stringify(products));
  renderProducts();
}

function renderProducts() {
  const list = document.getElementById("productList");
  if (!list) return;

  list.innerHTML = "";

  let products = JSON.parse(localStorage.getItem(getStorageKey())) || [];

  if (products.length === 0) {
    list.innerHTML = `<div class="empty-state">
      <div style="font-size:3rem;margin-bottom:1rem">👝</div>
      <p>Koleksiyonun henüz boş. Sol taraftan favori ürünlerini eklemeye başla.</p>
    </div>`;
    list.classList.remove('product-grid');
    return;
  }
  
  list.classList.add('product-grid');

  products.forEach((p, index) => {
    const icons = ['💄', '✨', '🧴', '🪄', '💋', '👁️', '🎀'];
    const randomIcon = icons[p.length % icons.length];
    
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <button class="product-delete" onclick="deleteProduct(${index})" title="Ürünü Sil">×</button>
      <div class="product-icon">${randomIcon}</div>
      <div class="product-name">${p}</div>
    `;
    list.appendChild(card);
  });
}

// Sadece dashboard sayfasındaysak listeyi render et
if (document.getElementById("productList")) {
  renderProducts();
}