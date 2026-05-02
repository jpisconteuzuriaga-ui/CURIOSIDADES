// Compatibilidad con versiones anteriores de la web.
// La version nueva usa `data.js`, pero este archivo evita errores si GitHub
// todavia muestra una version antigua de `index.html`.

const WHATSAPP_NUMBER = "51974498482";
const WHATSAPP_CATALOG_URL = "https://wa.me/51974498482?text=Hola,%20quiero%20ver%20el%20cat%C3%A1logo%20actualizado%20de%20Curiosidades";
const MAPS_URL = "https://www.google.com/maps/place/Av.+Lima+680,+Barranca+15169/@-10.752163,-77.758644,856m/data=!3m2!1e3!4b1!4m6!3m5!1s0x910737ee6831fb45:0xc2c1dae622fc111!8m2!3d-10.752163!4d-77.758644!16s%2Fg%2F11snp_yjxx?entry=ttu&g_ep=EgoyMDI2MDQyOS4wIKXMDSoASAFQAw%3D%3D";

const productosDestacados = [
  {
    nombre: "Peluche Stitch",
    categoria: "Peluches",
    descripcion: "Modelo referencial sujeto a disponibilidad.",
    precio: "Desde S/ 25.00",
    imagen: "./assets/peluche-stitch-sentado.jpeg",
  },
  {
    nombre: "Taza 3D Snoopy",
    categoria: "Tazas 3D y termos",
    descripcion: "Taza tematica para regalar con un detalle tierno.",
    precio: "Desde S/ 35.00",
    imagen: "./assets/taza-snoopy-rosa.jpeg",
  },
  {
    nombre: "Cartuchera Kuromi",
    categoria: "Papeleria kawaii",
    descripcion: "Consulta disponibilidad, colores y modelos por WhatsApp.",
    precio: "Consultar disponibilidad",
    imagen: "./assets/cartuchera-kuromi.jpeg",
  },
  {
    nombre: "Cartera verde",
    categoria: "Carteras y bolsos",
    descripcion: "Modelo referencial. Pregunta por colores disponibles.",
    precio: "Consultar disponibilidad",
    imagen: "./assets/cartera-verde.jpeg",
  },
  {
    nombre: "Figuras de coleccion",
    categoria: "Funkos y figuras",
    descripcion: "Personajes favoritos para coleccionar o decorar.",
    precio: "Desde S/ 19.50",
    imagen: "./assets/hero-figuras.jpeg",
  },
  {
    nombre: "Tomatodo Hello Kitty",
    categoria: "Tazas 3D y termos",
    descripcion: "Producto kawaii ideal para uso diario o regalo.",
    precio: "Consultar disponibilidad",
    imagen: "./assets/tomatodo-hello-kitty-rosa.jpeg",
  },
];

const productosCatalogo = [
  {
    nombre: "Mas modelos disponibles",
    categoria: "Catalogo WhatsApp",
    descripcion: "Escribenos para enviarte el catalogo actualizado.",
    precio: "Consultar por WhatsApp",
    imagen: "./assets/placeholder-catalogo.svg",
  },
];
