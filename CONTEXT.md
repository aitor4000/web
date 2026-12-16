# CONTEXT.md: aitorrioja.com

Memoria técnica pública del proyecto: infraestructura, build, estructura de datos y procedimientos. Basta para reconstruir el sitio o llevarlo a otro host. No contiene credenciales, la dirección de destino del correo, notas personales, datos del equipo local ni razonamiento editorial o comercial; eso vive fuera del repo.

Última actualización: 2026-12-16.

## Propósito

Web personal de Aitor Rioja. Sitio estático bilingüe (ES/EN), legible sin JavaScript, con datos estructurados (JSON-LD, JSON Resume, `llms.txt`) para que buscadores y agentes de IA lo lean e identifiquen sin ambigüedad.

## Estado

| Fase | Contenido | Estado |
|---|---|---|
| 0 | Decisiones previas | Hecha |
| 1 | Repo, workflow, dominio, HTTPS y redirección de `www` | Hecha el 2026-12-02 (`scripts/verificar.sh` completo sin fallos) |
| 2 | Esqueleto Hugo, esquema de `data/`, plantillas, JSON-LD, licencias REUSE | Hecha |
| 3 | Contenido: CV, credenciales, hitos, libro, juegos | En curso (libro y juegos publicados; faltan hitos; credenciales vacías hasta que haya alguna emitida) |
| 4 | Validación: `curl`, schema.org, Rich Results, Lighthouse, prueba con LLM | Hecha el 2026-11-29, salvo la prueba con un LLM con búsqueda, que espera a la indexación |
| 5 | Google Search Console y Bing Webmaster Tools | Hecha el 2026-11-30 |
| 6 | Identidad verificable: Bluesky, `rel="me"` recíprocos | Pendiente |
| R | Rediseño de portada, juegos y Open Graph | Hecho (ajuste visual validado el 2026-12-02; caso de Water Wars publicado el 2026-12-07) |

## Registro de decisiones

Fecha = fecha de registro en este archivo.

### 2026-11-06: Dominio y URL canónica
`aitorrioja.com`, registrado en Porkbun a 10 años. Canónico en el apex; `www` redirige al apex.

### 2026-11-06: Hosting en GitHub Pages
Permite servir el libro desde el propio dominio y compilar Hugo con GitHub Actions. Descartado Codeberg Pages: sus condiciones exigen licencias libres en repos públicos (CC BY-NC no lo es) y objetan cuentas usadas solo como web personal. Coste asumido: proveedor estadounidense. Mitigación: sitio estático en git, migrable en minutos (ver «Migrar a otro host»).

### 2026-11-06: Hugo sin tema de terceros
Binario único sin dependencias npm, multilenguaje nativo y HTML completo generado en build. Descartado HTML con datos JSON renderizados en cliente, porque oculta el contenido a rastreadores que no ejecutan JavaScript.

### 2026-11-06: Bilingüe
Español como fuente, en `/`; inglés como traducción, en `/en/`.

### 2026-11-06: Privacidad técnica
Sin analítica, cookies, fuentes externas ni CDN de terceros. Todo se sirve desde el repo.

### 2026-11-06: Contacto
`contact@aitorrioja.com` con el reenvío gratuito de Porkbun (solo recepción). El backend se sustituye cambiando solo los registros de correo, sin tocar la web. Descartado el autohospedaje por entregabilidad y mantenimiento.

### 2026-11-06: Identidad
Nombre canónico «Aitor Rioja», sin segundo apellido. Sin fotografía.

### 2026-11-06: Licencias
MIT para el código (`layouts/`, `i18n/`, workflow, configuración); CC BY 4.0 para el contenido (`data/`, `content/`); CC BY-NC 4.0 para el libro; OFL 1.1 para las fuentes. Declaración por ruta con la especificación REUSE.

### 2026-11-06: Libro
aitorrioja.com es el único canal de distribución del libro y su fuente canónica.

### 2026-11-06: Repositorio y verificación del dominio
Repo público `github.com/aitor4000/web`, rama `main`. Dominio verificado a nivel de cuenta en GitHub Pages (TXT `_github-pages-challenge-aitor4000`): impide que otra cuenta publique en el dominio o en sus subdominios inmediatos.

### 2026-11-06: Build
GitHub Actions con las acciones oficiales por tag mayor (`checkout@v7`, `configure-pages@v6`, `upload-pages-artifact@v5`, `deploy-pages@v5`). Hugo estándar fijado en 0.168.0 con verificación SHA-256 del binario. Regla: solo versiones con al menos 14 días publicadas. Sin archivo `CNAME`: con workflow propio, GitHub lo ignora.

