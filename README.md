# MUNDO GAME 🎮

Aplicación móvil de descubrimiento y biblioteca personal de videojuegos para el Módulo 3.

## Tecnologías
- NativeScript + Angular + TypeScript.
- Node.js + Express y SQLite.
- NgRx Store, patrón Redux, para favoritos y videojuegos seleccionados.
- ApplicationSettings para persistir el nombre y la URL de la API.

## Requisitos del módulo
1. Backend Node.js + Express con servicio GET filtrable por query string.
2. Catálogo de videojuegos con campo de búsqueda y botón funcional.
3. URL configurable de Express/Ngrok para la conexión HTTP desde NativeScript.
4. Servicio Angular dedicado a las solicitudes HTTP.
5. Sección Ajustes que lee y persiste el nombre con ApplicationSettings.
6. Edición del nombre de jugador con persistencia local.
7. Icono de estrella para guardar favoritos desde el catálogo.
8. Sección Favoritos con los videojuegos guardados.
9. Botón **Jugar ahora** en Favoritos que despacha la acción `playNow` al Store.
10. Sección Jugados que muestra reactivamente los elementos seleccionados consultando NgRx Store.

## Ejecutar el backend
Desde la carpeta `server`:

```bash
npm install
npm start
```

Comprobar:
- `http://localhost:3000/api/health`
- `http://localhost:3000/api/games?q=mario`

## Conexión móvil
- Emulador Android: `http://10.0.2.2:3000`.
- Teléfono físico: usa la IP local de la computadora en la misma red.
- Ngrok: ejecuta `ngrok http 3000` y pega la URL HTTPS en Ajustes.

## Ejecutar la app
En la raíz del proyecto, instala las dependencias y ejecuta NativeScript con Android SDK configurado:

```bash
npm install
ns run android
```

El catálogo inicial contiene datos demostrativos almacenados en SQLite. Los favoritos y la lista de Jugados viven en el Store durante la sesión.
