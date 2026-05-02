// Archivo principal para editar la vitrina web.
// Cambia aqui categorias, productos, precios, imagenes y mensajes de WhatsApp.
// Usa siempre rutas relativas como "./assets/placeholder-catalogo.svg" para que funcione en GitHub Pages.

const TIENDA_DATA = {
  whatsappNumber: "51974498482",
  whatsappCatalogUrl: "https://wa.me/51974498482?text=Hola,%20quiero%20ver%20el%20cat%C3%A1logo%20actualizado%20de%20Curiosidades",
  mapsUrl: "https://www.google.com/maps/place/Av.+Lima+680,+Barranca+15169/@-10.752163,-77.758644,856m/data=!3m2!1e3!4b1!4m6!3m5!1s0x910737ee6831fb45:0xc2c1dae622fc111!8m2!3d-10.752163!4d-77.758644!16s%2Fg%2F11snp_yjxx?entry=ttu&g_ep=EgoyMDI2MDQyOS4wIKXMDSoASAFQAw%3D%3D",
  placeholderImage: "./assets/placeholder-catalogo.svg",

  categorias: [
    {
      nombre: "Peluches",
      descripcion: "Personajes tiernos para regalar, decorar y coleccionar.",
      imagen: "./assets/peluche-stitch-sentado.jpeg",
      mensajeWhatsApp: "Hola, quiero consultar el catálogo de peluches",
    },
    {
      nombre: "Tazas 3D y termos",
      descripcion: "Modelos kawaii y temáticos para detalles útiles.",
      imagen: "./assets/taza-snoopy-rosa.jpeg",
      mensajeWhatsApp: "Hola, quiero consultar el catálogo de tazas y termos",
    },
    {
      nombre: "Papelería kawaii",
      descripcion: "Cuadernos, libretas, cartucheras y sets creativos.",
      imagen: "./assets/cuaderno-hello-kitty-rosa.jpeg",
      mensajeWhatsApp: "Hola, quiero consultar el catálogo de papelería kawaii",
    },
    {
      nombre: "Accesorios",
      descripcion: "Llaveros, vinchas, pulseras y detalles pastel.",
      imagen: "./assets/llaveros-peluche-kawaii.jpg",
      mensajeWhatsApp: "Hola, quiero consultar el catálogo de accesorios",
    },
    {
      nombre: "Carteras y bolsos",
      descripcion: "Carteras, morrales y bolsos para regalar o estrenar.",
      imagen: "./assets/cartera-verde.jpeg",
      mensajeWhatsApp: "Hola, quiero consultar el catálogo de carteras y bolsos",
    },
    {
      nombre: "Funkos y figuras",
      descripcion: "Figuras de anime y personajes para coleccionistas.",
      imagen: "./assets/hero-figuras.jpeg",
      mensajeWhatsApp: "Hola, quiero consultar el catálogo de funkos y figuras",
    },
    {
      nombre: "Detalles especiales",
      descripcion: "Regalos románticos, decorativos y armados por temporada.",
      imagen: "./assets/cupula-rosa-roja.jpeg",
      mensajeWhatsApp: "Hola, quiero consultar detalles para fechas especiales",
    },
  ],

  productosDestacados: [
    {
      nombre: "Peluche Stitch",
      categoria: "Peluches",
      precioDesde: "S/ 25.00",
      tienePrecio: true,
      descripcion: "Modelo referencial sujeto a disponibilidad.",
      imagen: "./assets/peluche-stitch-sentado.jpeg",
      mensajeWhatsApp: "Hola, quiero consultar por Peluche Stitch",
    },
    {
      nombre: "Taza 3D Snoopy",
      categoria: "Tazas 3D y termos",
      precioDesde: "S/ 35.00",
      tienePrecio: true,
      descripcion: "Taza temática para regalar con un detalle tierno.",
      imagen: "./assets/taza-snoopy-rosa.jpeg",
      mensajeWhatsApp: "Hola, quiero consultar por Taza 3D Snoopy",
    },
    {
      nombre: "Cartuchera Kuromi",
      categoria: "Papelería kawaii",
      precioDesde: "",
      tienePrecio: false,
      descripcion: "Consulta disponibilidad, colores y modelos por WhatsApp.",
      imagen: "./assets/cartuchera-kuromi.jpeg",
      mensajeWhatsApp: "Hola, quiero consultar por Cartuchera Kuromi",
    },
    {
      nombre: "Cartera verde",
      categoria: "Carteras y bolsos",
      precioDesde: "",
      tienePrecio: false,
      descripcion: "Modelo referencial. Pregunta por colores disponibles.",
      imagen: "./assets/cartera-verde.jpeg",
      mensajeWhatsApp: "Hola, quiero consultar por Cartera verde",
    },
    {
      nombre: "Figuras de colección",
      categoria: "Funkos y figuras",
      precioDesde: "S/ 19.50",
      tienePrecio: true,
      descripcion: "Personajes favoritos para coleccionar o decorar.",
      imagen: "./assets/hero-figuras.jpeg",
      mensajeWhatsApp: "Hola, quiero consultar por Figuras de colección",
    },
    {
      nombre: "Tomatodo Hello Kitty",
      categoria: "Tazas 3D y termos",
      precioDesde: "",
      tienePrecio: false,
      descripcion: "Producto kawaii ideal para uso diario o regalo.",
      imagen: "./assets/tomatodo-hello-kitty-rosa.jpeg",
      mensajeWhatsApp: "Hola, quiero consultar por Tomatodo Hello Kitty",
    },
    {
      nombre: "Llaveros peluche kawaii",
      categoria: "Accesorios",
      precioDesde: "",
      tienePrecio: false,
      descripcion: "Detalles pequeños y tiernos para complementar un regalo.",
      imagen: "./assets/llaveros-peluche-kawaii.jpg",
      mensajeWhatsApp: "Hola, quiero consultar por Llaveros peluche kawaii",
    },
    {
      nombre: "Cúpula rosa roja",
      categoria: "Detalles especiales",
      precioDesde: "",
      tienePrecio: false,
      descripcion: "Detalle romántico y decorativo para una ocasión especial.",
      imagen: "./assets/cupula-rosa-roja.jpeg",
      mensajeWhatsApp: "Hola, quiero consultar por Cúpula rosa roja",
    },
  ],
};

window.TIENDA_DATA = TIENDA_DATA;