### 2026-11-06: Limpieza de la zona DNS
Se eliminan los registros por defecto de Porkbun: `ALIAS` del apex y `CNAME` comodín hacia `uixie.porkbun.com`, el URL forwarding y dos TXT `_acme-challenge` residuales. Motivo: la documentación de GitHub desaconseja los registros comodín porque exponen a la toma de subdominios aunque el dominio esté verificado. Se añade DMARC `p=reject`.

### 2026-11-13: Contacto operativo
El reenvío de `contact@aitorrioja.com` funciona, probado con un envío desde una dirección ajena al buzón de destino.

### 2026-11-13: Nodo `Person`
Sin `jobTitle` ni `worksFor`. Cargo y empresa figuran en la experiencia del CV y en `resume.json`, donde la empresa va en el campo `name` de cada puesto, como define JSON Resume.

### 2026-11-13: URLs bilingües
Español: `/`, `/cv/`, `/hitos/`, `/libro/`, `/juegos/`. Inglés: `/en/`, `/en/cv/`, `/en/milestones/`, `/en/book/`, `/en/games/`. Cada página declara `canonical`, sus `hreflang` y `x-default`, que apunta a la versión en español de la misma página. `/es/` redirige a `/`. El menú muestra «Trayectoria» / «Career» para `/cv/`; el selector de idioma, el código («EN», «ES») con el nombre completo en `title`.

### 2026-11-13: Fecha de modificación
`dateModified` y `lastmod` salen de la variable `HUGO_LASTMOD`, que el workflow rellena con el último commit que toca `data/`, `content/`, `i18n/` o `static/libro/`. Fecha única para todo el sitio. Sin la variable (build local) se usa la hora actual.

### 2026-11-13: Fechas de hitos
`date` admite `AAAA`, `AAAA-MM` o `AAAA-MM-DD`, para no inventar un día que no se conoce.

### 2026-11-13: Licencia del libro en REUSE
El texto de `CC-BY-NC-4.0` entra en `LICENSES/` con el PDF del libro, no antes: sin ningún archivo bajo esa licencia, `reuse lint` lo marca como sin uso. Cumplido el 2026-11-28.

### 2026-11-27: Página de juegos
`/juegos/` y `/en/games/` presentan la serie Water Wars como una estantería: un destacado en 16:9 y el resto en portada vertical 2:3, con desplazamiento horizontal en CSS (`scroll-snap`), sin JavaScript. Debajo, una ficha en texto por juego (etapa, resumen, género, controles, plataforma, idioma), porque los juegos dibujan en `canvas` y un agente no lee su contenido. Datos en `data/games.yaml`; estilos en `assets/css/juegos.css`, incrustados solo en esa página. JSON-LD: `VideoGameSeries` como `mainEntity` y un `VideoGame` por juego, con `author` apuntando a `#person`. Los juegos están alojados en Netlify y se enlazan.

### 2026-11-28: Juegos, titularidad
Los cuatro juegos Water Wars y sus portadas son de Aitor Rioja, que tiene los derechos.

### 2026-11-28: Libro, versión 2.1
Versión 2.1 (noviembre de 2026) en `static/libro/aitor-rioja-charlando-con-la-ia.pdf`. Respecto a la 1.0 (octubre de 2025): las lecciones 1 a 3 se funden en «Anatomía de un buen prompt», se añade la lección 17 («Errores comunes y antipatrones») y una nota final; quedan 17 lecciones más la introducción. PDF con etiquetas de accesibilidad e idioma `es`. La URL del PDF no cambia entre versiones: se sustituye el archivo y se actualizan `version`, `date_modified`, `pages`, `size` y `size_bytes` en `data/book.yaml`. `datePublished` conserva la fecha de la primera edición; `dateModified`, la de la versión actual.

### 2026-11-28: Artefactos de build fuera del repo
`.gitignore` excluye `public/`, `resources/`, `.hugo_build.lock`, `.DS_Store` y los parches (`*.patch`, `*.diff`), para que un parche copiado a la raíz no entre en un commit.

### 2026-11-28: `alternateName` del libro
El nodo `Book` usaba `alternativeName`, que no existe en schema.org; se corrige a `alternateName` (título y subtítulo).

### 2026-11-28: Identidad de los commits
Los commits se firman como «Aitor Rioja» con el email noreply de GitHub, configurado en `git config --global`. En GitHub están activadas «Keep my email addresses private» y «Block command line pushes that expose my email». El 2026-11-30 se reescribió el historial con `git filter-repo`; los hashes anteriores a esa fecha ya no existen en el repo.

### 2026-11-28: `static/agente-colector/` bajo CC BY 4.0
La página de la app agente-colector y su política de privacidad entran en el bloque de contenido de `REUSE.toml`.

