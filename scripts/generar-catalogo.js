/**
 * Genera los archivos public/data/videos.json y
 * contigo_en_casa_react/public/data/videos.json
 *
 * Ese archivo guarda una copia del catálogo de la videoteca. El frontend lo
 * usa como respaldo cuando la API no responde, para que el filtrado siga
 * funcionando.
 *
 * En producción conviene definir PUBLIC_BASE_URL con la URL del backend para
 * que los videos queden apuntando al dominio correcto:
 *
 *   PUBLIC_BASE_URL=https://contigo-en-casa.onrender.com node scripts/generar-catalogo.js
 */
const fs = require('fs');
const path = require('path');
const { cargarEnv } = require('../src/config');
const videoService = require('../src/services/videoService');

cargarEnv();

async function main() {
    console.log('Generando el catálogo local de la videoteca...');

    const videos = await videoService.refrescarCatalogo();

    if (videos.length === 0) {
        console.error('No se obtuvo ningún video. Revisa el catálogo en videoService.js.');
        process.exit(1);
    }

    const contenido = {
        generado: new Date().toISOString(),
        total: videos.length,
        categorias: videoService.CATEGORIAS,
        videos
    };

    const destinos = [
        path.join(__dirname, '..', 'public', 'data', 'videos.json'),
        path.join(__dirname, '..', 'contigo_en_casa_react', 'public', 'data', 'videos.json')
    ];

    const json = JSON.stringify(contenido, null, 2) + '\n';

    for (const archivo of destinos) {
        fs.mkdirSync(path.dirname(archivo), { recursive: true });
        fs.writeFileSync(archivo, json, 'utf8');
        console.log(`Listo: ${videos.length} videos guardados en ${archivo}`);
    }
}

main().catch((error) => {
    console.error('Error al generar el catálogo:', error);
    process.exit(1);
});
