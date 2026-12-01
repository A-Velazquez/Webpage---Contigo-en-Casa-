/**
 * Servicio de la videoteca.
 *
 * Conecta la página con APIs públicas de video:
 *  - Internet Archive: catálogo curado + búsqueda libre (no necesita clave).
 *  - Pexels y Pixabay: se activan si hay clave en el entorno (opcionales).
 *
 * Todos los videos se devuelven en el mismo formato para que la página
 * no tenga que saber de dónde viene cada uno.
 */

const fs = require('fs');
const path = require('path');

// ---------------------------------------------------------------
// Categorías de la videoteca
// ---------------------------------------------------------------
const CATEGORIAS = {
    terapia: { nombre: 'Masajes y Terapia', icono: 'bi-activity' },
    nutricion: { nombre: 'Nutrición', icono: 'bi-apple' },
    cuidador: { nombre: 'Para el Cuidador', icono: 'bi-heart' }
};

// Palabras que no queremos en los resultados de búsqueda libre
const PALABRAS_BLOQUEADAS = new RegExp(
    [
        'nsfw', 'nude', 'naked', 'porn', 'erotic', 'erotica', 'sexual', 'xxx',
        'hentai', 'masturbat\\w*', 'orgasm', 'penis', 'vagina', 'bdsm', 'escort',
        'strip\\w*', 'orgy', 'fetish', 'incest', 'cocaine', 'cannabis', 'meth',
        'suicide', 'murder', 'hitler', 'nazi', 'racis\\w*', 'slave', 'whore',
        'prostitut\\w*', 'hooker', 'lingerie', 'topless', 'bikini', 'kamasutra',
        'tantra', 'sensual', 'creampie', 'cumshot', 'blowjob', 'anal', 'thai massage'
    ].join('|'),
    'i'
);

// Los videos de las APIs públicas vienen con títulos en inglés,
// así que traducimos las palabras más comunes de la página.
const PALABRAS_TRADUCIDAS = {
    espalda: 'back pain spine',
    piernas: 'leg exercises mobility',
    movilidad: 'joint mobility exercises',
    articulaciones: 'joint mobility',
    rigidez: 'stiff joints stretching',
    estiramientos: 'stretching exercise',
    ejercicio: 'exercise health',
    masajes: 'massage therapy',
    masaje: 'massage therapy',
    fisioterapia: 'physiotherapy rehabilitation',
    terapia: 'therapy rehabilitation',
    higiene: 'personal hygiene',
    alimentacion: 'nutrition food',
    nutricion: 'nutrition food vitamins',
    vitaminas: 'vitamins food',
    dieta: 'diet nutrition',
    hydratacion: 'water hydration',
    agua: 'water drinking'
};

// Solo mostramos videos que tienen que ver con los cuidados.
// Así evitamos que aparezcan películas, series o anuncios que no son del tema.
const PALABRAS_DE_CUIDADO =
    /\b(nursing|nurse|caregivers?|therapy|therapist|rehabilitation|massage|elderly|seniors?|geriatrics?|dementia|alzheimer|patients?|first aid|wheelchair|walker|nutrition|vitamins?|hydration|dysphagia|swallow|wellness|wellbeing|hospice|arthritis|mobility|joints?|balance|falls?|stretching|physiotherapy|injur\w*|spine|hip|knee|hygiene|nursing home)\b/i;

// Títulos que no tienen que ver con los cuidados (películas, series, anuncios)
const PALABRAS_NO_CUIDADO =
    /lavadora|washer|temporada|season|netflix|pelicula|movie|episode|trailer|comercial|commercial|anime|komi|hentai|full movie|official trailer|ribbon cutting|promo|grand opening|advertisement|concert|gameplay/i;