### 2026-11-29: Fechas de experiencia y formación
El CV muestra el intervalo completo («octubre 2018 a agosto 2019») cuando hay `end`, y «Desde» solo para el puesto actual. El separador sale de `i18n` (`dateTo`).

### 2026-11-29: Dirección visual «Panel de planta»
- Tipografía: Space Grotesk 500 y 700 (títulos, marcadores, interfaz) y Silkscreen 400 (etiquetas de píxel); texto corrido en la sans del sistema. WOFF2 autoalojadas con subconjunto latino ES/EN.
- Escala 1,2 sobre 17 px; ritmo de 8 px; bordes de 2 px sin radios; sombra escalonada de 4 px solo en el botón principal.
- Paleta clara: fondo `#eef3f3`, paneles `#ffffff`, texto `#0e1d22` (15,4:1), secundario `#42565c` (6,9:1), bordes `#73898e` (3,29:1), acento `#00626b` (6,34:1; blanco encima, 7,1:1), marcador `#1c6b34` (5,86:1), aviso `#7a4f00` (6,36:1).
- Paleta oscura (retirada el 2026-12-02, ver «Solo modo claro»): fondo `#0a1316`, paneles `#0f1d21`, texto `#dcf1f3` (16,03:1), secundario `#93b0b6` (8,17:1), bordes `#56767c` (3,83:1), acento `#52d3dc` (10,48:1), marcador `#7ee08f` (11,58:1), aviso `#ffc85a` (12,22:1). Ratios sobre el fondo de cada modo.
- Recurso gráfico: gota de agua en píxeles, SVG en línea y decorativo (`layouts/_partials/drop.html`).
- Reglas de uso: Silkscreen solo en etiquetas de hasta tres palabras, a 16 px o más; el marcador solo lleva cifras verificables, con su etiqueta en el mismo `<li>`; ninguna animación automática de más de 5 segundos (WCAG 2.2.2); transiciones solo con `prefers-reduced-motion: no-preference`.

### 2026-11-29: Arquitectura de la portada
Bloques: menú; primer pantallazo (etiqueta, H1, entradilla, subtítulo, botón y marcador); «Por qué»; «Cómo lo hace»; «Pruebas»; «Ponencias y talleres»; «Preguntas frecuentes»; «Últimos hitos»; pie. El copy sale de `data/home.yaml` (ES/EN) y de `data/profile.yaml` (`tagline`, `headline`, `summary`, `bio`, `disambiguating`). El marcador y las etiquetas con cifras se calculan desde `data/games.yaml` y `data/book.yaml`; las cifras citadas en prosa se revisan a mano. El h-card envuelve el contenido de la portada y la URL canónica va en `<data class="u-url u-uid">`.

### 2026-11-29: Dato externo en la portada
El bloque «Por qué» cita dos encuestas de Gartner (marzo y mayo de 2026), con enlace a cada nota de prensa. Se revisa cuando Gartner publique una edición más reciente.

### 2026-11-29: Preguntas frecuentes sin `FAQPage`
HTML normal. Google restringió en 2023 los resultados enriquecidos de FAQ a webs de gobierno y salud y en 2026 los retiró.

### 2026-11-29: Coherencia entre salidas
`<title>` y `og:title` de la portada: nombre y `tagline`. Meta description y `og:description`: `summary`. `Person.description`: `bio`; `Person.disambiguatingDescription`: `disambiguating`. El `@graph` de la portada incluye `Book` y `VideoGameSeries` con los mismos `@id` que `/libro/` y `/juegos/`. `resume.json`: `basics.label` igual a `tagline` y sección `projects` con Water Wars.

### 2026-11-29: Página de caso Water Wars
URLs reservadas entonces: `/juegos/como-se-hizo/` y `/en/games/how-it-was-made/`. Sustituidas el 2026-12-07 por `/casos/water-wars/` y `/en/cases/water-wars/` (ver «Sección de casos»); las reservadas no llegaron a publicarse y no llevan redirección.

### 2026-11-29: Implementación de la dirección visual
`assets/css/main.css` con los tokens de «Panel de planta». Fuentes en `static/fonts/` (19,4 KB), con `LICENSES/OFL-1.1.txt` y anotaciones en `REUSE.toml`. `/juegos/` usa la paleta oscura en los dos modos, como una pantalla dentro de la página. Open Graph: `static/img/og.png` (ES) y `static/img/og-en.png` (EN), 1200x630, cuantizadas a 64 colores, sin EXIF; llevan el manifiesto C2PA que añade la herramienta con la que se generaron. Los idiomas distintos del predeterminado usan `img/og-<idioma>.png`. Favicon: `static/img/favicon.svg`, con color según `prefers-color-scheme`.

