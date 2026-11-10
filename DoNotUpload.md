
## Cómo levantar el proyecto

```bash
npm install     # instala las dependencias (express y cors)
npm start       # levanta el servidor en http://localhost:3000
```

Con el servidor prendido ya puedes abrir la página de la videoteca en:

- <http://localhost:3000/videoteca.html>

El servidor también sirve los archivos de `public/`, así que no hace falta
usar otro servidor estático.

### Otros comandos

| Comando | Qué hace |
| --- | --- |
| `npm start` | Levanta el servidor de la API y las páginas |
| `npm run dev` | Levanta el servidor reiniciándose solo al guardar cambios |
| `npm run catalogo` | Vuelve a descargar el catálogo de videos de las APIs públicas |

---

## Videoteca de cuidados

La videoteca (`public/videoteca.html`) muestra videos reales que vienen de
**APIs públicas de video**:

| API | ¿Necesita clave? | De dónde salen los videos |
| --- | --- | --- |
| **Internet Archive** | No | Catálogo curado de videos de salud, enfermería, fisioterapia y cuidados (dominio público y acceso público) |
| **Pexels** | Sí (gratis) | Videos de stock sobre masajes, fisioterapia y cuidados de adultos mayores |
| **Pixabay** | Sí (gratis) | Videos de stock sobre nutrición, higiene y cuidados |

### Endpoint de la API

```http
GET /api/videos?q=espalda&categoria=cuidador
```

| Parámetro | Qué hace | Valores |
| --- | --- | --- |
| `q` | Busca por texto (tema) | Cualquier palabra: `espalda`, `higiene`, `caídas`... |
| `categoria` | Filtra por categoría | `todos`, `terapia`, `nutricion`, `cuidador` |

Ejemplo de respuesta:

```json
{
  "exito": true,
  "total": 42,
  "consulta": "",
  "categoria": "todos",
  "videos": [
    {
      "id": "ia:LIFEINMOTIONGeriatricCarePhysiotherapy",
      "titulo": "LIFE IN MOTION: Cuidados Geriátricos y Fisioterapia",
      "descripcion": "Guía de HelpAge India sobre cuidados geriátricos y fisioterapia...",
      "categoria": "terapia",
      "duracion": "3:43",
      "miniatura": "https://archive.org/services/img/...",
      "videoUrl": "https://archive.org/download/.../video.mp4",
      "pagina": "https://archive.org/details/...",
      "fuente": "Internet Archive",
      "licencia": "http://creativecommons.org/licenses/publicdomain/"
    }
  ]
}
```

### Filtrado

El filtrado funciona aunque el servidor de Node esté apagado:

1. La página pide los videos a `/api/videos`.
2. Si no hay respuesta, usa el catálogo guardado en `public/data/videos.json`
   y filtra en el navegador (el aviso amarillo lo explica).
3. El archivo `public/data/videos.json` se genera con `npm run catalogo`.

### Claves opcionales (Pexels y Pixabay)

Si quieren que además aparezcan videos de stock, se registran gratis en
[Pexels](https://www.pexels.com/api/) o [Pixabay](https://pixabay.com/api/docs/)
y ponen la clave en un archivo `.env` en la raíz del proyecto:

```env
PEXELS_API_KEY=tu_clave_de_pexels
PIXABAY_API_KEY=tu_clave_de_pixabay
PORT=3000
```

El archivo `.env` es opcional: sin él la videoteca sigue funcionando con
Internet Archive.

---

## Estructura del proyecto

```
├── public/                  # Páginas, estilos y scripts del navegador
│   ├── videoteca.html       # Página de la videoteca
│   ├── js/
│   │   ├── videoteca.js     # Búsqueda, filtros y reproductor de la videoteca
│   │   └── consultorio.js   # Consultorio virtual
│   ├── css/                 # Estilos de cada página
│   └── data/videos.json     # Respaldo del catálogo de videos
├── src/
│   ├── server.js            # Servidor de Express
│   ├── config.js            # Lee el archivo .env
│   ├── routes/api.js        # Rutas de la API
│   ├── controllers/         # Controladores de cada endpoint
│   └── services/
│       └── videoService.js  # Conexión con las APIs públicas de video
├── scripts/
│   └── generar-catalogo.js  # Descarga y guarda el catálogo de videos
└── package.json
```

---

## Licencias de los videos

Cada video conserva su licencia original (dominio público, Creative Commons o
acceso público). En la ficha del video se muestran la fuente, el autor y la
licencia, y cada tarjeta tiene un enlace a la página original en Internet Archive.