// ---------------------------------------------------------------
// Catálogo curado de Internet Archive (textos en español)
// ---------------------------------------------------------------
const CATALOGO_CURADO = [
    {
        id: 'local:cambio-sabana',
        archivoLocal: 'Cambio de sabana con paciente en la cama.mp4',
        categoria: 'cuidador',
        titulo: 'Cambio de sábana con el paciente en la cama',
        descripcion: 'Técnica paso a paso para cambiar la sábana con el paciente acostado, cuidando su comodidad y evitando esfuerzos innecesarios.',
        etiquetas: ['cambio de sábana', 'higiene', 'cama', 'cuidador'],
        duracionSegundos: 23
    },
    {
        id: 'local:cuidado-postural',
        archivoLocal: 'Cuidado postural para movilización de pacientes.mp4',
        categoria: 'cuidador',
        titulo: 'Cuidado postural para movilización de pacientes',
        descripcion: 'Posturas y técnica corporal para movilizar a un paciente de forma segura, protegiendo la espalda de quien cuida.',
        etiquetas: ['postura', 'movilización', 'ergonomía', 'cuidador'],
        duracionSegundos: 54
    },
    {
        id: 'local:cambio-panal',
        archivoLocal: 'Desmostracion de cambio de pañal a paciente.mp4',
        categoria: 'cuidador',
        titulo: 'Demostración de cambio de pañal a un paciente',
        descripcion: 'Procedimiento para cambiar el pañal con higiene, comodidad y respeto por la persona cuidada.',
        etiquetas: ['cambio de pañal', 'higiene', 'cuidado diario', 'cuidador'],
        duracionSegundos: 39
    },
    {
        id: 'local:movilizacion-pacientes',
        archivoLocal: 'Movilización de Pacientes.mp4',
        categoria: 'cuidador',
        titulo: 'Movilización de pacientes',
        descripcion: 'Métodos para mover a una persona con seguridad dentro de la cama y prevenir lesiones en el paciente y en el cuidador.',
        etiquetas: ['movilización', 'prevención de lesiones', 'cama', 'cuidador'],
        duracionSegundos: 303
    },
    {
        id: 'local:cama-silla-ruedas',
        archivoLocal: 'Pasar paciente de cama a silla de ruedaws.mp4',
        categoria: 'cuidador',
        titulo: 'Pasar a un paciente de la cama a la silla de ruedas',
        descripcion: 'Técnica de transferencia de la cama a la silla de ruedas con apoyo, equilibrio y seguridad para ambos.',
        etiquetas: ['transferencia', 'silla de ruedas', 'movilización', 'cuidador'],
        duracionSegundos: 78
    }
];

// ---------------------------------------------------------------
// Cache en memoria de los videos ya consultados
// ---------------------------------------------------------------
const cacheVideos = new Map();
const DURACION_CACHE = 6 * 60 * 60 * 1000; // 6 horas

// ---------------------------------------------------------------
// Utilidades pequeñas
// ---------------------------------------------------------------

