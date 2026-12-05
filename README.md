# Portafolio personal | Version CDN

Portafolio de una pagina con diseno minimalista e inspiracion astronomica. HTML, CSS y JavaScript separados; sin backend ni instalacion de dependencias.

## Abrir el proyecto

1. Descomprime el ZIP completo.
2. Abre `index.html` en Chrome, Edge o Firefox con conexion a internet. Puedes utilizar Live Server en VS Code.
3. Tailwind CSS 3.4.17, SweetAlert2 11.14.5 y Lucide 0.468.0 se cargan directamente por CDN desde el HTML. No hay carpeta vendor ni proceso npm.

## Estructura

- `index.html`: estructura y enlaces a las librerias.
- `css/styles.css`: identidad visual y detalles personalizados.
- `css/animations.css`: animaciones y movimiento reducido.
- `css/alerts.css`: estilos de SweetAlert2.
- `js/tailwind-config.js`: desactiva Preflight para respetar el diseno personalizado.
- `js/main.js`: datos personales e inicializacion.
- `js/navigation.js`: navegacion.
- `js/skills.js`: habilidades e idiomas.
- `js/projects.js`: proyectos y repositorios.
- `js/experience.js`: experiencia.
- `js/interests.js`: intereses personales.
- `js/alerts.js`: llamadas reales a `Swal.fire()` e iconos.
- `assets/images/`: fotografia y logos personales.
- `assets/icons/`: iconos de tecnologias y recursos graficos propios; Devicon se carga por CDN cuando esta disponible.

## Personalizar

Edita la informacion en el archivo de la seccion correspondiente: `js/main.js`, `js/skills.js`, `js/projects.js`, `js/experience.js` o `js/interests.js`. Conserva los nombres de propiedades. Para cambiar la fotografia, coloca el archivo en `assets/images/` y modifica `profile.photo`. Las URL de repositorios publicos abren GitHub directamente; los privados o pendientes muestran SweetAlert2.

## Dependencias

Las ventanas informativas de habilidades, experiencia e intereses utilizan SweetAlert2, sin un dialogo paralelo que lo simule. Si el CDN falla, se muestra un aviso nativo de error. Tailwind controla las cuadriculas responsivas de habilidades, proyectos e intereses, entre otras utilidades. Los CDN requieren conexion y disponibilidad del servicio. El Play CDN de Tailwind esta pensado para desarrollo; para produccion oficial se recomienda compilar CSS estatico.
