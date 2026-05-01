const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

const placeholderImage = "./imagenes/placeholder-catalogo.svg";

function whatsappUrl(productName) {
  const message = productName
    ? `Hola, quiero consultar por: ${productName}`
    : "Hola, quiero hacer una consulta sobre los productos de Curiosidades.";

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function safeText(value, fallback = "") {
  return value || fallback;
}

function createFeaturedCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  card.innerHTML = `
    <img src="${safeText(product.imagen, placeholderImage)}" alt="${safeText(product.nombre, "Producto de Curiosidades")}">
    <div class="product-info">
      <span>${safeText(product.categoria, "Producto")}</span>
      <h3>${safeText(product.nombre, "Producto")}</h3>
      <p>${safeText(product.descripcion, "Detalle disponible en tienda.")}</p>
      <p class="product-price">${safeText(product.precio, "Consultar precio")}</p>
      <a class="button button-soft whatsapp-product" href="${whatsappUrl(product.nombre)}" target="_blank" rel="noopener" data-product="${safeText(product.nombre, "Producto")}">Consultar</a>
    </div>
  `;

  return card;
}

function createCatalogCard(product) {
  const card = document.createElement("article");
  const hasImage = Boolean(product.imagen);
  card.className = hasImage ? "catalog-mini-card has-image" : "catalog-mini-card";

  card.innerHTML = `
    ${hasImage ? `<img src="${product.imagen}" alt="${safeText(product.nombre, "Producto de catálogo")}">` : ""}
    <span>${safeText(product.categoria, "Catálogo")}</span>
    <h3>${safeText(product.nombre, "Producto")}</h3>
    <p>${safeText(product.descripcion, "Producto disponible en catálogo.")}</p>
    <strong>${safeText(product.precio, "Consultar precio")}</strong>
    <a class="button button-soft whatsapp-product" href="${whatsappUrl(product.nombre)}" target="_blank" rel="noopener" data-product="${safeText(product.nombre, "Producto")}">Consultar</a>
  `;

  return card;
}

function renderProducts() {
  const featuredContainer = document.querySelector("#productos-destacados");
  const catalogContainer = document.querySelector("#productos-catalogo");

  if (featuredContainer && Array.isArray(productosDestacados)) {
    featuredContainer.replaceChildren(...productosDestacados.map(createFeaturedCard));
  }

  if (catalogContainer && Array.isArray(productosCatalogo)) {
    catalogContainer.replaceChildren(...productosCatalogo.map(createCatalogCard));
  }
}

function wireGlobalLinks() {
  document.querySelectorAll(".js-whatsapp-link").forEach((link) => {
    link.href = whatsappUrl();
  });

  document.querySelectorAll(".js-catalog-link").forEach((link) => {
    link.href = WHATSAPP_CATALOG_URL;
  });

  document.querySelectorAll(".js-maps-link").forEach((link) => {
    link.href = MAPS_URL;
  });
}

function wireProductLinks() {
  document.querySelectorAll(".whatsapp-product").forEach((link) => {
    link.href = whatsappUrl(link.dataset.product);
    link.target = "_blank";
    link.rel = "noopener";
  });
}

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

renderProducts();
wireGlobalLinks();
wireProductLinks();
