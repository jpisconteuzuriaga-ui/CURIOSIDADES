const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const data = window.TIENDA_DATA || TIENDA_DATA;

function whatsappUrl(message) {
  const text = message || "Hola, quiero hacer una consulta sobre los productos de Curiosidades";
  return `https://wa.me/${data.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function safeText(value, fallback = "") {
  return value || fallback;
}

function renderCategorias() {
  const container = document.querySelector("#categorias-grid");
  if (!container || !Array.isArray(data.categorias)) return;

  const cards = data.categorias.map((category) => {
    const card = document.createElement("article");
    card.className = "category-card";
    card.innerHTML = `
      <img src="${safeText(category.imagen, data.placeholderImage)}" alt="${safeText(category.nombre, "Categoria de regalos")}">
      <div class="category-card-body">
        <h3>${safeText(category.nombre, "Categoria")}</h3>
        <p>${safeText(category.descripcion, "Consulta modelos disponibles por WhatsApp.")}</p>
        <a class="button button-soft" href="${whatsappUrl(category.mensajeWhatsApp)}" target="_blank" rel="noopener">Consultar catálogo</a>
      </div>
    `;
    return card;
  });

  container.replaceChildren(...cards);
}

function renderProductosDestacados() {
  const container = document.querySelector("#productos-destacados");
  if (!container || !Array.isArray(data.productosDestacados)) return;

  const cards = data.productosDestacados.slice(0, 8).map((product) => {
    const price = product.tienePrecio && product.precioDesde
      ? `Desde ${product.precioDesde}`
      : "Consultar disponibilidad";

    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${safeText(product.imagen, data.placeholderImage)}" alt="${safeText(product.nombre, "Producto de Curiosidades")}">
      <div class="product-info">
        <span>${safeText(product.categoria, "Producto")}</span>
        <h3>${safeText(product.nombre, "Producto")}</h3>
        <p>${safeText(product.descripcion, "Modelo referencial sujeto a disponibilidad.")}</p>
        <p class="product-price">${price}</p>
        <a class="button button-soft" href="${whatsappUrl(product.mensajeWhatsApp || `Hola, quiero consultar por ${product.nombre}`)}" target="_blank" rel="noopener">Consultar por WhatsApp</a>
      </div>
    `;
    return card;
  });

  container.replaceChildren(...cards);
}

function protectImages() {
  document.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => {
      if (image.src.includes("placeholder-catalogo.svg")) return;
      image.src = data.placeholderImage;
      image.classList.add("image-fallback");
    });
  });
}

function wireStaticLinks() {
  document.querySelectorAll("[data-wa-message]").forEach((link) => {
    link.href = whatsappUrl(link.dataset.waMessage);
  });

  document.querySelectorAll("[data-catalog-link]").forEach((link) => {
    link.href = data.whatsappCatalogUrl;
  });

  document.querySelectorAll("[data-maps-link]").forEach((link) => {
    link.href = data.mapsUrl;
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

renderCategorias();
renderProductosDestacados();
wireStaticLinks();
protectImages();
