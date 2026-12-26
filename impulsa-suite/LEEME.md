# Código disponible de Suite

Entrega del código actual, sin el blog ni sus artículos. Incluye páginas React/TypeScript, estilos globales y por página, componentes UI, imágenes y fuentes disponibles, pruebas y migraciones.

## Arquitectura

React 19, TanStack Start y TanStack Router, Tailwind CSS v4. El HTML y las interacciones se conservan dentro de cada archivo de ruta. No utiliza react-router-dom.

## Uso

Instalar con `bun install` y ejecutar `bun run dev`. Los scripts de package.json contienen los comandos de pruebas y compilación. El entorno de despliegue original es Lovable; fuera de Lovable hay que adaptar la configuración de hosting.

## Datos y secretos

No se incluyen archivos .env, claves privadas, credenciales, datos de visitantes ni registros de solicitudes. Los formularios necesitan una conexión configurada a Lovable Cloud para guardar datos. Las migraciones describen las tablas privadas contact_submissions y job_applications. Los módulos generados de conexión no incluyen secretos privados.

## Estado verificado y pendientes

- Se capturaron las páginas del sitemap y se excluyó el blog a petición del usuario.
- Una revisión anterior comprobó 38 páginas en escritorio y teléfono, sus menús probados y sus pies.
- El cotizador se ejercitó con el descuento anual, combinación CRM/SAC y paso de la selección a Contacto.
- Las últimas páginas importadas no tienen una comparación visual completa con el original.
- No se confirmó todavía un envío completo de formulario ni el correo al propietario. No considerar los avisos verificados.
- Algunos controles de postulaciones, vídeos y otros elementos interactivos requieren completar su revisión.
- Algunas imágenes del origen no pudieron capturarse; no se sustituyeron por contenido inventado.
- Los enlaces al blog siguen en el sitio original; no se incluye su código.

Esta es una entrega del código disponible, no una certificación de que todas las funciones del portal estén terminadas.
