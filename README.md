# Curiosidades, Detalles y Mas

Web tipo vitrina/catalogo para la tienda **Curiosidades, Detalles y Mas** de Barranca, Peru.

La pagina no tiene carrito ni pagos online. Su objetivo es mostrar categorias y productos referenciales para que el cliente escriba por WhatsApp.

## Archivos principales

- `index.html`: estructura de la pagina.
- `styles.css`: colores, tamanos, espacios y diseno responsive.
- `data.js`: archivo facil de editar para categorias, productos, precios, fotos y mensajes de WhatsApp.
- `script.js`: genera automaticamente categorias y productos desde `data.js`.
- `assets/`: fotos y logos con nombres simples para que funcionen en GitHub Pages.
- `INVENTARIO_ASSETS.md`: lista de imagenes clasificadas.

## Como cambiar productos

Abre `data.js`.

Busca esta parte:

```js
productosDestacados: [
```

Cada producto tiene esta forma:

```js
{
  nombre: "Taza 3D Snoopy",
  categoria: "Tazas 3D y termos",
  precioDesde: "S/ 35.00",
  tienePrecio: true,
  descripcion: "Taza tematica para regalar con un detalle tierno.",
  imagen: "./assets/taza-snoopy-rosa.jpeg",
  mensajeWhatsApp: "Hola, quiero consultar por Taza 3D Snoopy",
}
```

Puedes cambiar:

- `nombre`: nombre que se ve en la tarjeta.
- `categoria`: texto pequeno arriba del nombre.
- `precioDesde`: precio referencial.
- `tienePrecio`: usa `true` si quieres mostrar precio, o `false` si quieres mostrar "Consultar disponibilidad".
- `descripcion`: texto corto del producto.
- `imagen`: foto del producto.
- `mensajeWhatsApp`: mensaje que se enviara al tocar el boton.

## Como cambiar imagenes

1. Copia la foto dentro de la carpeta `assets`.
2. Ponle un nombre simple, sin espacios ni tildes.

Ejemplos:

```text
peluche-stitch.jpeg
taza-snoopy.jpeg
cartera-verde.jpeg
```

3. En `data.js`, cambia la ruta:

```js
imagen: "./assets/peluche-stitch.jpeg"
```

Si todavia no tienes foto, usa:

```js
imagen: "./assets/placeholder-catalogo.svg"
```

## Como cambiar categorias

En `data.js`, busca:

```js
categorias: [
```

Ahi puedes cambiar el nombre, descripcion, imagen y mensaje de WhatsApp de cada categoria.

## Como cambiar el WhatsApp

En `data.js`, busca:

```js
whatsappNumber: "51974498482",
```

El numero debe ir sin `+`, sin espacios y con codigo de pais.

Ejemplo:

```js
whatsappNumber: "51974498482",
```

## Como ver la web en tu computadora

Abre `index.html` en el navegador.

No necesitas instalar nada porque es una web estatica.

## Como subir a GitHub Pages

Sube estos archivos y carpetas al repositorio:

- `index.html`
- `styles.css`
- `script.js`
- `data.js`
- `assets/`
- `README.md`

Luego en GitHub:

1. Entra a tu repositorio.
2. Ve a `Settings`.
3. Entra a `Pages`.
4. En `Build and deployment`, elige:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Guarda.

Importante: si no se ven las fotos en GitHub, revisa que la carpeta `assets` tambien haya sido subida.