### 2026-11-29: Validación técnica
Lighthouse 13.6 sobre Hugo 0.168.0: rendimiento, accesibilidad y buenas prácticas 100 en portada ES y EN, juegos, trayectoria y libro, en móvil y escritorio. Portada: 39 KiB sin comprimir. Foco visible en todos los elementos enfocables. Contraste: texto por encima de 4,5:1 y bordes por encima de 3:1 en los dos modos. `reuse lint` conforme.

### 2026-11-29: Validadores externos y retirada del `noindex`
validator.schema.org: 0 errores y 0 advertencias en portada, trayectoria, libro, juegos e hitos, en ES y EN. Rich Results Test de la portada: página de perfil válida. Se retira el `noindex` de `hugo.toml`.

### 2026-11-30: Buscadores
Alta y verificación por DNS en Google Search Console (TXT en el apex) y Bing Webmaster Tools (CNAME). Sitemap enviado y solicitada la indexación del apex, que Google tenía registrado con la antigua página de aparcamiento de Porkbun.

### 2026-12-02: Secciones en dos columnas
Portada, trayectoria y libro. Cada `<section class="sec">` pone el H2 en la columna izquierda y `.sec-body` en la derecha (5:7) desde 56 rem; lo que no es `.sec-body` (paneles de pruebas) ocupa el ancho completo. Por debajo de 56 rem, una columna. Encima de cada H2, un píxel de 16 px (dos módulos del ritmo de 8) en el color de acento, dibujado con borde para que se vea con `forced-colors`. El H2 de sección pasa a `clamp(1.5rem, 1.1rem + 1.6vw, 2.125rem)`.

### 2026-12-02: Regla bajo el H1
Páginas interiores (`main > h1`, `main > article > h1`): borde inferior de 4 px en el color del texto.

### 2026-12-02: Migas de pan
Todas las páginas salvo la portada: `layouts/_partials/breadcrumbs.html`, con separador decorativo (`content: "/" / ""`) y el paso actual con `aria-current="page"`. JSON-LD: nodo `BreadcrumbList` (`<url>#breadcrumb`) enlazado desde el `WebPage` con `breadcrumb`. Nombre de cada paso: el `Title` de la página; la portada, i18n `home` («Inicio», «Home»). En `/libro/` el último paso es el título del libro, igual que el `<title>`, el H1 y el nodo `Book`.

### 2026-12-02: Barra de trayectoria
`layouts/_partials/timeline.html`, en `/cv/`, bajo la entradilla. Un bloque por organización, con ancho proporcional a los meses (`flex-grow` en línea), desde `params.timelineFrom` (`2016-11`, en `hugo.toml`) hasta el mes del build: los puestos que terminan antes de esa fecha no entran en la barra y el que la cruza se recorta; todos siguen en la lista de experiencia. Puestos consecutivos en la misma organización se funden; huecos de 3 meses o más, con borde discontinuo. Colores: puesto actual en acento, 24 meses o más en tinta, el resto en secundario. Consultas de contenedor: por debajo de 7,5 rem el bloque muestra solo el nombre, más pequeño; por debajo de 3,5 rem, nada. `aria-hidden`: la lista es la fuente para lectores y agentes. No se imprime. El extremo derecho avanza solo con cada build.

### 2026-12-02: Solo modo claro
Sustituye a la paleta oscura del 2026-11-29. `color-scheme: only light` en `:root` y `<meta name="color-scheme" content="only light">` en el `<head>`: el `only` desactiva también el oscurecimiento automático de Chrome. `/juegos/` conserva su panel oscuro, que no depende del modo. El favicon sigue cambiando de color con el tema del navegador, porque se dibuja sobre la barra de pestañas y no sobre la página.

### 2026-12-02: Muestrario
`content/es/muestrario.md` (`draft: true`) con `layouts/muestrario.html`: muestras de la paleta leídas de `main.css`, con el contraste calculado en el build (`layouts/_partials/lum.html`), escala tipográfica y componentes. Ancho de cada muestra: peso de uso (fondo 32, paneles 22, texto 16, secundario 9, acento 9, bordes 6, marcador 3, aviso 3). Se ve solo con `hugo server -D` en `/muestrario/`; el workflow no compila borradores. Estilos en `assets/css/muestrario.css`, solo en esa página.

