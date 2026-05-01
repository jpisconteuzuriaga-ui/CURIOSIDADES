# Curiosidades, Detalles y Más

Web local de la tienda **Curiosidades, Detalles y Más** de Barranca, Perú.

## Archivos principales

- `index.html`: estructura de la página.
- `styles.css`: colores, tamaños, espacios y diseño responsive.
- `productos.js`: lista editable de productos.
- `script.js`: genera automáticamente las tarjetas y enlaces de WhatsApp.
- `assets/`: imágenes con nombres simples para que carguen bien en GitHub Pages.
- `imagenes/`: fotos reales del negocio.

## Cómo editar productos

Abre `productos.js`.

Cada producto tiene esta forma:

```js
{
  nombre: "Taza 3D Snoopy",
  categoria: "Tazas 3D",
  descripcion: "Detalle dulce y útil para regalar.",
  precio: "Desde S/ 35.00",
  imagen: "./assets/taza-snoopy.jpg",
}
```

Puedes cambiar:

- `nombre`: nombre visible del producto.
- `categoria`: texto pequeño arriba del nombre.
- `descripcion`: explicación corta.
- `precio`: ejemplo `Desde S/ 25.00`, `PEN 59.00` o `Consultar precio`.
- `imagen`: ruta de la foto dentro de la carpeta `assets`.

Si todavía no tienes foto, usa:

```js
imagen: "./assets/placeholder-catalogo.svg"
```

## Cómo cambiar fotos

1. Copia la foto dentro de la carpeta `assets`.
2. Usa nombres simples, por ejemplo:

```text
peluche-stitch.jpg
taza-snoopy.jpg
mochila-mickey.jpg
ramo-romantico.jpg
```

3. En `productos.js`, cambia la ruta:

```js
imagen: "./imagenes/peluche-stitch.jpg"
```

Para GitHub Pages es mejor usar:

```js
imagen: "./assets/peluche-stitch.jpg"
```

## WhatsApp

El número configurado está en `productos.js`:

```js
const WHATSAPP_NUMBER = "51974498482";
```

Si cambias el número, usa formato internacional sin `+`, sin espacios.

## Cómo ver la web

Abre `index.html` en el navegador.

No necesitas instalar nada porque es una web estática.

## Cómo subir a GitHub Pages

Antes de subir, revisa que no estés publicando archivos internos como Excel de clientes, registros o documentos privados. Ya agregué `.gitignore` para ignorar esos archivos comunes.

1. Crea un repositorio en GitHub.
2. Sube todos los archivos y carpetas de este proyecto.
3. En GitHub entra a `Settings > Pages`.
4. En `Build and deployment`, elige:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Guarda.
6. GitHub te dará un enlace público.

Las rutas ya están preparadas como relativas, por ejemplo `./assets/foto.jpg`, para funcionar en GitHub Pages.

