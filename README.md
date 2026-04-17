# Video to Frame - Extractor de Fotogramas

Aplicacion web que extrae todos los fotogramas de un video directamente en tu navegador. No se necesita servidor - todo el procesamiento se realiza del lado del cliente usando FFmpeg.wasm.

## Caracteristicas

- **Subida de video**: Arrastra y suelta o haz clic para subir (MP4, MOV, AVI, WebM, MKV, OGG)
- **Vista previa de video**: Reproduce el video antes de extraer
- **Extraccion de fotogramas**: Elige cuantos fotogramas por segundo extraer (1, 2, 5, 10, 15, 24, 30 FPS o todos)
- **Galeria de fotogramas**: Visualiza todos los fotogramas extraidos en una cuadricula ajustable
- **Seleccion**: Selecciona fotogramas individuales o todos
- **Formato de salida**: PNG (alta calidad) o JPEG (con control de calidad)
- **Descarga individual**: Descarga cualquier fotograma con un clic
- **Descarga ZIP**: Descarga todos los fotogramas o solo los seleccionados como ZIP
- **Navegador de fotogramas**: Barra deslizante para navegar entre fotogramas
- **Visor de fotograma**: Vista ampliada con navegacion por teclado
- **Procesamiento local**: 100% en el navegador, tus videos no se suben a ningun servidor

## Requisitos

- Node.js 18 o superior
- npm

## Instalacion

```bash
cd "c:/Users/FX507/Desktop/video to frame"
npm install
```

## Ejecucion

```bash
npm run dev
```

Abre http://localhost:3000 en tu navegador.

## Tecnologias

- **Next.js 14** con TypeScript
- **Tailwind CSS** para estilos
- **@ffmpeg/ffmpeg** + **@ffmpeg/util** para procesamiento de video en el navegador
- **JSZip** para crear archivos ZIP
- **file-saver** para descargar archivos

## Notas importantes

- La primera vez que subas un video, la aplicacion descargara FFmpeg.wasm (~30 MB). Esto solo ocurre una vez por sesion.
- Extraer todos los fotogramas de un video largo puede consumir mucha memoria. Se recomienda usar 1-5 FPS para videos largos.
- Los navegadores basados en Chromium (Chrome, Edge, Brave) ofrecen mejor compatibilidad con FFmpeg.wasm.
- Se requiere que el servidor envie los headers CORS correctos (ya configurado en next.config.js).