### 2026-12-02: Sección de artículos
`/articulos/` y `/en/articles/`. Una carpeta por artículo, con el mismo nombre en `content/es/articulos/` y `content/en/articulos/`, que es lo que enlaza las traducciones; la URL de cada idioma sale de `slug` (`permalinks` por idioma en `hugo.toml`). Plantillas en `layouts/articulos/`.
- JSON-LD: `CollectionPage` con un `Blog` en la sección; `BlogPosting` por artículo con `author` y `publisher` → `#person`, `isPartOf` → `Blog` y `workTranslation` hacia la otra versión. Microformatos `h-entry`. RSS en `/articulos/index.xml`.
- Fechas propias: `date` y `lastmod` de cada artículo alimentan su `BlogPosting`, `article:published_time`, `article:modified_time` y su `<lastmod>` en el sitemap. Excepción a la fecha única de `HUGO_LASTMOD`.
- `params.articlesMin` (3): artículos necesarios para que la sección aparezca en el menú y en `llms.txt`. Sin artículos, la página de la sección lleva `noindex` y no entra en el sitemap.
- `syndication`: URLs de copias del artículo en otras plataformas, marcadas como `u-syndication`.
- Un artículo con `date` futura no se publica hasta el primer build posterior a esa fecha.

### 2026-12-02: Validación del ajuste visual y cierre de la Fase 1
- validator.schema.org: 0 errores en `/cv/`, `/en/cv/`, `/libro/`, `/en/book/`, `/articulos/` y `/en/articles/` (`BreadcrumbList`, `CollectionPage` y `Blog`). Rich Results Test: rutas de exploración válidas en `/cv/` y `/libro/`.
- Lighthouse (móvil) en `/cv/`: rendimiento 94, accesibilidad, buenas prácticas y SEO 100. `/articulos/` puntúa menos en SEO por su `noindex`, que es intencionado mientras no haya artículos.
- `scripts/verificar.sh`: todo correcto. Aviso esperado en redes que filtran AAAA por el puerto 53; el script lo resuelve por DNS sobre HTTPS.
- Espacio duro (U+00A0) entre cifra y `%` en `data/home.yaml`, para que no se partan entre líneas.

### 2026-12-04: DNSSEC y bloqueo de transferencia
«Porkbun DNSSEC» activado: Porkbun firma la zona (algoritmo 13, ECDSA P-256 con SHA-256) y publica el DS en el registro de `.com` (etiqueta de clave 2371, resumen SHA-256). Comprobado el mismo día: `dig +short DS aitorrioja.com` devuelve el DS, las respuestas llevan `RRSIG`, dns.google devuelve `AD: true` y RDAP de Verisign muestra `delegationSigned: true` y los estados `client transfer prohibited` y `client delete prohibited`. `scripts/verificar.sh` sin cambios. En redes que interceptan el puerto 53, `dig` puede no mostrar el flag `ad`; la validación se comprueba por DNS sobre HTTPS (`https://dns.google/resolve?name=aitorrioja.com&type=A`).

### 2026-12-07: Lector rápido (RSVP)
`/lector/` y `/en/reader/`: lector palabra a palabra con punto de fijación, para texto pegado. Cada artículo lleva un botón «Leer en modo rápido» que abre el mismo lector en un `<dialog>` con el texto del artículo (título, entradilla y bloques de `.e-content`).
- Mejora progresiva: el botón y el lector salen con `hidden` y los muestra `assets/js/lector.js`; sin JavaScript no aparece nada inservible y el contenido no cambia. Script propio servido desde el repo (`minify`, `fingerprint`, `integrity`), solo en `/lector/` y en los artículos. Estilos en `assets/css/lector.css`, incrustados solo en esas páginas.
- Privacidad: el texto no sale del navegador. `localStorage` guarda solo preferencias (velocidad, tamaño, pausas y paleta); sin cookies.
- Accesibilidad: atajos de teclado solo con el foco dentro del lector (WCAG 2.1.4); el visor es un `<button>` con `aria-label` y la posición un `range`; al pausar se muestra la frase en curso con cada palabra como botón para volver a ella; la letra pivote se distingue también por peso, y con `forced-colors` por subrayado.
- Paletas del visor en `layouts/_partials/lector.html`; el contraste de texto y pivote se calcula en el build con `lum.html` y se muestra en cada muestra. El visor admite paletas oscuras aunque la web sea solo modo claro: es un panel, como el de `/juegos/`.
- Referencia citada en la página: Schotter, Tran y Rayner (2014), *Psychological Science*, doi 10.1177/0956797614531148.

