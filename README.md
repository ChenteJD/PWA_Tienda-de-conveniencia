![PWA Tienda de Conveniencia](portada-pwa-tienda.webp)

# PWA Tienda de Conveniencia

Aplicación web progresiva (PWA) en React para llevar el control de los productos de una tienda de abarrotes: verlos en una tabla, registrarlos con un formulario, editarlos y eliminarlos. Se puede instalar en el celular como si fuera una app.

## Qué hace

- Muestra la lista de productos en una tabla, con su código de barras, descripción, marca, categoría, costo, precio, stock y fecha de caducidad.
- Formulario para registrar un producto nuevo o editar uno que ya existe.
- Borra productos con una confirmación antes de eliminarlos.
- Funciona con LocalStorage: los productos se guardan en el navegador, así que la app jala sin necesidad de tener la API corriendo.
- También trae un servicio listo para consumir la API de la tienda (ver abajo).

## Cómo correrla

Necesitas tener Node.js instalado.

```bash
npm install
npm run dev
```

La app se abre en el navegador en la dirección que te muestra Vite (por defecto `http://localhost:5173`).

Para armar la versión de producción:

```bash
npm run build
npm run preview
```

## Cómo guarda los datos

Por defecto la app usa `ProductServicesLocalStorage` (`src/services/ProductServicesLocalStorage.js`): todo se guarda en el LocalStorage del navegador, con la clave `products_data`. No necesitas servidor ni base de datos para usarla.

Si quieres que use la API en lugar del LocalStorage, en `src/App.jsx` cambia la importación:

```js
import ProductServices from './services/ProductServices';
```

El servicio de la API (`src/services/ProductServices.js`) apunta por defecto a `http://localhost:3000/api/products`, que es donde corre la [API de Tienda de Abarrotes](https://github.com/ChenteJD/API_groceries_api_MCV-Public). Recuerda tener la API corriendo y MongoDB configurado con tu propia URI.

## Tecnologías

- React 19 + Vite 7
- Bootstrap 5
- Axios (para hablar con la API)
- vite-plugin-pwa (para que se pueda instalar como app)

## Estructura

- `src/App.jsx` — La pantalla principal: formulario y tabla de productos.
- `src/components/` — Barra de navegación, formulario y tabla de productos.
- `src/services/` — El servicio de la API y el de LocalStorage.
- `src/models/Product.ts` — Archivo vacío, reservado para el modelo de producto.
- `public/` — Iconos de la app.