// Quita etiquetas HTML y deja el texto limpio
function limpiarTexto(texto) {
    if (!texto) {
        return '';
    }

    return String(texto)
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

// Convierte "10:41" o "0:16:00" en segundos
function aSegundos(valor) {
    if (valor === undefined || valor === null || valor === '') {
        return 0;
    }

    if (typeof valor === 'number') {
        return valor;
    }

    const partes = String(valor).split(':').map((parte) => parseFloat(parte));

    if (partes.some((parte) => Number.isNaN(parte))) {
        return 0;
    }

    return partes.reduce((total, parte) => total * 60 + parte, 0);
}

// Muestra la duración en formato "8:45" o "1:02:30"
function formatearDuracion(segundos) {
    if (!segundos || segundos < 0) {
        return null;
    }

    const total = Math.round(segundos);
    const horas = Math.floor(total / 3600);
    const minutos = Math.floor((total % 3600) / 60);
    const segundosFinales = total % 60;

    if (horas > 0) {
        return `${horas}:${String(minutos).padStart(2, '0')}:${String(segundosFinales).padStart(2, '0')}`;
    }

    return `${minutos}:${String(segundosFinales).padStart(2, '0')}`;
}

// Arma la URL de descarga de un archivo de Internet Archive
function urlDescarga(identificador, nombreArchivo) {
    const ruta = String(nombreArchivo)
        .split('/')
        .map((parte) => encodeURIComponent(parte))
        .join('/');

    return `https://archive.org/download/${identificador}/${ruta}`;
}

// Base pública del backend. Los videos viven en public/videos y el frontend
// se sirve desde otro dominio, así que la URL debe ser absoluta.
function basePublica() {
    const base =
        process.env.PUBLIC_BASE_URL ||
        process.env.RENDER_EXTERNAL_URL ||
        (process.env.NODE_ENV === 'production'
            ? 'https://contigo-en-casa.onrender.com'
            : `http://localhost:${process.env.PORT || 3000}`);

    return String(base).replace(/\/+$/, '');
}

// Arma la URL de un video local, codificando espacios y acentos.
function urlVideoLocal(nombreArchivo) {
    const ruta = String(nombreArchivo)
        .split('/')
        .map((parte) => encodeURIComponent(parte))
        .join('/');

    return `${basePublica()}/videos/${ruta}`;
}

// Convierte un video local del catálogo al formato de la videoteca.
function normalizarVideoLocal(curado) {
    const duracion = Number(curado.duracionSegundos || 0);

    return {
        id: curado.id,
        titulo: curado.titulo,
        descripcion: curado.descripcion,
        categoria: curado.categoria,
        etiquetas: curado.etiquetas || [],
        duracionSegundos: duracion,
        duracion: formatearDuracion(duracion),
        miniatura: '/images/tumbnail.jpg',
        videoUrl: urlVideoLocal(curado.archivoLocal),
        embedUrl: null,
        pagina: null,
        fuente: 'Contigo en Casa',
        autor: 'INADEJ',
        licencia: 'Uso institucional',
        anio: null
    };
}

// Elige el mejor archivo de video para reproducir en la web
function elegirArchivoVideo(archivos) {
    const candidatos = (archivos || [])
        .filter((archivo) => /\.(mp4|m4v)$/i.test(archivo.name || ''))
        .filter((archivo) => Number(archivo.size || 0) > 2_000_000)
        .filter((archivo) => Number(archivo.length || 0) > 15);

    if (candidatos.length === 0) {
        return null;
    }

    // Preferimos los formatos ligeros para la web
    const prioridad = {
        '512kb mpeg4': 0,
        'h.264': 1,
        'h.264 ia': 2,
        'mpeg4': 3,
        'h.264 sd': 4,
        'h.264 hd': 5,
        'm4v': 6
    };

    candidatos.sort((a, b) => {
        const diferencia = (prioridad[a.format] ?? 9) - (prioridad[b.format] ?? 9);

        if (diferencia !== 0) {
            return diferencia;
        }

        // En empates gana el archivo más largo (partes de una misma película)
        return Number(b.length || 0) - Number(a.length || 0);
    });

    return candidatos[0];
}

// Saca las palabras clave de un texto (para buscar y filtrar)
function palabrasClave(texto) {
    return String(texto || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // quita los acentos
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter((palabra) => palabra.length > 2);
}

// ---------------------------------------------------------------
// Internet Archive
// ---------------------------------------------------------------

// Pide los metadatos de un video en Internet Archive
async function pedirMetadatosInternetArchive(identificador) {
    const respuesta = await fetch(
        `https://archive.org/metadata/${encodeURIComponent(identificador)}`,
        { headers: { Accept: 'application/json' } }
    );

    if (!respuesta.ok) {
        throw new Error(`Internet Archive respondió ${respuesta.status}`);
    }

    return respuesta.json();
}

// Pide los metadatos pero reintentando si el servidor se satura
async function pedirMetadatosConReintento(identificador) {
    for (let intento = 1; intento <= 3; intento++) {
        try {
            return await pedirMetadatosInternetArchive(identificador);
        } catch (error) {
            if (intento === 3) {
                throw error;
            }

            // Esperamos un poquito y volvemos a intentar
            await new Promise((resolver) => setTimeout(resolver, 400 * intento));
        }
    }
}

// Convierte los metadatos de Internet Archive al formato de la videoteca
function normalizarInternetArchive(identificador, metadatos, curado) {
    const datos = metadatos.metadata || {};

    // Si el catálogo dice qué archivo usar, lo buscamos por su nombre
    let archivo = null;

    if (curado && curado.archivo) {
        archivo = (metadatos.files || []).find((item) => item.name === curado.archivo);
    }

    if (!archivo) {
        archivo = elegirArchivoVideo(metadatos.files || []);
    }

    const duracion = archivo
        ? Number(archivo.length || 0)
        : aSegundos(datos.runtime);

    // Cada archivo tiene su propio id para no repetir el mismo video
    const id = curado && curado.archivo
        ? `ia:${identificador}::${curado.archivo}`
        : `ia:${identificador}`;

    return {
        id,
        titulo: (curado && curado.titulo) || limpiarTexto(datos.title) || identificador,
        descripcion:
            (curado && curado.descripcion) ||
            limpiarTexto(datos.description) ||
            'Video de cuidados disponible en Internet Archive.',
        categoria: (curado && curado.categoria) || inferirCategoria(`${datos.title} ${datos.subject}`),
        etiquetas: (curado && curado.etiquetas) || [],
        duracionSegundos: Math.round(duracion),
        duracion: formatearDuracion(duracion),
        miniatura: `https://archive.org/services/img/${identificador}`,
        videoUrl: archivo ? urlDescarga(identificador, archivo.name) : null,
        embedUrl: `https://archive.org/embed/${identificador}`,
        pagina: `https://archive.org/details/${identificador}`,
        fuente: 'Internet Archive',
        autor: limpiarTexto(datos.creator) || 'Internet Archive',
        licencia: datos.licenseurl || 'Consulta la licencia en Internet Archive',
        anio: datos.year || null
    };
}

// Deduce la categoría según las palabras del título
function inferirCategoria(texto) {
    const palabras = palabrasClave(texto).join(' ');

    if (/nutricion|alimento|comida|vitamina|dieta|agua|fruta|higiene/.test(palabras)) {
        return 'nutricion';
    }

    if (/masaje|fisioterapia|movilidad|estiramiento|articulacion|ejercicio|yoga|rehabilitacion/.test(palabras)) {
        return 'terapia';
    }

    return 'cuidador';
}

// Temas ya revisados para buscar en Internet Archive.
// Cada tema trae las palabras con las que el usuario puede escribirlo en español.
const TEMAS_BUSQUEDA = [
    { claves: ['nursing', 'enfermeria', 'enfermero', 'enfermera'], consulta: 'nursing care', categoria: 'cuidador' },
    { claves: ['higiene', 'hygiene', 'bano', 'aseo'], consulta: 'personal hygiene', categoria: 'cuidador' },
    { claves: ['caida', 'caidas', 'balance', 'equilibrio'], consulta: 'fall prevention', categoria: 'cuidador' },
    { claves: ['primeros', 'auxilios', 'rescate', 'urgencia'], consulta: 'first aid', categoria: 'cuidador' },
    { claves: ['demencia', 'alzheimer'], consulta: 'dementia care', categoria: 'cuidador' },
    { claves: ['fisioterapia', 'fisiatra', 'terapia'], consulta: 'physical therapy', categoria: 'terapia' },
    { claves: ['movilidad', 'articulacion', 'articulaciones', 'estiramiento', 'estiramientos'], consulta: 'joint mobility exercise', categoria: 'terapia' },
    { claves: ['masaje', 'masajes'], consulta: 'massage therapy', categoria: 'terapia' },
    { claves: ['nutricion', 'vitaminas', 'dieta', 'alimento', 'alimentos'], consulta: 'nutrition food', categoria: 'nutricion' },
    { claves: ['agua', 'hidratacion'], consulta: 'water drinking health', categoria: 'nutricion' }
];

// Busca los temas que tienen que ver con lo que escribió el usuario
function buscarTemas(termino) {
    const palabras = palabrasClave(termino);

    if (palabras.length === 0) {
        return [];
    }

    return TEMAS_BUSQUEDA.filter((tema) =>
        tema.claves.some((clave) => palabras.some((palabra) => palabra === clave || clave.startsWith(palabra)))
    );
}

// Busca videos en Internet Archive (búsqueda por título)
async function buscarEnInternetArchive(consulta) {
    const query = `title:("${consulta}") AND mediatype:(movies) AND NOT subject:(erotic OR nsfw OR porn)`;
    const url =
        'https://archive.org/advancedsearch.php?q=' +
        encodeURIComponent(query) +
        '&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=description&fl%5B%5D=subject&fl%5B%5D=year' +
        '&rows=20&page=1&output=json';

    const respuesta = await fetch(url, { headers: { Accept: 'application/json' } });

    if (!respuesta.ok) {
        throw new Error(`La búsqueda en Internet Archive falló (${respuesta.status})`);
    }

    const datos = await respuesta.json();
    const encontrados = (datos.response && datos.response.docs) || [];

    return encontrados
        .filter((item) => !PALABRAS_BLOQUEADAS.test(`${item.title} ${item.subject} ${item.description || ''}`))
        .filter((item) => PALABRAS_DE_CUIDADO.test(`${item.title || ''}`))
        .filter((item) => !PALABRAS_NO_CUIDADO.test(`${item.title || ''}`))
        .slice(0, 6);
}

// Carga el catálogo curado (usando el archivo local si ya existe)
async function cargarCatalogoCurado() {
    // La videoteca muestra únicamente los videos institucionales guardados
    // en public/videos. Ya no se consultan APIs externas para el catálogo.
    return CATALOGO_CURADO
        .filter((curado) => curado.archivoLocal)
        .map((curado) => normalizarVideoLocal(curado));
}

// Si la API está caída, usamos el archivo JSON guardado en public/data
function leerCatalogoLocal() {
    const ruta = path.join(__dirname, '..', '..', 'public', 'data', 'videos.json');

    if (!fs.existsSync(ruta)) {
        return null;
    }

    try {
        const contenido = fs.readFileSync(ruta, 'utf8');
        const datos = JSON.parse(contenido);

        if (!Array.isArray(datos.videos)) {
            return null;
        }

        // Ignoramos los videos que ya no tienen archivo reproducible
        return datos.videos.filter((video) => video && video.videoUrl);
    } catch (error) {
        console.error('No se pudo leer el catálogo local:', error.message);
        return null;
    }
}

// Devuelve el catálogo curado completo (de la caché, de la API o del archivo local)
async function obtenerCatalogo() {
    if (cacheVideos.size > 0) {
        return Array.from(cacheVideos.values());
    }

    const catalogo = await cargarCatalogoCurado();

    catalogo.forEach((video) => cacheVideos.set(video.id, video));

    return catalogo;
}

// Vuelve a consultar Internet Archive para tener los datos frescos
async function refrescarCatalogo() {
    const catalogo = await cargarCatalogoCurado();

    catalogo.forEach((video) => cacheVideos.set(video.id, video));

    return catalogo;
}

// ---------------------------------------------------------------
// Pexels (opcional: necesita PEXELS_API_KEY)
// ---------------------------------------------------------------
async function buscarEnPexels(termino) {
    const clave = process.env.PEXELS_API_KEY;

    if (!clave) {
        return [];
    }

    // Si el usuario escribe en español, buscamos también la palabra en inglés
    const traducciones = palabrasClave(termino)
        .map((palabra) => PALABRAS_TRADUCIDAS[palabra])
        .filter(Boolean);

    const busqueda = traducciones.length > 0 ? traducciones.join(' ') : termino;

    const url = `https://api.pexels.com/videos/search?query=${encodeURIComponent(busqueda)}&per_page=12&locale=es-MX`;
    const respuesta = await fetch(url, { headers: { Authorization: clave } });

    if (!respuesta.ok) {
        throw new Error(`Pexels respondió ${respuesta.status}`);
    }

    const datos = await respuesta.json();

    return (datos.videos || [])
        .filter((video) => !PALABRAS_BLOQUEADAS.test(video.url || ''))
        .map((video) => {
            const archivos = (video.video_files || []).filter((archivo) => archivo.file_type === 'video/mp4');
            const hd = archivos.find((archivo) => archivo.quality === 'hd');
            const elegido = hd || archivos[0];

            return {
                id: `pexels:${video.id}`,
                titulo: video.url || 'Video de cuidados',
                descripcion: `Video de stock gratuito de Pexels${video.user ? `, subido por ${video.user.name}` : ''}.`,
                categoria: inferirCategoria(`${video.url} ${(video.tags || []).join(' ')}`),
                etiquetas: [],
                duracionSegundos: Math.round(video.duration || 0),
                duracion: formatearDuracion(video.duration),
                miniatura: video.image || '',
                videoUrl: elegido ? elegido.link : null,
                embedUrl: elegido ? elegido.link : null,
                pagina: video.url,
                fuente: 'Pexels',
                autor: video.user ? video.user.name : 'Pexels',
                licencia: 'Gratis para uso libre (Pexels)',
                anio: null
            };
        });
}

// ---------------------------------------------------------------
// Pixabay (opcional: necesita PIXABAY_API_KEY)
// ---------------------------------------------------------------
async function buscarEnPixabay(termino) {
    const clave = process.env.PIXABAY_API_KEY;

    if (!clave) {
        return [];
    }

    const url = `https://pixabay.com/api/videos/?key=${clave}&q=${encodeURIComponent(termino)}&per_page=12&safesearch=true`;
    const respuesta = await fetch(url);

    if (!respuesta.ok) {
        throw new Error(`Pixabay respondió ${respuesta.status}`);
    }

    const datos = await respuesta.json();

    return (datos.hits || []).map((video) => ({
        id: `pixabay:${video.id}`,
        titulo: `Video de ${(video.tags || []).join(', ')}`,
        descripcion: `Video de stock gratuito de Pixabay${video.user ? `, subido por ${video.user}` : ''}.`,
        categoria: inferirCategoria((video.tags || []).join(' ')),
        etiquetas: video.tags || [],
        duracionSegundos: Math.round(video.duration || 0),
        duracion: formatearDuracion(video.duration),
        miniatura: video.videos && video.videos.medium ? video.videos.medium.url : '',
        videoUrl: video.videos && video.videos.large ? video.videos.large.url : null,
        embedUrl: video.videos && video.videos.large ? video.videos.large.url : null,
        pagina: video.pageURL,
        fuente: 'Pixabay',
        autor: video.user || 'Pixabay',
        licencia: 'Gratis para uso libre (Pixabay)',
        anio: null
    }));
}

// ---------------------------------------------------------------
// Filtrado (esto es lo que usa la página)
// ---------------------------------------------------------------

// Revisa si un video coincide con el texto buscado
function coincideConTexto(video, texto) {
    if (!texto) {
        return true;
    }

    const palabras = palabrasClave(texto);

    if (palabras.length === 0) {
        return true;
    }

    const info = palabrasClave(
        `${video.titulo} ${video.descripcion} ${(video.etiquetas || []).join(' ')} ${video.fuente}`
    ).join(' ');

    // Basta con que una de las palabras aparezca
    return palabras.some((palabra) => info.includes(palabra));
}

// Función principal: devuelve los videos filtrados
async function obtenerVideos({ consulta = '', categoria = 'todos' } = {}) {
    const catalogo = await obtenerCatalogo();
    const termino = String(consulta || '').trim();

    // Solo se busca y filtra dentro de los videos institucionales.
    return catalogo.filter((video) => {
        const coincideCategoria =
            categoria === 'todos' || categoria === 'sin filtro' || video.categoria === categoria;

        return coincideCategoria && coincideConTexto(video, termino);
    });
}

// Busca en las APIs externas y junta los resultados
async function buscarExternos(termino) {
    const resultados = [];
    const errores = [];

    // En Internet Archive buscamos con los temas ya revisados
    const temas = buscarTemas(termino);

    const consultas = [
        ...temas.map((tema) => [
            `Internet Archive (${tema.consulta})`,
            async () => {
                const crudos = await buscarEnInternetArchive(tema.consulta);

                // Le ponemos la categoría del tema
                return crudos.map((crudo) => ({ ...crudo, categoriaTema: tema.categoria }));
            }
        ]),
        ['Pexels', () => buscarEnPexels(termino)],
        ['Pixabay', () => buscarEnPixabay(termino)]
    ];
    const respuestas = await Promise.all(
        consultas.map(async ([nombre, buscar]) => {
            try {
                const datos = await buscar();
                return { nombre, datos };
            } catch (error) {
                errores.push(`${nombre}: ${error.message}`);
                return { nombre, datos: [] };
            }
        })
    );

    respuestas.forEach(({ datos }) => {
        datos.forEach((item) => resultados.push(item));
    });

    if (errores.length > 0) {
        console.warn('Búsqueda parcial en las APIs públicas ->', errores.join(' | '));
    }

    // Completamos los datos de los videos externos de Internet Archive
    const externos = [];
    for (const video of resultados) {
        // Los resultados de Internet Archive vienen "crudos", hay que completarlos
        if (video.identifier) {
            try {
                const metadatos = await pedirMetadatosConReintento(video.identifier);
                const normalizado = normalizarInternetArchive(video.identifier, metadatos, null);

                // Si el video es de un tema, usamos la categoría de ese tema
                if (video.categoriaTema) {
                    normalizado.categoria = video.categoriaTema;
                    normalizado.etiquetas = [video.categoriaTema, 'internet archive'];
                }

                externos.push(normalizado);
            } catch (error) {
                console.error(`No se pudo completar el video ${video.identifier}:`, error.message);
            }
        } else {
            externos.push(video);
        }
    }

    return externos;
}

module.exports = {
    CATEGORIAS,
    CATALOGO_CURADO,
    obtenerVideos,
    refrescarCatalogo,
    formatearDuracion
};