### 2026-12-07: Sección de casos
`/casos/` y `/en/cases/`: proyectos contados de principio a fin. Misma organización que los artículos: una carpeta por caso, con el mismo nombre en `content/es/casos/` y `content/en/casos/`, y la URL de cada idioma sale de `slug`. Plantillas en `layouts/casos/`.
- JSON-LD: la sección es una `CollectionPage` con `hasPart` hacia cada caso; cada caso es un `Article` (`<url>#case`) con `author` y `publisher` → `#person`, `isPartOf` → la sección, `workTranslation` hacia la otra versión y `about` → el `@id` de la obra que cuenta (`params.about`, ruta relativa al dominio; Water Wars: `/juegos/#water-wars`, el mismo nodo `VideoGameSeries` de `/juegos/` y la portada). Microformatos `h-entry`. Sin RSS.
- `params.project`: página del sitio que se enlaza como «Proyecto» en la cabecera del caso. `/juegos/` enlaza a su caso cuando existe (`site.GetPage "/casos/water-wars"`).
- Fechas propias, como los artículos: `date` y `lastmod` alimentan el `Article`, `article:*_time` y el `<lastmod>` del sitemap.
- `params.casesMin` (2): casos necesarios para que la sección aparezca en el menú (peso 22, antes de «Artículos») y en `llms.txt`. La regla de visibilidad de artículos y casos está en `layouts/_partials/menuvisible.html`, que usan `baseof.html` y `home.llms.txt`. Sin casos, la sección lleva `noindex` y no entra en el sitemap.
- Lector rápido: los casos llevan el mismo botón y `<dialog>` que los artículos.

### 2026-12-07: Caso del simulador y enlaces secundarios en «Pruebas»
- Segundo caso: `/casos/simulador-ekofiber/` y `/en/cases/ekofiber-simulator/`. Con dos casos, «Casos» entra en el menú y en `llms.txt`.
- `params.subject` en un caso (`name`, `url`, `language`, `description`): obra alojada fuera del sitio y sin nodo en otra página. El JSON-LD la describe como `WebApplication` con su URL como `@id` (la misma en los dos idiomas) y `author` → `#person`; el `Article` apunta a ella con `about`.
- Bloque «Pruebas» de la portada: cada tarjeta admite enlaces secundarios en `more`, a una página del sitio (`page`) o externos (`url`), detrás del enlace principal (`link`). `llms.txt` sigue usando solo `link`.
- Hito `2026-11-simulador-filtro` en `data/milestones.yaml`, con evidencia en la URL del simulador.

### 2026-12-16: Capa para agentes (fase A)
Salidas estáticas para agentes, generadas desde `data/` sin cambiar el contenido visible:
- `/api/v1/` con `index.json` (catálogo), `profile.json`, `milestones.json`, `book.json` y `publications.json` (casos y artículos). Los publica `layouts/_partials/api.html` con `resources.FromString` y `.Publish`, llamado solo desde la portada del idioma por defecto para que no haya copia bajo `/en/`. Textos como mapas `{es, en}`; URL por idioma con `layouts/_partials/api-urls.html`. Solo datos que ya muestra el HTML: ciudad, sin dirección ni teléfono. Su forma es la que devolvería un servidor MCP en `structuredContent`, si algún día se monta.
- `llms.txt` (ES y EN): enlace al catálogo JSON y sección «Cómo citar» / «How to cite» (URL canónica, fecha de modificación, evidencia de cada hito, licencias). Sin instrucciones dirigidas a asistentes.
- `<head>`: `llms.txt` pasa de `rel="alternate"` a `rel="describedby"`; se añade `rel="alternate" type="application/json"` hacia `/api/v1/index.json`.
- `robots.txt`: `Content-Signal: search=yes, ai-input=yes` (propuesta de Cloudflare, cumplimiento voluntario). `ai-train` sin declarar, pendiente de decisión.
- Sin `/.well-known/ard.json`, tarjeta MCP ni `/.well-known/api-catalog`: no hay servidor MCP que anunciar, y GitHub Pages no permite fijar el `Content-Type` de un archivo sin extensión.
- `scripts/verificar.sh` comprueba los JSON (200, `application/json`), `llms.txt` y la línea `Content-Signal`.

## Infraestructura

**Registrador y DNS:** Porkbun. Nameservers `curitiba`, `fortaleza`, `maceio` y `salvador`, todos en `.ns.porkbun.com`. Bloqueo de transferencia activo (`clientTransferProhibited` y `clientDeleteProhibited`). DNSSEC firmado por Porkbun, con el DS publicado en `.com`.

**Zona DNS (estado objetivo):**

| Tipo | Host | Valor | Función |
|---|---|---|---|
| A | apex | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` | GitHub Pages |
| AAAA | apex | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` | GitHub Pages (IPv6) |
| CNAME | `www` | `aitor4000.github.io` | GitHub redirige `www` al apex |
| MX | apex | `fwd1.porkbun.com` (10), `fwd2.porkbun.com` (20) | Reenvío de correo |
| TXT | apex | `v=spf1 include:_spf.porkbun.com ~all` | SPF del reenvío |
| TXT | `_dmarc` | `v=DMARC1; p=reject;` | Bloquea suplantación del dominio |
| TXT | `_github-pages-challenge-aitor4000` | token de GitHub | Verificación de cuenta. No borrar |
| TXT | apex | token de Google | Verificación de Search Console. No borrar |
| CNAME | código de Bing | valor indicado por Bing | Verificación de Bing Webmaster Tools. No borrar |
| DS (en `.com`, no en la zona) | apex | `2371 13 2 1A8B28AA…347DE036` | DNSSEC; Porkbun lo gestiona al activar «Porkbun DNSSEC». Desactivar antes de cambiar de nameservers |

