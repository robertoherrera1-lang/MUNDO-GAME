# MUNDO GAME 🎮
Aplicación móvil de descubrimiento de videojuegos para el Módulo 3.

## Tecnologías
- NativeScript + Angular + TypeScript.
- Node.js + Express y SQLite.
- NgRx Store (Redux) para favoritos y lecturas recientes.
- ApplicationSettings para persistir nombre y URL del servidor.

## Requisitos del módulo
1. API Express GET filtrada por query string.
2. Catálogo con búsqueda y botón.
3. URL configurable del servidor/ngrok.
4. Servicio Angular dedicado a HTTP.
5. Settings con persistencia local.
6. Edición persistente del nombre de usuario.
7. Favoritos desde el listado.
8. Pantalla de favoritos.
9. «Leer ahora» despacha acción NgRx.
10. Lista reciente reactiva desde Store.

## API
Desde server/: `npm install` y `npm start`. Prueba `http://localhost:3000/api/health` y `/api/games?q=mario`.

## Conexión móvil
Emulador Android: `http://10.0.2.2:3000`. Teléfono: IP local de tu PC. Para acceso externo, ejecuta `ngrok http 3000` y pega la URL HTTPS en Ajustes.

## App
En la raíz: `npm install` y `ns run android` con NativeScript CLI y Android SDK instalados.

El catálogo contiene datos demostrativos almacenados en SQLite.