// Edita este archivo para cambiar productos, precios, textos e imagenes.
// Usa rutas relativas para GitHub Pages, por ejemplo una foto guardada dentro de la carpeta imagenes.
// Si todavia no tienes foto, deja: "./imagenes/placeholder-catalogo.svg"

const WHATSAPP_NUMBER = "51974498482";
const WHATSAPP_CATALOG_URL = "https://wa.me/c/51974498482";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Calle%20Lima%20680%2C%20Barranca%2C%20Per%C3%BA";

const productosDestacados = [
  {
    nombre: "Peluche Stitch",
    categoria: "Peluches y personajes",
    descripcion: "Un regalo tierno para sorprender con algo bonito y memorable.",
    precio: "Desde S/ 25.00",
    imagen: "./imagenes/WhatsApp Image 2026-04-23 at 9.15.06 AM (2).jpeg",
  },
  {
    nombre: "Taza 3D Snoopy",
    categoria: "Tazas 3D",
    descripcion: "Detalle dulce y util para fechas especiales o sorpresas pequenas.",
    precio: "Desde S/ 35.00",
    imagen: "./imagenes/WhatsApp Image 2026-04-23 at 9.15.05 AM.jpeg",
  },
  {
    nombre: "Cartera elegante",
    categoria: "Carteras",
    descripcion: "Accesorio bonito para complementar un regalo especial.",
    precio: "Desde S/ 59.00",
    imagen: "./imagenes/WhatsApp Image 2026-04-23 at 9.15.06 AM (1).jpeg",
  },
  {
    nombre: "Coleccion de figuras",
    categoria: "Figuras y funkos",
    descripcion: "Personajes favoritos para quienes aman coleccionar y decorar.",
    precio: "Desde S/ 19.50",
    imagen: "./imagenes/WhatsApp Image 2026-04-23 at 9.17.12 AM.jpeg",
  },
  {
    nombre: "Pulsera mariposa",
    categoria: "Accesorios",
    descripcion: "Detalle delicado para regalar o usar todos los dias.",
    precio: "Desde S/ 15.00",
    imagen: "./imagenes/WhatsApp Image 2026-04-23 at 9.19.24 AM (1).jpeg",
  },
  {
    nombre: "Regalo especial",
    categoria: "Detalles unicos",
    descripcion: "Una opcion bonita para armar un presente con intencion.",
    precio: "Desde S/ 35.00",
    imagen: "./imagenes/WhatsApp Image 2026-04-23 at 9.15.06 AM.jpeg",
  },
];

const productosCatalogo = [
  { nombre: "Mega ramo", categoria: "Ramos", descripcion: "Ramo de 12 rosas.", precio: "PEN 79.00" },
  { nombre: "Ramo romantico", categoria: "Ramos", descripcion: "Ramo de 9 rosas rojas con follaje.", precio: "PEN 69.00" },
  { nombre: "Ramo pink", categoria: "Ramos", descripcion: "Claveles rosas.", precio: "PEN 45.00" },
  { nombre: "Ramo eterno", categoria: "Regalos romanticos", descripcion: "Ramo de flores preservadas.", precio: "Desde S/ 50.00" },
  { nombre: "Cupula de rosa eterna con pareja", categoria: "Regalos romanticos", descripcion: "Detalle decorativo con rosa eterna.", precio: "PEN 43.00" },
  { nombre: "Lampara tulipan ILY", categoria: "Regalos romanticos", descripcion: "Detalle luminoso para regalar.", precio: "PEN 40.00" },
  { nombre: "Peluches Pokemon", categoria: "Peluches", descripcion: "35 cm de altura.", precio: "PEN 59.00", imagen: "./imagenes/placeholder-catalogo.svg" },
  { nombre: "Pochaco hamburguesa", categoria: "Peluches", descripcion: "Peluche tematico kawaii.", precio: "Consultar precio", imagen: "./imagenes/placeholder-catalogo.svg" },
  { nombre: "Peluche Lotso echado", categoria: "Peluches", descripcion: "Peluche tierno de coleccion.", precio: "Consultar precio", imagen: "./imagenes/placeholder-catalogo.svg" },
  { nombre: "Peluche Snoopy", categoria: "Peluches", descripcion: "Disponible en disenos especiales.", precio: "Consultar precio", imagen: "./imagenes/WhatsApp Image 2026-04-23 at 9.15.06 AM.jpeg" },
  { nombre: "Figura Jujutsu Kaisen", categoria: "Figuras de coleccion", descripcion: "Figura de coleccion.", precio: "Desde S/ 19.50", imagen: "./imagenes/WhatsApp Image 2026-04-23 at 9.17.12 AM.jpeg" },
  { nombre: "Demon Slayer", categoria: "Figuras de coleccion", descripcion: "Figura de coleccion Demon Slayer.", precio: "PEN 8.50" },
  { nombre: "Figura Naruto", categoria: "Figuras de coleccion", descripcion: "Figura de coleccion de 7 cm.", precio: "PEN 12.50" },
  { nombre: "Varitas Harry", categoria: "Harry Potter", descripcion: "Varitas de coleccion Harry Potter.", precio: "PEN 37.00" },
  { nombre: "Carteras en liquidacion", categoria: "Carteras", descripcion: "Material cuero PU.", precio: "Desde S/ 29.00" },
  { nombre: "Cartera", categoria: "Carteras", descripcion: "Material cuero PU, incluye 2 tirantes.", precio: "PEN 59.00", imagen: "./imagenes/WhatsApp Image 2026-04-23 at 9.15.06 AM (1).jpeg" },
  { nombre: "Carterita", categoria: "Carteras", descripcion: "Con tirante o cadena, segun modelo.", precio: "Desde S/ 33.00" },
  { nombre: "Morral", categoria: "Carteras", descripcion: "Material cuero PU, doble tirante.", precio: "PEN 49.99" },
  { nombre: "Mochila Rayo", categoria: "Mochilas", descripcion: "Tamano A5, cuero PU.", precio: "Consultar precio" },
  { nombre: "Mochila Minnie", categoria: "Mochilas", descripcion: "Tamano A5, cuero PU.", precio: "Consultar precio" },
  { nombre: "Mochila Mickey", categoria: "Mochilas", descripcion: "Diseno infantil de personaje.", precio: "Consultar precio" },
  { nombre: "Mochila Bluey", categoria: "Mochilas", descripcion: "Tamano A5.", precio: "PEN 85.00" },
  { nombre: "Chocolates Ferrero", categoria: "Detalles", descripcion: "Opciones x3 y en caja.", precio: "Desde S/ 9.00" },
  { nombre: "Porta rosa", categoria: "Detalles", descripcion: "Con rosa o gerbera.", precio: "Desde S/ 10.00" },
];