Ningún registro comodín.

**Correo:** reenvío de Porkbun de `contact@` a un buzón privado, no documentado aquí. Solo recibe.

**GitHub Pages:** fuente «GitHub Actions»; dominio personalizado `aitorrioja.com`; «Enforce HTTPS» activado; certificado gestionado por GitHub.

## Desplegar

- Cada push a `main` ejecuta `.github/workflows/pages.yml`, que calcula `HUGO_LASTMOD`, compila y publica.
- Ejecución manual: pestaña Actions → «Publicar en GitHub Pages» → «Run workflow».
- Previsualización local: `hugo server` y abrir `http://localhost:1313/`. La versión que vale es la del workflow.
- Muestrario de la dirección visual: `hugo server -D` y abrir `http://localhost:1313/muestrario/`.
- Entorno local: clon del repo; Hugo y la CLI de GitHub (`gh`); `gh auth login` (HTTPS, navegador) y `gh auth setup-git` para que `git push` use esas credenciales.
- Cambios entregados como parche: `git apply --check <parche>` y después `git apply <parche>`.
- Actualizar Hugo: cambiar `HUGO_VERSION` en el workflow (respetando la regla de 14 días), compilar en local y hacer push.

## Comprobar

`scripts/verificar.sh` contrasta DNS y HTTP con el estado objetivo descrito arriba. Modos: `dns`, `http` o `todo` (por defecto). Sale con código distinto de 0 si algo falla. Si una red filtra las consultas AAAA por el puerto 53 (devuelven vacío incluso para google.com), el script repite esa consulta por DNS sobre HTTPS (dns.google) y lo indica con un AVISO.

## Estructura del repo

```
CONTEXT.md  README.md  REUSE.toml  hugo.toml  .gitignore
LICENSES/        textos de licencia (REUSE): CC-BY-4.0, CC-BY-NC-4.0, MIT, OFL-1.1
assets/css/      main.css, incrustada en cada página; juegos.css, solo en /juegos/; lector.css, en /lector/, los artículos y los casos; muestrario.css, solo en el muestrario
assets/js/       lector.js (lector RSVP), en /lector/, los artículos y los casos
content/es|en/   páginas mínimas por idioma; el contenido sale de data/
data/            profile, home, experience, education, credentials, milestones, book, games (YAML)
i18n/            textos de interfaz es y en
layouts/         plantillas y parciales; JSON-LD en _partials/jsonld.html; /api/v1/ en _partials/api.html; articulos/ y casos/ para esas secciones
scripts/         verificar.sh
static/agente-colector/  página de la app agente-colector y su política de privacidad
static/fonts/    Space Grotesk y Silkscreen en WOFF2 (OFL 1.1)
static/img/      og.png, og-en.png, favicon.svg; juegos/ con las portadas (WebP)
static/libro/    PDF del libro (URL estable entre versiones)
```

## Salidas generadas

Todas salen de `data/` en el build y están en ambos idiomas (las del inglés bajo `/en/`):

| Salida | Ruta |
|---|---|
| HTML semántico: perfil, CV, hitos, libro, juegos | `/`, `/cv/`, `/hitos/`, `/libro/`, `/juegos/` |
| JSON-LD (`@graph` con `WebSite`, `Person`, `ProfilePage` o `WebPage`; `Book` y `VideoGameSeries` también en la portada) | en el `<head>` de cada página |
| JSON Resume | `/resume.json` |
| Datos en JSON (perfil, hitos, libro, publicaciones), solo en la raíz | `/api/v1/index.json` y enlazados |
| Resumen para modelos (apuesta sin estándar consolidado) | `/llms.txt` |
| RSS de hitos | `/hitos/index.xml` |
| Artículos (`BlogPosting`, `h-entry`) y su RSS | `/articulos/`, `/articulos/index.xml` |
| Casos (`Article` con `about`, `h-entry`; `WebApplication` si la obra está fuera del sitio) | `/casos/` |
| Sitemap: índice con un archivo por idioma, con `hreflang` | `/sitemap.xml` |
| `h-card` y enlaces `rel="me"` | portada |
| Open Graph | `<head>` |

## Añadir contenido

