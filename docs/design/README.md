# Diseño: web de artículos de investigación

Especificación para implementar el diseño en este proyecto. Usa el stack que ya tiene el repo.

## Archivos de esta carpeta

- `../../src/styles/tokens.css`: colores de los dos temas, tipografía, espaciado y movimiento. Es la fuente de verdad para los valores.
- `capturas/`: cómo se ve el diseño (tema Crema).
- `referencia/*.dc.html`: el código del prototipo. Están en un formato propio del editor de diseño (plantillas `{{ }}`, `<x-dc>`, `<sc-if>`). **Úsalos solo como referencia de estructura y estilos; no los copies tal cual.**

## Concepto

Inspirado en una hoja de sala de exposición: mucho espacio en blanco, bloques de título alineados a la derecha, imágenes que llegan hasta el borde derecho y metadatos en mono en las esquinas. La monoespaciada da el carácter, la serif da la legibilidad.

## Páginas

### 1. Home (`/`)
- Página completa (`min-height: 100vh`), `padding: var(--page-pad)` y tres franjas en columna con `space-between`: cabecera, contenido y pie.
- **Cabecera:** a la izquierda "Investigación / UX"; a la derecha, el botón de tema (ver Componentes).
- **Contenido:** un bloque de `max-width: 800px` empujado a la derecha (`margin-left: auto`):
  - El nombre como `h1`, Space Mono 700, `--text-h1-home`, alineado a la derecha, `line-height: 1` y `letter-spacing: -0.02em`.
  - Debajo, el subtítulo "Diseño y UX engineering" en Space Mono 700, `--text-subtitle`.
  - Después, un índice de proyectos en un `<nav>`. Cada fila es un `<a>` con un grid `48px 1fr auto 24px`: número (mono 15px), título (serif 24px), año (mono 15px) y una flecha →. Lleva borde superior de 1px `--fg`, y la lista termina con un borde inferior. Al pasar el ratón, el título se subraya y la flecha se desplaza 6px a la derecha.
  - Los proyectos que aún no existen se muestran en `--muted` y sin enlace.
- **Pie:** a la izquierda "Artículos de investigación / año"; a la derecha, la web y el email, alineados a la derecha.

### 2. Página de proyecto (`/proyectos/[slug]`)
Las secciones van en columna con `gap: var(--section-gap)`:
1. **Cabecera:** "← Índice" (enlace a la home) a la izquierda; nombre y botón de tema a la derecha.
2. **Hero:** una fila con un `<dl>` de metadatos a la izquierda (Nº, Año, Tema; mono 15px) y, a la derecha, el título `h1` en Space Mono 700 (`--text-h1-project`) con el subtítulo debajo. Debajo va la imagen principal: `width: min(68%, 980px)`, `aspect-ratio: 16/10`, `margin-left: auto`, **pegada al borde derecho sin padding**.
3. **Bloque de texto** (Introducción y Conclusiones): fila flexible que se apila en móvil. La etiqueta `h2` (Space Mono 700, 18px) va a la izquierda y el texto a la derecha (serif 21px, `line-height: 1.7`, `max-width: 66ch`).
4. **Figura:** una imagen o animación `width: min(58%, 820px)`, `aspect-ratio: 4/3`, alineada a la izquierda, con `figcaption` en mono 15px: "Fig. 1 — …".
5. **Demo comparativa** (ver abajo).
6. **Pie:** borde superior, "← Volver al índice" y el contacto.

El contenido de cada artículo tiene que salir de datos (MD/MDX o JSON), no estar escrito a mano en el componente.

## Componentes

### Botón de tema
- Un `<button>` con borde de 1px `--fg`, `min-height: 44px`, un círculo de 14px con el color de fondo del **otro** tema y el nombre de ese otro tema ("Granate" o "Crema").
- Al pulsarlo cambia `data-theme` en `<html>`, guarda la elección en `localStorage` y, si no hay nada guardado, respeta `prefers-color-scheme` (dark → granate).
- Los colores cambian con una transición de 400ms.
- Tiene `aria-label="Cambiar paleta de color"`.

### Demo "el mismo cambio, dos formas"
Dos tarjetas en un grid `repeat(auto-fit, minmax(320px, 1fr))` con borde de 1px `--fg` y 28px de padding. Cada tarjeta lleva una fila "Pedido #4821 · Pendiente" con bordes `--line` y un botón "Aprobar" con fondo `--fg` y texto `--bg`.
- **A (estándar):** al pulsar, el estado cambia a "Aprobado" al instante.
- **B (propuesta):** al pulsar, el texto de estado se desvanece y baja 8px (180ms). Luego cambia a "Aprobado" y vuelve a su sitio (400ms, `--ease-out`), mientras el fondo de la fila destella en `--highlight` y se apaga en 1200ms.
- Un botón "Reiniciar" devuelve las dos tarjetas a "Pendiente".
- Respeta `prefers-reduced-motion`: en ese caso, B solo hace el destello de color, sin desplazamiento.

## Requisitos generales

- Responsive: en móvil las filas se apilan, las imágenes ocupan el 100% y nada se sale por los lados.
- Accesibilidad: HTML semántico (`header`, `main`, `nav`, `figure`, `dl`), objetivos táctiles de al menos 44px, foco visible y contraste AA en los dos temas.
- Sin emojis, sin degradados y sin sombras. Solo líneas de 1px.