Se edita solo `data/`. Desde el móvil: GitHub, abrir el archivo, icono del lápiz, «Commit changes». Cada commit en `main` publica el sitio.

**Hito nuevo:** añadir un bloque a `data/milestones.yaml`.

```yaml
- id: AAAA-MM-slug
  date: "AAAA-MM"        # o AAAA, o AAAA-MM-DD; entre comillas
  type: publication      # publication | certification | project | talk | award | other
  title:   { es: "...", en: "..." }
  summary: { es: "...", en: "..." }
  evidence: https://...  # URL verificable
  tags: [llm, prompt-engineering]
```

Los hitos de tipo `award` alimentan `Person.award`. Los de tipo `certification` no generan credencial por sí solos: la credencial se declara en `data/credentials.yaml`, con `name`, `issuer`, `date` y `url` de verificación.

**Artículo nuevo:** la misma carpeta en los dos idiomas, `content/es/articulos/AAAA-MM-slug/index.md` y `content/en/articulos/AAAA-MM-slug/index.md`, con las imágenes (WebP, sin metadatos) dentro de la carpeta.

```yaml
---
title: "..."
slug: "slug-en-este-idioma"
description: "Resumen en una o dos frases."   # entradilla, meta description, RSS y llms.txt
date: AAAA-MM-DD
lastmod: AAAA-MM-DD     # solo si se corrige después
tags: [etiqueta-1, etiqueta-2]
syndication: []         # URLs de copias en otras plataformas
---
```

**Caso nuevo:** la misma carpeta en los dos idiomas, `content/es/casos/<slug>/index.md` y `content/en/casos/<slug>/index.md`.

```yaml
---
title: "..."
slug: "slug-en-este-idioma"
description: "Resumen en una o dos frases."   # entradilla, meta description y llms.txt
date: AAAA-MM-DD
project: "/juegos"            # página del sitio del proyecto (opcional)
about: "/juegos/#water-wars"  # @id de un nodo del sitio sobre la obra que cuenta (opcional)
subject:                      # o bien la obra, si está fuera del sitio (opcional): genera un WebApplication
  name: "..."
  url: "https://..."
  language: "en"
  description: "..."
tags: [etiqueta-1, etiqueta-2]
---
```

**Juego nuevo:** añadir un bloque a `games` en `data/games.yaml` (campos `id`, `order`, `name`, `stage`, `genre`, `summary`, `controls`, `url`, `cover`, `cover_alt`) y su portada 480x720 en WebP, sin metadatos, en `static/img/juegos/`. Para cambiar el destacado, mover `featured: true` y dar `cover_wide` (960x540) al nuevo.

**Portada:** `home.yaml` y los campos de `profile.yaml` (`tagline`, `headline`, `summary`, `bio`, `disambiguating`).

**Otros archivos:** `profile.yaml` (identidad, bio, áreas de conocimiento, enlaces con `same_as` y `rel_me`), `experience.yaml`, `education.yaml`, `credentials.yaml` y `book.yaml`. Una lista vacía (`[]`) no genera sección ni propiedad en el JSON-LD. Los textos con claves `es` y `en` se muestran según el idioma de la página.

**Reglas:** cada logro con evidencia verificable; cargos y fechas idénticos a LinkedIn; sin información interna del empleador.

## Migrar a otro host

1. `hugo --gc --minify` genera en `public/` el sitio completo, servible por cualquier host estático.
2. Publicar `public/` en el nuevo host y comprobarlo con la URL provisional que ofrezca.
3. Si DNSSEC está activo en Porkbun, desactivarlo y esperar a que el registro DS desaparezca (`dig +short DS aitorrioja.com` vacío) antes de cambiar de nameservers; si no, el dominio deja de resolver. En Porkbun, sustituir los A y AAAA del apex y el CNAME de `www` por los valores del nuevo host, y configurar allí la redirección de `www` al apex.
4. Comprobar con `scripts/verificar.sh` (ajustando los valores esperados).
5. Solo cuando ningún registro apunte ya a GitHub: quitar el dominio en Settings → Pages y desactivar Pages. Hacerlo antes abre una ventana de toma del dominio. Mantener la verificación de cuenta mientras quede algún registro hacia GitHub.
6. Sustituir el workflow por el despliegue del nuevo host y actualizar este archivo.

## Qué no entra en el repo

El repo y todo su historial son públicos: lo commiteado se considera publicado. No entran credenciales, borradores, notas personales, la dirección de destino del correo, información interna del empleador, datos del equipo local (usuario, nombre de máquina, rutas) ni razonamiento editorial o comercial (público objetivo, posicionamiento, motivos de copy, carencias). Tampoco en mensajes de commit ni en metadatos de archivos.
