# Flow · Juego de salas

Prototipo visual de **Flow**, una web para crear salas, invitar a amigos y jugar partidas (Fútbol, Básquet, Trivia y Enigmas).

Está hecho **solo con HTML y Tailwind CSS**: no hay JavaScript ni ninguna lógica. Los botones y formularios llevan de una página a otra, y las ventanas emergentes se abren con el ancla de la URL (`#id`).

## Cómo verlo

Abre **`index.html`** en el navegador. Es el índice con enlaces a todas las pantallas y ventanas emergentes. La página de inicio de la web es `inicio.html`.

## Páginas

| Archivo | Pantalla |
|---|---|
| `index.html` | Índice con todas las páginas |
| `inicio.html` | Inicio: mascota, stats, crear sala y Ticketzone |
| `login.html` · `registro.html` · `recuperar.html` | Acceso |
| `buscar.html` | Buscar sala |
| `juego-futbol.html` · `juego-basquet.html` · `juego-trivia.html` · `juego-enigmas.html` | Ficha de cada juego |
| `crear-sala.html` · `sala.html` · `partida.html` | Crear sala, sala de espera y partida |
| `perfil.html` · `editar-perfil.html` · `amigos.html` · `notificaciones.html` · `ajustes.html` | Perfil y social |
| `404.html` | Página no encontrada |

## Estilos

`styles.css` es el CSS que genera Tailwind a partir de las clases de los `.html` (el origen es `input.css`). Si añades clases nuevas, vuelve a generarlo con Node instalado:

```bash
npx tailwindcss@3 -i input.css -o styles.css --content "./*.html" --minify
```

## Clases de Tailwind usadas

Aquí están **todas las clases de Tailwind que se usan en el proyecto, cada una una sola vez** (649 en total), agrupadas por tipo y con lo que hace cada una.

### Cómo leer las clases

- **Números de espaciado y tamaño:** cada unidad son 0,25 rem = 4 px. Por ejemplo, `p-3` es un relleno de 12 px y `w-10` un ancho de 40 px.
- **Colores:** van del 50 (muy claro) al 950 (muy oscuro). Lo que va detrás de `/` es la opacidad: `bg-white/10` es blanco al 10 %.
- **Corchetes `[...]`:** son valores a medida que no están en la escala de Tailwind, como `w-[28rem]` o `rotate-[0.6deg]`.
- **Signo menos delante:** valor negativo. `-mt-24` sube el elemento 96 px y `-rotate-1` gira hacia el otro lado.

### Prefijos (variantes)

Un prefijo seguido de `:` hace que la clase solo se aplique en cierta situación. Por ejemplo, `hover:bg-white/10` solo pone el fondo al pasar el ratón.

| Prefijo | Cuándo se aplica |
|---|---|
| `hover:` | Al pasar el ratón por encima |
| `focus:` | Al enfocar el elemento (clic o tabulador) |
| `focus-visible:` | Al enfocar con el teclado |
| `focus-within:` | Cuando algo de dentro tiene el foco |
| `sm:` · `md:` · `lg:` · `xl:` | Desde 640 · 768 · 1024 · 1280 px de ancho de pantalla |
| `group-hover:` | Cuando el ratón está sobre el padre con la clase `group` |
| `group-open:` | Cuando el `<details>` padre (con `group`) está abierto |
| `group-target:` | Cuando el padre con `group` es el destino del ancla de la URL |
| `group-has-[#privada:checked]:` | Cuando dentro del padre `group` está marcada la opción «Privada» |
| `target:` | Cuando el elemento es el destino del ancla de la URL (ventana emergente abierta) |
| `peer-checked:` | Cuando el `input` hermano con la clase `peer` está marcado |
| `peer-focus-visible:` | Cuando el `input` hermano con la clase `peer` tiene el foco del teclado |
| `after:` | En el pseudo-elemento `::after` |
| `[&::-webkit-details-marker]:` | En el triangulito del `<summary>` |
| `[&_.check]:` | En los hijos con la clase `check` |

### Diseño y posición (86)

| Clase | Qué hace |
|---|---|
| `absolute` | Posición absoluta: se coloca respecto al padre `relative` más cercano. |
| `after:absolute` | Posición absoluta: se coloca respecto al padre `relative` más cercano, en el pseudo-elemento `::after` (la bolita del interruptor). |
| `aspect-[16/10]` | Mantiene la proporción 16:10 (ancho:alto) al cambiar de tamaño. |
| `block` | Muestra el elemento como bloque: ocupa toda la línea. |
| `sm:block` | Muestra el elemento como bloque: ocupa toda la línea, desde 640 px de ancho de pantalla. |
| `-bottom-0.5` | Coloca el elemento posicionado a -0.125 rem (-2 px) desde abajo (sobresale por fuera). |
| `-bottom-1` | Coloca el elemento posicionado a -0.25 rem (-4 px) desde abajo (sobresale por fuera). |
| `bottom-1` | Coloca el elemento posicionado a 0.25 rem (4 px) desde abajo. |
| `bottom-3` | Coloca el elemento posicionado a 0.75 rem (12 px) desde abajo. |
| `-bottom-32` | Coloca el elemento posicionado a -8 rem (-128 px) desde abajo (sobresale por fuera). |
| `fixed` | Posición fija: se queda clavado en la pantalla aunque hagas scroll. |
| `flex` | Convierte el elemento en un contenedor flex (coloca a sus hijos en fila o columna). |
| `md:flex` | Convierte el elemento en un contenedor flex (coloca a sus hijos en fila o columna), desde 768 px de ancho de pantalla. |
| `grid` | Convierte el elemento en una rejilla (grid) para colocar hijos en filas y columnas. |
| `[&::-webkit-details-marker]:hidden` | Oculta el elemento (display: none), en el triangulito del `<summary>` (Safari). |
| `hidden` | Oculta el elemento (display: none). |
| `sm:inline` | Muestra el elemento en línea con el texto, desde 640 px de ancho de pantalla. |
| `inline-flex` | Contenedor flex que se comporta como una palabra dentro del texto (no ocupa toda la línea). |
| `inset-0` | Coloca el elemento posicionado a 0 (pegado al borde) en los cuatro lados. |
| `inset-x-0` | Coloca el elemento posicionado a 0 (pegado al borde) desde izquierda y derecha. |
| `inset-y-0` | Coloca el elemento posicionado a 0 (pegado al borde) desde arriba y abajo. |
| `invisible` | Hace invisible el elemento, pero sigue ocupando su sitio. |
| `left-0` | Coloca el elemento posicionado a 0 (pegado al borde) desde la izquierda. |
| `after:left-1` | Coloca el elemento posicionado a 0.25 rem (4 px) desde la izquierda, en el pseudo-elemento `::after` (la bolita del interruptor). |
| `left-1/2` | Coloca el elemento posicionado a 50 % desde la izquierda. |
| `-left-20` | Coloca el elemento posicionado a -5 rem (-80 px) desde la izquierda (sobresale por fuera). |
| `-left-3` | Coloca el elemento posicionado a -0.75 rem (-12 px) desde la izquierda (sobresale por fuera). |
| `left-4` | Coloca el elemento posicionado a 1 rem (16 px) desde la izquierda. |
| `-left-40` | Coloca el elemento posicionado a -10 rem (-160 px) desde la izquierda (sobresale por fuera). |
| `left-5` | Coloca el elemento posicionado a 1.25 rem (20 px) desde la izquierda. |
| `left-[18%]` | Coloca el elemento posicionado a 18% desde la izquierda. |
| `left-[30%]` | Coloca el elemento posicionado a 30% desde la izquierda. |
| `left-[42%]` | Coloca el elemento posicionado a 42% desde la izquierda. |
| `left-[60%]` | Coloca el elemento posicionado a 60% desde la izquierda. |
| `left-[72%]` | Coloca el elemento posicionado a 72% desde la izquierda. |
| `left-[82%]` | Coloca el elemento posicionado a 82% desde la izquierda. |
| `overflow-hidden` | Recorta todo lo que se salga del elemento. |
| `relative` | Posición relativa: sirve de referencia para los hijos con `absolute`. |
| `right-0` | Coloca el elemento posicionado a 0 (pegado al borde) desde la derecha. |
| `-right-0.5` | Coloca el elemento posicionado a -0.125 rem (-2 px) desde la derecha (sobresale por fuera). |
| `right-0.5` | Coloca el elemento posicionado a 0.125 rem (2 px) desde la derecha. |
| `-right-1` | Coloca el elemento posicionado a -0.25 rem (-4 px) desde la derecha (sobresale por fuera). |
| `right-1` | Coloca el elemento posicionado a 0.25 rem (4 px) desde la derecha. |
| `right-2` | Coloca el elemento posicionado a 0.5 rem (8 px) desde la derecha. |
| `-right-24` | Coloca el elemento posicionado a -6 rem (-96 px) desde la derecha (sobresale por fuera). |
| `-right-3` | Coloca el elemento posicionado a -0.75 rem (-12 px) desde la derecha (sobresale por fuera). |
| `right-3.5` | Coloca el elemento posicionado a 0.875 rem (14 px) desde la derecha. |
| `right-4` | Coloca el elemento posicionado a 1 rem (16 px) desde la derecha. |
| `-right-40` | Coloca el elemento posicionado a -10 rem (-160 px) desde la derecha (sobresale por fuera). |
| `-right-px` | Coloca el elemento posicionado a -1 px desde la derecha (sobresale por fuera). |
| `sticky` | Se queda pegado arriba al hacer scroll. |
| `top-0` | Coloca el elemento posicionado a 0 (pegado al borde) desde arriba. |
| `top-0.5` | Coloca el elemento posicionado a 0.125 rem (2 px) desde arriba. |
| `after:top-1` | Coloca el elemento posicionado a 0.25 rem (4 px) desde arriba, en el pseudo-elemento `::after` (la bolita del interruptor). |
| `-top-1.5` | Coloca el elemento posicionado a -0.375 rem (-6 px) desde arriba (sobresale por fuera). |
| `top-1/2` | Coloca el elemento posicionado a 50 % desde arriba. |
| `top-16` | Coloca el elemento posicionado a 4 rem (64 px) desde arriba. |
| `top-2` | Coloca el elemento posicionado a 0.5 rem (8 px) desde arriba. |
| `-top-2.5` | Coloca el elemento posicionado a -0.625 rem (-10 px) desde arriba (sobresale por fuera). |
| `top-2.5` | Coloca el elemento posicionado a 0.625 rem (10 px) desde arriba. |
| `top-20` | Coloca el elemento posicionado a 5 rem (80 px) desde arriba. |
| `-top-24` | Coloca el elemento posicionado a -6 rem (-96 px) desde arriba (sobresale por fuera). |
| `-top-3` | Coloca el elemento posicionado a -0.75 rem (-12 px) desde arriba (sobresale por fuera). |
| `top-3.5` | Coloca el elemento posicionado a 0.875 rem (14 px) desde arriba. |
| `top-4` | Coloca el elemento posicionado a 1 rem (16 px) desde arriba. |
| `-top-40` | Coloca el elemento posicionado a -10 rem (-160 px) desde arriba (sobresale por fuera). |
| `top-40` | Coloca el elemento posicionado a 10 rem (160 px) desde arriba. |
| `-top-5` | Coloca el elemento posicionado a -1.25 rem (-20 px) desde arriba (sobresale por fuera). |
| `-top-8` | Coloca el elemento posicionado a -2 rem (-32 px) desde arriba (sobresale por fuera). |
| `top-9` | Coloca el elemento posicionado a 2.25 rem (36 px) desde arriba. |
| `top-[1.5rem]` | Coloca el elemento posicionado a 1.5rem desde arriba. |
| `top-[30%]` | Coloca el elemento posicionado a 30% desde arriba. |
| `top-[35%]` | Coloca el elemento posicionado a 35% desde arriba. |
| `top-[4.75rem]` | Coloca el elemento posicionado a 4.75rem desde arriba. |
| `top-[40%]` | Coloca el elemento posicionado a 40% desde arriba. |
| `top-[45%]` | Coloca el elemento posicionado a 45% desde arriba. |
| `top-[5.1rem]` | Coloca el elemento posicionado a 5.1rem desde arriba. |
| `top-[62%]` | Coloca el elemento posicionado a 62% desde arriba. |
| `top-[65%]` | Coloca el elemento posicionado a 65% desde arriba. |
| `target:visible` | Hace visible el elemento, cuando este elemento es el destino del ancla de la URL (#id), es decir, cuando la ventana emergente está abierta. |
| `-z-0` | Orden de apilado 0: cuanto más alto, más por encima de los demás. |
| `hover:z-10` | Orden de apilado 10: cuanto más alto, más por encima de los demás, al pasar el ratón por encima. |
| `z-10` | Orden de apilado 10: cuanto más alto, más por encima de los demás. |
| `z-20` | Orden de apilado 20: cuanto más alto, más por encima de los demás. |
| `z-40` | Orden de apilado 40: cuanto más alto, más por encima de los demás. |
| `z-50` | Orden de apilado 50: cuanto más alto, más por encima de los demás. |

### Flexbox y Grid (47)

| Clase | Qué hace |
|---|---|
| `lg:col-span-2` | Ocupa 2 columnas de la rejilla, desde 1024 px de ancho de pantalla. |
| `flex-1` | Ocupa todo el espacio libre que quede en el contenedor flex. |
| `lg:flex-1` | Ocupa todo el espacio libre que quede en el contenedor flex, desde 1024 px de ancho de pantalla. |
| `flex-col` | Coloca los hijos en columna (uno debajo de otro). |
| `flex-col-reverse` | Coloca los hijos en columna, en orden inverso. |
| `lg:flex-row` | Coloca los hijos en fila (uno al lado de otro), desde 1024 px de ancho de pantalla. |
| `sm:flex-row` | Coloca los hijos en fila (uno al lado de otro), desde 640 px de ancho de pantalla. |
| `flex-wrap` | Permite que los hijos salten a la siguiente línea si no caben. |
| `gap-1` | Separación de 0.25 rem (4 px) entre los hijos de un flex o grid. |
| `gap-1.5` | Separación de 0.375 rem (6 px) entre los hijos de un flex o grid. |
| `gap-10` | Separación de 2.5 rem (40 px) entre los hijos de un flex o grid. |
| `sm:gap-10` | Separación de 2.5 rem (40 px) entre los hijos de un flex o grid, desde 640 px de ancho de pantalla. |
| `gap-2` | Separación de 0.5 rem (8 px) entre los hijos de un flex o grid. |
| `gap-2.5` | Separación de 0.625 rem (10 px) entre los hijos de un flex o grid. |
| `gap-3` | Separación de 0.75 rem (12 px) entre los hijos de un flex o grid. |
| `gap-4` | Separación de 1 rem (16 px) entre los hijos de un flex o grid. |
| `gap-5` | Separación de 1.25 rem (20 px) entre los hijos de un flex o grid. |
| `gap-6` | Separación de 1.5 rem (24 px) entre los hijos de un flex o grid. |
| `gap-8` | Separación de 2 rem (32 px) entre los hijos de un flex o grid. |
| `gap-x-6` | Separación horizontal de 1.5 rem (24 px) entre los hijos de un flex o grid. |
| `gap-y-5` | Separación vertical de 1.25 rem (20 px) entre los hijos de un flex o grid. |
| `grid-cols-2` | Rejilla de 2 columnas iguales. |
| `md:grid-cols-2` | Rejilla de 2 columnas iguales, desde 768 px de ancho de pantalla. |
| `sm:grid-cols-2` | Rejilla de 2 columnas iguales, desde 640 px de ancho de pantalla. |
| `grid-cols-3` | Rejilla de 3 columnas iguales. |
| `lg:grid-cols-3` | Rejilla de 3 columnas iguales, desde 1024 px de ancho de pantalla. |
| `xl:grid-cols-3` | Rejilla de 3 columnas iguales, desde 1280 px de ancho de pantalla. |
| `lg:grid-cols-[1.2fr_1fr]` | Columnas de la rejilla a medida: 1.2fr 1fr, desde 1024 px de ancho de pantalla. |
| `lg:grid-cols-[1fr_300px]` | Columnas de la rejilla a medida: 1fr 300px, desde 1024 px de ancho de pantalla. |
| `md:grid-cols-[1fr_auto]` | Columnas de la rejilla a medida: 1fr auto, desde 768 px de ancho de pantalla. |
| `lg:grid-cols-[320px_1fr]` | Columnas de la rejilla a medida: 320px 1fr, desde 1024 px de ancho de pantalla. |
| `md:grid-cols-[auto_1fr]` | Columnas de la rejilla a medida: auto 1fr, desde 768 px de ancho de pantalla. |
| `items-center` | Centra los hijos en el eje transversal (verticalmente en una fila). |
| `items-end` | Alinea los hijos al final del eje transversal (abajo en una fila). |
| `items-start` | Alinea los hijos al principio del eje transversal (arriba en una fila). |
| `justify-between` | Reparte los hijos: el primero al principio, el último al final y espacio igual entre ellos. |
| `justify-center` | Centra los hijos en el eje principal (horizontalmente en una fila). |
| `justify-end` | Empuja los hijos al final del eje principal (a la derecha en una fila). |
| `sm:justify-start` | Coloca los hijos al principio del eje principal (a la izquierda en una fila), desde 640 px de ancho de pantalla. |
| `place-items-center` | Centra el contenido de una rejilla horizontal y verticalmente. |
| `shrink-0` | Impide que el elemento se encoja aunque falte espacio. |
| `space-y-2` | Separación de 0.5 rem (8 px) vertical entre hijos. |
| `space-y-2.5` | Separación de 0.625 rem (10 px) vertical entre hijos. |
| `space-y-3` | Separación de 0.75 rem (12 px) vertical entre hijos. |
| `space-y-4` | Separación de 1 rem (16 px) vertical entre hijos. |
| `space-y-5` | Separación de 1.25 rem (20 px) vertical entre hijos. |
| `space-y-6` | Separación de 1.5 rem (24 px) vertical entre hijos. |

### Espaciado (padding y margin) (64)

| Clase | Qué hace |
|---|---|
| `mb-1.5` | Margen exterior de 0.375 rem (6 px) abajo. |
| `ml-1` | Margen exterior de 0.25 rem (4 px) a la izquierda. |
| `ml-auto` | Margen izquierdo automático: empuja el elemento a la derecha. |
| `mt-0.5` | Margen exterior de 0.125 rem (2 px) arriba. |
| `mt-1` | Margen exterior de 0.25 rem (4 px) arriba. |
| `mt-1.5` | Margen exterior de 0.375 rem (6 px) arriba. |
| `mt-10` | Margen exterior de 2.5 rem (40 px) arriba. |
| `mt-12` | Margen exterior de 3 rem (48 px) arriba. |
| `mt-2` | Margen exterior de 0.5 rem (8 px) arriba. |
| `lg:-mt-24` | Margen exterior de -6 rem (-96 px) arriba (tira del elemento hacia fuera), desde 1024 px de ancho de pantalla. |
| `mt-24` | Margen exterior de 6 rem (96 px) arriba. |
| `mt-3` | Margen exterior de 0.75 rem (12 px) arriba. |
| `mt-4` | Margen exterior de 1 rem (16 px) arriba. |
| `mt-5` | Margen exterior de 1.25 rem (20 px) arriba. |
| `mt-6` | Margen exterior de 1.5 rem (24 px) arriba. |
| `mt-7` | Margen exterior de 1.75 rem (28 px) arriba. |
| `mt-8` | Margen exterior de 2 rem (32 px) arriba. |
| `mt-auto` | Margen superior automático: empuja el elemento hacia abajo del todo. |
| `mx-auto` | Margen automático a izquierda y derecha: centra el bloque horizontalmente. |
| `my-1` | Margen exterior de 0.25 rem (4 px) arriba y abajo. |
| `my-6` | Margen exterior de 1.5 rem (24 px) arriba y abajo. |
| `p-1.5` | Relleno interior (padding) de 0.375 rem (6 px) en todos los lados. |
| `lg:p-10` | Relleno interior (padding) de 2.5 rem (40 px) en todos los lados, desde 1024 px de ancho de pantalla. |
| `p-2` | Relleno interior (padding) de 0.5 rem (8 px) en todos los lados. |
| `p-2.5` | Relleno interior (padding) de 0.625 rem (10 px) en todos los lados. |
| `p-3` | Relleno interior (padding) de 0.75 rem (12 px) en todos los lados. |
| `p-4` | Relleno interior (padding) de 1 rem (16 px) en todos los lados. |
| `p-5` | Relleno interior (padding) de 1.25 rem (20 px) en todos los lados. |
| `p-6` | Relleno interior (padding) de 1.5 rem (24 px) en todos los lados. |
| `p-7` | Relleno interior (padding) de 1.75 rem (28 px) en todos los lados. |
| `p-8` | Relleno interior (padding) de 2 rem (32 px) en todos los lados. |
| `pb-20` | Relleno interior (padding) de 5 rem (80 px) abajo. |
| `pl-1.5` | Relleno interior (padding) de 0.375 rem (6 px) a la izquierda. |
| `pl-2` | Relleno interior (padding) de 0.5 rem (8 px) a la izquierda. |
| `pl-5` | Relleno interior (padding) de 1.25 rem (20 px) a la izquierda. |
| `pr-3` | Relleno interior (padding) de 0.75 rem (12 px) a la derecha. |
| `pr-4` | Relleno interior (padding) de 1 rem (16 px) a la derecha. |
| `pt-24` | Relleno interior (padding) de 6 rem (96 px) arriba. |
| `pt-8` | Relleno interior (padding) de 2 rem (32 px) arriba. |
| `px-1.5` | Relleno interior (padding) de 0.375 rem (6 px) a izquierda y derecha. |
| `lg:px-10` | Relleno interior (padding) de 2.5 rem (40 px) a izquierda y derecha, desde 1024 px de ancho de pantalla. |
| `px-10` | Relleno interior (padding) de 2.5 rem (40 px) a izquierda y derecha. |
| `px-12` | Relleno interior (padding) de 3 rem (48 px) a izquierda y derecha. |
| `lg:px-16` | Relleno interior (padding) de 4 rem (64 px) a izquierda y derecha, desde 1024 px de ancho de pantalla. |
| `px-2` | Relleno interior (padding) de 0.5 rem (8 px) a izquierda y derecha. |
| `px-3` | Relleno interior (padding) de 0.75 rem (12 px) a izquierda y derecha. |
| `px-4` | Relleno interior (padding) de 1 rem (16 px) a izquierda y derecha. |
| `px-5` | Relleno interior (padding) de 1.25 rem (20 px) a izquierda y derecha. |
| `px-6` | Relleno interior (padding) de 1.5 rem (24 px) a izquierda y derecha. |
| `px-7` | Relleno interior (padding) de 1.75 rem (28 px) a izquierda y derecha. |
| `px-8` | Relleno interior (padding) de 2 rem (32 px) a izquierda y derecha. |
| `py-0.5` | Relleno interior (padding) de 0.125 rem (2 px) arriba y abajo. |
| `py-1` | Relleno interior (padding) de 0.25 rem (4 px) arriba y abajo. |
| `py-1.5` | Relleno interior (padding) de 0.375 rem (6 px) arriba y abajo. |
| `py-12` | Relleno interior (padding) de 3 rem (48 px) arriba y abajo. |
| `py-14` | Relleno interior (padding) de 3.5 rem (56 px) arriba y abajo. |
| `py-16` | Relleno interior (padding) de 4 rem (64 px) arriba y abajo. |
| `py-2` | Relleno interior (padding) de 0.5 rem (8 px) arriba y abajo. |
| `py-2.5` | Relleno interior (padding) de 0.625 rem (10 px) arriba y abajo. |
| `py-3` | Relleno interior (padding) de 0.75 rem (12 px) arriba y abajo. |
| `py-3.5` | Relleno interior (padding) de 0.875 rem (14 px) arriba y abajo. |
| `py-4` | Relleno interior (padding) de 1 rem (16 px) arriba y abajo. |
| `py-5` | Relleno interior (padding) de 1.25 rem (20 px) arriba y abajo. |
| `py-8` | Relleno interior (padding) de 2 rem (32 px) arriba y abajo. |

### Tamaño (86)

| Clase | Qué hace |
|---|---|
| `h-1` | Alto de 0.25 rem (4 px). |
| `h-1.5` | Alto de 0.375 rem (6 px). |
| `h-1/2` | Alto de 50 %. |
| `h-1/3` | Alto de 33.33 %. |
| `h-1/5` | Alto de 20 %. |
| `h-10` | Alto de 2.5 rem (40 px). |
| `sm:h-10` | Alto de 2.5 rem (40 px), desde 640 px de ancho de pantalla. |
| `h-11` | Alto de 2.75 rem (44 px). |
| `h-14` | Alto de 3.5 rem (56 px). |
| `h-16` | Alto de 4 rem (64 px). |
| `h-2` | Alto de 0.5 rem (8 px). |
| `h-2.5` | Alto de 0.625 rem (10 px). |
| `h-24` | Alto de 6 rem (96 px). |
| `h-28` | Alto de 7 rem (112 px). |
| `h-3` | Alto de 0.75 rem (12 px). |
| `h-3.5` | Alto de 0.875 rem (14 px). |
| `h-32` | Alto de 8 rem (128 px). |
| `h-36` | Alto de 9 rem (144 px). |
| `after:h-4` | Alto de 1 rem (16 px), en el pseudo-elemento `::after` (la bolita del interruptor). |
| `group-hover:h-4` | Alto de 1 rem (16 px), cuando el ratón está sobre el padre marcado con `group`. |
| `h-4` | Alto de 1 rem (16 px). |
| `after:h-5` | Alto de 1.25 rem (20 px), en el pseudo-elemento `::after` (la bolita del interruptor). |
| `h-5` | Alto de 1.25 rem (20 px). |
| `h-6` | Alto de 1.5 rem (24 px). |
| `h-7` | Alto de 1.75 rem (28 px). |
| `h-8` | Alto de 2 rem (32 px). |
| `h-9` | Alto de 2.25 rem (36 px). |
| `h-96` | Alto de 24 rem (384 px). |
| `h-[28rem]` | Alto de 28rem. |
| `h-[32rem]` | Alto de 32rem. |
| `h-fit` | Alto justo para su contenido. |
| `h-full` | Alto de 100 %. |
| `h-px` | Alto de 1 px. |
| `max-w-2xl` | Ancho máximo de 672 px. |
| `max-w-3xl` | Ancho máximo de 768 px. |
| `max-w-5xl` | Ancho máximo de 1024 px. |
| `max-w-6xl` | Ancho máximo de 1152 px. |
| `max-w-7xl` | Ancho máximo de 1280 px. |
| `max-w-lg` | Ancho máximo de 512 px. |
| `max-w-md` | Ancho máximo de 448 px. |
| `max-w-sm` | Ancho máximo de 384 px. |
| `max-w-xl` | Ancho máximo de 576 px. |
| `max-w-xs` | Ancho máximo de 320 px. |
| `min-h-[6.5rem]` | Alto mínimo de 6.5rem. |
| `min-h-screen` | Alto mínimo de toda la altura de la pantalla (100vh). |
| `min-w-0` | Ancho mínimo de 0 rem (0 px). |
| `min-w-6` | Ancho mínimo de 1.5 rem (24 px). |
| `group-target:w-0` | Ancho de 0 rem (0 px), cuando el padre con `group` es el destino del ancla de la URL (#id). |
| `w-0.5` | Ancho de 0.125 rem (2 px). |
| `w-1` | Ancho de 0.25 rem (4 px). |
| `w-1.5` | Ancho de 0.375 rem (6 px). |
| `sm:w-10` | Ancho de 2.5 rem (40 px), desde 640 px de ancho de pantalla. |
| `w-10` | Ancho de 2.5 rem (40 px). |
| `w-11` | Ancho de 2.75 rem (44 px). |
| `w-12` | Ancho de 3 rem (48 px). |
| `w-14` | Ancho de 3.5 rem (56 px). |
| `w-16` | Ancho de 4 rem (64 px). |
| `w-2` | Ancho de 0.5 rem (8 px). |
| `w-2.5` | Ancho de 0.625 rem (10 px). |
| `group-hover:w-20` | Ancho de 5 rem (80 px), cuando el ratón está sobre el padre marcado con `group`. |
| `w-24` | Ancho de 6 rem (96 px). |
| `w-28` | Ancho de 7 rem (112 px). |
| `w-3` | Ancho de 0.75 rem (12 px). |
| `w-3.5` | Ancho de 0.875 rem (14 px). |
| `w-36` | Ancho de 9 rem (144 px). |
| `after:w-4` | Ancho de 1 rem (16 px), en el pseudo-elemento `::after` (la bolita del interruptor). |
| `w-4` | Ancho de 1 rem (16 px). |
| `after:w-5` | Ancho de 1.25 rem (20 px), en el pseudo-elemento `::after` (la bolita del interruptor). |
| `w-5` | Ancho de 1.25 rem (20 px). |
| `w-56` | Ancho de 14 rem (224 px). |
| `w-6` | Ancho de 1.5 rem (24 px). |
| `w-7` | Ancho de 1.75 rem (28 px). |
| `group-hover:w-8` | Ancho de 2 rem (32 px), cuando el ratón está sobre el padre marcado con `group`. |
| `w-8` | Ancho de 2 rem (32 px). |
| `w-9` | Ancho de 2.25 rem (36 px). |
| `w-96` | Ancho de 24 rem (384 px). |
| `w-[1.125rem]` | Ancho de 1.125rem. |
| `w-[14%]` | Ancho de 14%. |
| `w-[21%]` | Ancho de 21%. |
| `w-[28rem]` | Ancho de 28rem. |
| `w-[32rem]` | Ancho de 32rem. |
| `w-[55%]` | Ancho de 55%. |
| `w-[62%]` | Ancho de 62%. |
| `sm:w-auto` | Ancho de automático, desde 640 px de ancho de pantalla. |
| `w-fit` | Ancho justo para su contenido. |
| `w-full` | Ancho de 100 %. |

### Tipografía (77)

| Clase | Qué hace |
|---|---|
| `antialiased` | Suaviza los bordes de las letras para que se vean más finas. |
| `font-black` | Grosor de letra la más gruesa (900). |
| `font-bold` | Grosor de letra negrita (700). |
| `font-extrabold` | Grosor de letra extra-negrita (800). |
| `font-medium` | Grosor de letra media (500). |
| `font-mono` | Usa una tipografía monoespaciada (todas las letras igual de anchas). |
| `font-sans` | Usa la tipografía sin serifa del sistema. |
| `font-semibold` | Grosor de letra semi-negrita (600). |
| `peer-checked:font-semibold` | Grosor de letra semi-negrita (600), cuando el `input` hermano marcado con `peer` está seleccionado. |
| `leading-tight` | Líneas de texto más juntas (interlineado 1,25). |
| `placeholder-white/30` | Color del texto de ejemplo (placeholder) de los campos: blanco al 30 % de opacidad. |
| `placeholder-white/40` | Color del texto de ejemplo (placeholder) de los campos: blanco al 40 % de opacidad. |
| `tabular-nums` | Números de ancho fijo (las cifras no bailan al cambiar). |
| `text-2xl` | Tamaño de letra de 24 px. |
| `text-3xl` | Tamaño de letra de 30 px. |
| `text-4xl` | Tamaño de letra de 36 px. |
| `sm:text-5xl` | Tamaño de letra de 48 px, desde 640 px de ancho de pantalla. |
| `text-5xl` | Tamaño de letra de 48 px. |
| `text-6xl` | Tamaño de letra de 60 px. |
| `sm:text-7xl` | Tamaño de letra de 72 px, desde 640 px de ancho de pantalla. |
| `text-7xl` | Tamaño de letra de 72 px. |
| `lg:text-8xl` | Tamaño de letra de 96 px, desde 1024 px de ancho de pantalla. |
| `text-8xl` | Tamaño de letra de 96 px. |
| `text-[10px]` | Tamaño de letra a medida: 10px. |
| `text-[11px]` | Tamaño de letra a medida: 11px. |
| `text-amber-200` | Color del texto: ámbar muy claro (200). |
| `text-amber-300` | Color del texto: ámbar claro (300). |
| `text-amber-900/40` | Color del texto: ámbar muy oscuro (900) al 40 % de opacidad. |
| `text-base` | Tamaño de letra de 16 px. |
| `text-center` | Centra el texto. |
| `text-emerald-300` | Color del texto: esmeralda claro (300). |
| `text-emerald-900/40` | Color del texto: esmeralda muy oscuro (900) al 40 % de opacidad. |
| `group-hover:text-fuchsia-200` | Color del texto: fucsia muy claro (200), cuando el ratón está sobre el padre marcado con `group`. |
| `hover:text-fuchsia-200` | Color del texto: fucsia muy claro (200), al pasar el ratón por encima. |
| `group-hover:text-fuchsia-300` | Color del texto: fucsia claro (300), cuando el ratón está sobre el padre marcado con `group`. |
| `text-fuchsia-300` | Color del texto: fucsia claro (300). |
| `text-fuchsia-400` | Color del texto: fucsia claro (400). |
| `text-fuchsia-900/40` | Color del texto: fucsia muy oscuro (900) al 40 % de opacidad. |
| `sm:text-left` | Alinea el texto a la izquierda, desde 640 px de ancho de pantalla. |
| `text-left` | Alinea el texto a la izquierda. |
| `text-lg` | Tamaño de letra de 18 px. |
| `text-lime-900/40` | Color del texto: lima muy oscuro (900) al 40 % de opacidad. |
| `text-orange-900/40` | Color del texto: naranja muy oscuro (900) al 40 % de opacidad. |
| `text-pink-300` | Color del texto: rosa chicle claro (300). |
| `text-right` | Alinea el texto a la derecha. |
| `text-rose-200` | Color del texto: rosa muy claro (200). |
| `hover:text-rose-300` | Color del texto: rosa claro (300), al pasar el ratón por encima. |
| `text-rose-300` | Color del texto: rosa claro (300). |
| `text-sky-900/40` | Color del texto: celeste muy oscuro (900) al 40 % de opacidad. |
| `text-slate-700` | Color del texto: gris pizarra oscuro (700). |
| `text-slate-800` | Color del texto: gris pizarra oscuro (800). |
| `peer-checked:text-slate-900` | Color del texto: gris pizarra muy oscuro (900), cuando el `input` hermano marcado con `peer` está seleccionado. |
| `text-slate-900` | Color del texto: gris pizarra muy oscuro (900). |
| `text-slate-950` | Color del texto: gris pizarra muy oscuro (950). |
| `text-sm` | Tamaño de letra de 14 px. |
| `text-transparent` | Color del texto: transparente. |
| `text-violet-300` | Color del texto: violeta claro (300). |
| `text-violet-900/40` | Color del texto: violeta muy oscuro (900) al 40 % de opacidad. |
| `hover:text-white` | Color del texto: blanco, al pasar el ratón por encima. |
| `text-white` | Color del texto: blanco. |
| `text-white/30` | Color del texto: blanco al 30 % de opacidad. |
| `text-white/40` | Color del texto: blanco al 40 % de opacidad. |
| `text-white/50` | Color del texto: blanco al 50 % de opacidad. |
| `text-white/60` | Color del texto: blanco al 60 % de opacidad. |
| `text-white/70` | Color del texto: blanco al 70 % de opacidad. |
| `text-white/80` | Color del texto: blanco al 80 % de opacidad. |
| `text-xl` | Tamaño de letra de 20 px. |
| `sm:text-xs` | Tamaño de letra de 12 px, desde 640 px de ancho de pantalla. |
| `text-xs` | Tamaño de letra de 12 px. |
| `tracking-[0.2em]` | Separación entre letras a medida: 0.2em. |
| `tracking-tight` | Letras un poco más juntas. |
| `tracking-wider` | Letras más separadas. |
| `tracking-widest` | Letras muy separadas. |
| `truncate` | Corta el texto en una sola línea y añade «…» si no cabe. |
| `hover:underline` | Subraya el texto, al pasar el ratón por encima. |
| `uppercase` | Pone el texto en MAYÚSCULAS. |
| `whitespace-nowrap` | Impide que el texto se parta en varias líneas. |

### Fondos y degradados (134)

| Clase | Qué hace |
|---|---|
| `bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]` | Fondo a medida con líneas finas que forman una cuadrícula. |
| `bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)]` | Fondo a medida con líneas finas que forman una cuadrícula. |
| `bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.07)_0_10%,transparent_10%_20%)]` | Fondo a medida con franjas que se repiten (el césped del campo). |
| `bg-[size:48px_48px]` | Tamaño del dibujo de fondo: 48px 48px (se repite en mosaico). |
| `bg-amber-200` | Color de fondo: ámbar muy claro (200). |
| `bg-amber-300` | Color de fondo: ámbar claro (300). |
| `bg-amber-300/10` | Color de fondo: ámbar claro (300) al 10 % de opacidad. |
| `bg-amber-300/15` | Color de fondo: ámbar claro (300) al 15 % de opacidad. |
| `bg-amber-300/60` | Color de fondo: ámbar claro (300) al 60 % de opacidad. |
| `bg-amber-400` | Color de fondo: ámbar claro (400). |
| `bg-amber-500/20` | Color de fondo: ámbar medio (500) al 20 % de opacidad. |
| `bg-black/40` | Color de fondo: negro al 40 % de opacidad. |
| `bg-black/50` | Color de fondo: negro al 50 % de opacidad. |
| `bg-black/60` | Color de fondo: negro al 60 % de opacidad. |
| `bg-clip-text` | Recorta el fondo a la forma de las letras (para texto con degradado). |
| `bg-emerald-200` | Color de fondo: esmeralda muy claro (200). |
| `bg-emerald-300` | Color de fondo: esmeralda claro (300). |
| `bg-emerald-300/60` | Color de fondo: esmeralda claro (300) al 60 % de opacidad. |
| `bg-emerald-400` | Color de fondo: esmeralda claro (400). |
| `bg-emerald-400/15` | Color de fondo: esmeralda claro (400) al 15 % de opacidad. |
| `bg-emerald-500/15` | Color de fondo: esmeralda medio (500) al 15 % de opacidad. |
| `bg-emerald-500/20` | Color de fondo: esmeralda medio (500) al 20 % de opacidad. |
| `bg-emerald-600` | Color de fondo: esmeralda medio (600). |
| `hover:bg-fuchsia-100` | Color de fondo: fucsia muy claro (100), al pasar el ratón por encima. |
| `bg-fuchsia-200` | Color de fondo: fucsia muy claro (200). |
| `bg-fuchsia-300` | Color de fondo: fucsia claro (300). |
| `bg-fuchsia-300/60` | Color de fondo: fucsia claro (300) al 60 % de opacidad. |
| `bg-fuchsia-400` | Color de fondo: fucsia claro (400). |
| `bg-fuchsia-500` | Color de fondo: fucsia medio (500). |
| `peer-checked:bg-fuchsia-500` | Color de fondo: fucsia medio (500), cuando el `input` hermano marcado con `peer` está seleccionado. |
| `bg-fuchsia-500/10` | Color de fondo: fucsia medio (500) al 10 % de opacidad. |
| `peer-checked:bg-fuchsia-500/10` | Color de fondo: fucsia medio (500) al 10 % de opacidad, cuando el `input` hermano marcado con `peer` está seleccionado. |
| `bg-fuchsia-500/15` | Color de fondo: fucsia medio (500) al 15 % de opacidad. |
| `bg-fuchsia-500/20` | Color de fondo: fucsia medio (500) al 20 % de opacidad. |
| `bg-fuchsia-500/30` | Color de fondo: fucsia medio (500) al 30 % de opacidad. |
| `bg-fuchsia-600/15` | Color de fondo: fucsia medio (600) al 15 % de opacidad. |
| `bg-fuchsia-600/20` | Color de fondo: fucsia medio (600) al 20 % de opacidad. |
| `bg-gradient-to-br` | Fondo con degradado hacia abajo a la derecha (diagonal). Los colores se ponen con `from-`, `via-` y `to-`. |
| `bg-gradient-to-r` | Fondo con degradado hacia la derecha. Los colores se ponen con `from-`, `via-` y `to-`. |
| `bg-indigo-500/30` | Color de fondo: índigo medio (500) al 30 % de opacidad. |
| `bg-lime-200` | Color de fondo: lima muy claro (200). |
| `bg-lime-300` | Color de fondo: lima claro (300). |
| `bg-lime-300/60` | Color de fondo: lima claro (300) al 60 % de opacidad. |
| `bg-orange-200` | Color de fondo: naranja muy claro (200). |
| `bg-orange-300` | Color de fondo: naranja claro (300). |
| `bg-orange-300/60` | Color de fondo: naranja claro (300) al 60 % de opacidad. |
| `bg-orange-500/20` | Color de fondo: naranja medio (500) al 20 % de opacidad. |
| `bg-pink-300/70` | Color de fondo: rosa chicle claro (300) al 70 % de opacidad. |
| `hover:bg-rose-400` | Color de fondo: rosa claro (400), al pasar el ratón por encima. |
| `bg-rose-500` | Color de fondo: rosa medio (500). |
| `bg-rose-500/10` | Color de fondo: rosa medio (500) al 10 % de opacidad. |
| `hover:bg-rose-500/10` | Color de fondo: rosa medio (500) al 10 % de opacidad, al pasar el ratón por encima. |
| `bg-rose-500/15` | Color de fondo: rosa medio (500) al 15 % de opacidad. |
| `hover:bg-rose-500/15` | Color de fondo: rosa medio (500) al 15 % de opacidad, al pasar el ratón por encima. |
| `hover:bg-rose-500/20` | Color de fondo: rosa medio (500) al 20 % de opacidad, al pasar el ratón por encima. |
| `bg-rose-500/5` | Color de fondo: rosa medio (500) al 5 % de opacidad. |
| `bg-sky-200` | Color de fondo: celeste muy claro (200). |
| `bg-sky-300` | Color de fondo: celeste claro (300). |
| `bg-sky-300/60` | Color de fondo: celeste claro (300) al 60 % de opacidad. |
| `bg-sky-500/20` | Color de fondo: celeste medio (500) al 20 % de opacidad. |
| `hover:bg-slate-100` | Color de fondo: gris pizarra muy claro (100), al pasar el ratón por encima. |
| `bg-slate-900` | Color de fondo: gris pizarra muy oscuro (900). |
| `bg-slate-900/95` | Color de fondo: gris pizarra muy oscuro (900) al 95 % de opacidad. |
| `bg-slate-950` | Color de fondo: gris pizarra muy oscuro (950). |
| `bg-slate-950/70` | Color de fondo: gris pizarra muy oscuro (950) al 70 % de opacidad. |
| `bg-slate-950/80` | Color de fondo: gris pizarra muy oscuro (950) al 80 % de opacidad. |
| `bg-transparent` | Fondo transparente. |
| `bg-violet-200` | Color de fondo: violeta muy claro (200). |
| `bg-violet-300` | Color de fondo: violeta claro (300). |
| `bg-violet-300/60` | Color de fondo: violeta claro (300) al 60 % de opacidad. |
| `bg-violet-500` | Color de fondo: violeta medio (500). |
| `bg-violet-500/20` | Color de fondo: violeta medio (500) al 20 % de opacidad. |
| `bg-violet-700/25` | Color de fondo: violeta oscuro (700) al 25 % de opacidad. |
| `bg-violet-700/30` | Color de fondo: violeta oscuro (700) al 30 % de opacidad. |
| `after:bg-white` | Color de fondo: blanco, en el pseudo-elemento `::after` (la bolita del interruptor). |
| `bg-white` | Color de fondo: blanco. |
| `peer-checked:bg-white` | Color de fondo: blanco, cuando el `input` hermano marcado con `peer` está seleccionado. |
| `bg-white/10` | Color de fondo: blanco al 10 % de opacidad. |
| `focus:bg-white/10` | Color de fondo: blanco al 10 % de opacidad, al enfocarlo (hacer clic o llegar con el tabulador). |
| `hover:bg-white/10` | Color de fondo: blanco al 10 % de opacidad, al pasar el ratón por encima. |
| `bg-white/15` | Color de fondo: blanco al 15 % de opacidad. |
| `bg-white/25` | Color de fondo: blanco al 25 % de opacidad. |
| `bg-white/30` | Color de fondo: blanco al 30 % de opacidad. |
| `bg-white/5` | Color de fondo: blanco al 5 % de opacidad. |
| `hover:bg-white/5` | Color de fondo: blanco al 5 % de opacidad, al pasar el ratón por encima. |
| `bg-white/60` | Color de fondo: blanco al 60 % de opacidad. |
| `bg-white/80` | Color de fondo: blanco al 80 % de opacidad. |
| `bg-white/[0.02]` | Color de fondo: blanco al 2 % de opacidad. |
| `bg-white/[0.03]` | Color de fondo: blanco al 3 % de opacidad. |
| `bg-white/[0.04]` | Color de fondo: blanco al 4 % de opacidad. |
| `bg-white/[0.06]` | Color de fondo: blanco al 6 % de opacidad. |
| `hover:bg-white/[0.06]` | Color de fondo: blanco al 6 % de opacidad, al pasar el ratón por encima. |
| `hover:bg-white/[0.07]` | Color de fondo: blanco al 7 % de opacidad, al pasar el ratón por encima. |
| `from-amber-300` | Color inicial del degradado: ámbar claro (300). |
| `from-cyan-300` | Color inicial del degradado: cian claro (300). |
| `from-emerald-300` | Color inicial del degradado: esmeralda claro (300). |
| `from-fuchsia-300` | Color inicial del degradado: fucsia claro (300). |
| `from-fuchsia-400` | Color inicial del degradado: fucsia claro (400). |
| `from-indigo-950` | Color inicial del degradado: índigo muy oscuro (950). |
| `from-lime-300` | Color inicial del degradado: lima claro (300). |
| `from-lime-400` | Color inicial del degradado: lima claro (400). |
| `from-orange-300` | Color inicial del degradado: naranja claro (300). |
| `from-pink-300` | Color inicial del degradado: rosa chicle claro (300). |
| `from-rose-300` | Color inicial del degradado: rosa claro (300). |
| `from-sky-300` | Color inicial del degradado: celeste claro (300). |
| `from-teal-300` | Color inicial del degradado: verde azulado claro (300). |
| `from-violet-400` | Color inicial del degradado: violeta claro (400). |
| `from-violet-500` | Color inicial del degradado: violeta medio (500). |
| `hover:from-violet-500` | Color inicial del degradado: violeta medio (500), al pasar el ratón por encima. |
| `from-violet-600` | Color inicial del degradado: violeta medio (600). |
| `to-amber-200` | Color final del degradado: ámbar muy claro (200). |
| `to-blue-500` | Color final del degradado: azul medio (500). |
| `to-emerald-500` | Color final del degradado: esmeralda medio (500). |
| `to-emerald-600` | Color final del degradado: esmeralda medio (600). |
| `to-fuchsia-400` | Color final del degradado: fucsia claro (400). |
| `hover:to-fuchsia-500` | Color final del degradado: fucsia medio (500), al pasar el ratón por encima. |
| `to-fuchsia-500` | Color final del degradado: fucsia medio (500). |
| `to-fuchsia-600` | Color final del degradado: fucsia medio (600). |
| `to-fuchsia-800` | Color final del degradado: fucsia oscuro (800). |
| `to-green-600` | Color final del degradado: verde medio (600). |
| `to-indigo-500` | Color final del degradado: índigo medio (500). |
| `to-orange-500` | Color final del degradado: naranja medio (500). |
| `to-orange-600` | Color final del degradado: naranja medio (600). |
| `to-pink-500` | Color final del degradado: rosa chicle medio (500). |
| `to-purple-500` | Color final del degradado: morado medio (500). |
| `to-red-500` | Color final del degradado: rojo medio (500). |
| `to-rose-500` | Color final del degradado: rosa medio (500). |
| `to-sky-500` | Color final del degradado: celeste medio (500). |
| `to-teal-500` | Color final del degradado: verde azulado medio (500). |
| `to-teal-600` | Color final del degradado: verde azulado medio (600). |
| `to-violet-500` | Color final del degradado: violeta medio (500). |
| `to-violet-600` | Color final del degradado: violeta medio (600). |
| `via-violet-500` | Color intermedio del degradado: violeta medio (500). |
| `via-violet-900` | Color intermedio del degradado: violeta muy oscuro (900). |

### Bordes, esquinas y anillos (75)

| Clase | Qué hace |
|---|---|
| `border` | Borde de 1 px en todos los lados. |
| `border-2` | Borde de 2 px en todos los lados. |
| `border-4` | Borde de 4 px en todos los lados. |
| `border-amber-300` | Color del borde: ámbar claro (300). |
| `border-amber-300/20` | Color del borde: ámbar claro (300) al 20 % de opacidad. |
| `border-amber-400/60` | Color del borde: ámbar claro (400) al 60 % de opacidad. |
| `border-b` | Borde de 1 px abajo. |
| `border-current` | Color del borde: el color del texto actual. |
| `border-dashed` | Borde de línea discontinua. |
| `border-emerald-300` | Color del borde: esmeralda claro (300). |
| `border-emerald-400/60` | Color del borde: esmeralda claro (400) al 60 % de opacidad. |
| `border-fuchsia-300` | Color del borde: fucsia claro (300). |
| `hover:border-fuchsia-300/60` | Color del borde: fucsia claro (300) al 60 % de opacidad, al pasar el ratón por encima. |
| `hover:border-fuchsia-400/40` | Color del borde: fucsia claro (400) al 40 % de opacidad, al pasar el ratón por encima. |
| `border-fuchsia-400/60` | Color del borde: fucsia claro (400) al 60 % de opacidad. |
| `focus-within:border-fuchsia-400/60` | Color del borde: fucsia claro (400) al 60 % de opacidad, cuando algo de dentro tiene el foco. |
| `focus:border-fuchsia-400/60` | Color del borde: fucsia claro (400) al 60 % de opacidad, al enfocarlo (hacer clic o llegar con el tabulador). |
| `peer-checked:border-fuchsia-400/60` | Color del borde: fucsia claro (400) al 60 % de opacidad, cuando el `input` hermano marcado con `peer` está seleccionado. |
| `border-l-0` | Quita el borde a la izquierda. |
| `border-l-2` | Borde de 2 px a la izquierda. |
| `border-lime-300` | Color del borde: lima claro (300). |
| `border-lime-400/60` | Color del borde: lima claro (400) al 60 % de opacidad. |
| `border-orange-300` | Color del borde: naranja claro (300). |
| `border-orange-400/60` | Color del borde: naranja claro (400) al 60 % de opacidad. |
| `border-r-0` | Quita el borde a la derecha. |
| `border-rose-400/20` | Color del borde: rosa claro (400) al 20 % de opacidad. |
| `border-rose-400/30` | Color del borde: rosa claro (400) al 30 % de opacidad. |
| `border-sky-300` | Color del borde: celeste claro (300). |
| `border-sky-400/60` | Color del borde: celeste claro (400) al 60 % de opacidad. |
| `border-t` | Borde de 1 px arriba. |
| `border-violet-300` | Color del borde: violeta claro (300). |
| `border-violet-400/60` | Color del borde: violeta claro (400) al 60 % de opacidad. |
| `peer-checked:border-white` | Color del borde: blanco, cuando el `input` hermano marcado con `peer` está seleccionado. |
| `border-white/10` | Color del borde: blanco al 10 % de opacidad. |
| `border-white/15` | Color del borde: blanco al 15 % de opacidad. |
| `border-white/20` | Color del borde: blanco al 20 % de opacidad. |
| `border-white/60` | Color del borde: blanco al 60 % de opacidad. |
| `ring-1` | Anillo (contorno exterior) de 1 px. |
| `peer-checked:ring-2` | Anillo (contorno exterior) de 2 px, cuando el `input` hermano marcado con `peer` está seleccionado. |
| `ring-2` | Anillo (contorno exterior) de 2 px. |
| `focus-within:ring-4` | Anillo (contorno exterior) de 4 px, cuando algo de dentro tiene el foco. |
| `focus:ring-4` | Anillo (contorno exterior) de 4 px, al enfocarlo (hacer clic o llegar con el tabulador). |
| `peer-focus-visible:ring-4` | Anillo (contorno exterior) de 4 px, cuando el `input` hermano marcado con `peer` tiene el foco del teclado. |
| `ring-4` | Anillo (contorno exterior) de 4 px. |
| `sm:ring-4` | Anillo (contorno exterior) de 4 px, desde 640 px de ancho de pantalla. |
| `ring-8` | Anillo (contorno exterior) de 8 px. |
| `ring-[3px]` | Anillo (contorno exterior) de 3px. |
| `ring-emerald-400/30` | Color del anillo: esmeralda claro (400) al 30 % de opacidad. |
| `ring-fuchsia-400/30` | Color del anillo: fucsia claro (400) al 30 % de opacidad. |
| `focus-within:ring-fuchsia-500/10` | Color del anillo: fucsia medio (500) al 10 % de opacidad, cuando algo de dentro tiene el foco. |
| `focus:ring-fuchsia-500/10` | Color del anillo: fucsia medio (500) al 10 % de opacidad, al enfocarlo (hacer clic o llegar con el tabulador). |
| `peer-focus-visible:ring-fuchsia-500/30` | Color del anillo: fucsia medio (500) al 30 % de opacidad, cuando el `input` hermano marcado con `peer` tiene el foco del teclado. |
| `ring-offset-4` | Separa el anillo 4 px del borde del elemento. |
| `ring-offset-slate-900` | Color del hueco entre el elemento y su anillo: gris pizarra muy oscuro (900). |
| `ring-rose-400/30` | Color del anillo: rosa claro (400) al 30 % de opacidad. |
| `ring-slate-900` | Color del anillo: gris pizarra muy oscuro (900). |
| `ring-slate-950` | Color del anillo: gris pizarra muy oscuro (950). |
| `peer-checked:ring-white` | Color del anillo: blanco, cuando el `input` hermano marcado con `peer` está seleccionado. |
| `ring-white/10` | Color del anillo: blanco al 10 % de opacidad. |
| `ring-white/20` | Color del anillo: blanco al 20 % de opacidad. |
| `ring-white/30` | Color del anillo: blanco al 30 % de opacidad. |
| `ring-white/5` | Color del anillo: blanco al 5 % de opacidad. |
| `rounded` | Esquinas redondeadas de 4 px. |
| `rounded-2xl` | Esquinas redondeadas de 16 px. |
| `rounded-3xl` | Esquinas redondeadas de 24 px. |
| `rounded-[2rem]` | Esquinas redondeadas a medida: 2rem (forma de la mascota). |
| `rounded-[48%_48%_42%_42%]` | Esquinas redondeadas a medida: 48% 48% 42% 42% (forma de la mascota). |
| `rounded-b-full` | Esquinas totalmente redondas (círculo o píldora) solo en las esquinas de abajo. |
| `after:rounded-full` | Esquinas totalmente redondas (círculo o píldora), en el pseudo-elemento `::after` (la bolita del interruptor). |
| `rounded-full` | Esquinas totalmente redondas (círculo o píldora). |
| `rounded-l-full` | Esquinas totalmente redondas (círculo o píldora) solo en las esquinas de la izquierda. |
| `rounded-lg` | Esquinas redondeadas de 8 px. |
| `rounded-md` | Esquinas redondeadas de 6 px. |
| `rounded-t-full` | Esquinas totalmente redondas (círculo o píldora) solo en las esquinas de arriba. |
| `rounded-xl` | Esquinas redondeadas de 12 px. |

### Efectos (sombras, opacidad, desenfoque) (26)

| Clase | Qué hace |
|---|---|
| `backdrop-blur` | Desenfoca lo que hay detrás del elemento (efecto cristal) 8 px. |
| `backdrop-blur-sm` | Desenfoca lo que hay detrás del elemento (efecto cristal) 4 px. |
| `backdrop-blur-xl` | Desenfoca lo que hay detrás del elemento (efecto cristal) 24 px. |
| `blur-3xl` | Desenfoca el elemento 64 px. |
| `blur-sm` | Desenfoca el elemento 4 px. |
| `drop-shadow-lg` | Sombra grande que sigue la forma real del contenido (útil en emojis e iconos). |
| `opacity-0` | Opacidad del 0 % (0 = invisible, 100 = opaco). |
| `group-has-[#privada:checked]:opacity-100` | Opacidad del 100 % (0 = invisible, 100 = opaco), cuando dentro del padre `group` está marcada la opción «Privada». |
| `peer-checked:[&_.check]:opacity-100` | Opacidad del 100 % (0 = invisible, 100 = opaco), cuando el `input` hermano marcado con `peer` está seleccionado, y en los hijos con la clase `check` (la marca ✓). |
| `target:opacity-100` | Opacidad del 100 % (0 = invisible, 100 = opaco), cuando este elemento es el destino del ancla de la URL (#id), es decir, cuando la ventana emergente está abierta. |
| `opacity-40` | Opacidad del 40 % (0 = invisible, 100 = opaco). |
| `group-hover:opacity-60` | Opacidad del 60 % (0 = invisible, 100 = opaco), cuando el ratón está sobre el padre marcado con `group`. |
| `after:shadow` | Sombra normal, en el pseudo-elemento `::after` (la bolita del interruptor). |
| `shadow-2xl` | Sombra enorme. |
| `shadow-amber-300/60` | Color de la sombra: ámbar claro (300) al 60 % de opacidad. |
| `shadow-black/30` | Color de la sombra: negro al 30 % de opacidad. |
| `shadow-black/50` | Color de la sombra: negro al 50 % de opacidad. |
| `shadow-black/60` | Color de la sombra: negro al 60 % de opacidad. |
| `shadow-emerald-900/40` | Color de la sombra: esmeralda muy oscuro (900) al 40 % de opacidad. |
| `shadow-fuchsia-500/30` | Color de la sombra: fucsia medio (500) al 30 % de opacidad. |
| `shadow-fuchsia-500/40` | Color de la sombra: fucsia medio (500) al 40 % de opacidad. |
| `shadow-lg` | Sombra grande. |
| `shadow-rose-500/30` | Color de la sombra: rosa medio (500) al 30 % de opacidad. |
| `shadow-violet-600/30` | Color de la sombra: violeta medio (600) al 30 % de opacidad. |
| `shadow-violet-600/40` | Color de la sombra: violeta medio (600) al 40 % de opacidad. |
| `shadow-xl` | Sombra muy grande. |

### Transformaciones (32)

| Clase | Qué hace |
|---|---|
| `hover:rotate-0` | Gira el elemento 0° en sentido horario, al pasar el ratón por encima. |
| `-rotate-1` | Gira el elemento 1° en sentido antihorario. |
| `rotate-1` | Gira el elemento 1° en sentido horario. |
| `-rotate-12` | Gira el elemento 12° en sentido antihorario. |
| `group-open:rotate-180` | Gira el elemento 180° en sentido horario, cuando el `<details>` padre (con `group`) está abierto. |
| `rotate-180` | Gira el elemento 180° en sentido horario. |
| `rotate-[0.5deg]` | Gira el elemento 0.5deg en sentido horario. |
| `-rotate-[0.6deg]` | Gira el elemento 0.6deg en sentido antihorario. |
| `rotate-[0.6deg]` | Gira el elemento 0.6deg en sentido horario. |
| `-rotate-[0.8deg]` | Gira el elemento 0.8deg en sentido antihorario. |
| `rotate-[0.8deg]` | Gira el elemento 0.8deg en sentido horario. |
| `-rotate-[25deg]` | Gira el elemento 25deg en sentido antihorario. |
| `rotate-[25deg]` | Gira el elemento 25deg en sentido horario. |
| `group-hover:-rotate-[35deg]` | Gira el elemento 35deg en sentido antihorario, cuando el ratón está sobre el padre marcado con `group`. |
| `group-target:scale-100` | Escala el elemento ×1.0 (tamaño normal), cuando el padre con `group` es el destino del ancla de la URL (#id). |
| `hover:scale-105` | Escala el elemento ×1.05 (más grande), al pasar el ratón por encima. |
| `hover:scale-110` | Escala el elemento ×1.1 (más grande), al pasar el ratón por encima. |
| `scale-95` | Escala el elemento ×0.95 (más pequeño). |
| `hover:scale-[1.02]` | Escala el elemento ×1.02 (más grande), al pasar el ratón por encima. |
| `hover:scale-[1.03]` | Escala el elemento ×1.03 (más grande), al pasar el ratón por encima. |
| `group-hover:translate-x-1` | Desplaza el elemento 0.25 rem (4 px) a la derecha (movimiento horizontal), cuando el ratón está sobre el padre marcado con `group`. |
| `-translate-x-1/2` | Desplaza el elemento 50 % a la izquierda (movimiento horizontal). |
| `peer-checked:after:translate-x-4` | Desplaza el elemento 1 rem (16 px) a la derecha (movimiento horizontal), cuando el `input` hermano marcado con `peer` está seleccionado, y en el pseudo-elemento `::after` (la bolita del interruptor). |
| `peer-checked:after:translate-x-5` | Desplaza el elemento 1.25 rem (20 px) a la derecha (movimiento horizontal), cuando el `input` hermano marcado con `peer` está seleccionado, y en el pseudo-elemento `::after` (la bolita del interruptor). |
| `group-target:translate-y-0` | Sin desplazamiento vertical, cuando el padre con `group` es el destino del ancla de la URL (#id). |
| `hover:-translate-y-0.5` | Desplaza el elemento 0.125 rem (2 px) hacia arriba (movimiento vertical), al pasar el ratón por encima. |
| `translate-y-1` | Desplaza el elemento 0.25 rem (4 px) hacia abajo (movimiento vertical). |
| `-translate-y-1/2` | Desplaza el elemento 50 % hacia arriba (movimiento vertical). |
| `group-hover:-translate-y-2` | Desplaza el elemento 0.5 rem (8 px) hacia arriba (movimiento vertical), cuando el ratón está sobre el padre marcado con `group`. |
| `group-hover:-translate-y-3` | Desplaza el elemento 0.75 rem (12 px) hacia arriba (movimiento vertical), cuando el ratón está sobre el padre marcado con `group`. |
| `-translate-y-4` | Desplaza el elemento 1 rem (16 px) hacia arriba (movimiento vertical). |
| `translate-y-px` | Desplaza el elemento 1 px hacia abajo (movimiento vertical). |

### Transiciones y animaciones (9)

| Clase | Qué hace |
|---|---|
| `animate-pulse` | Animación de parpadeo suave (aparece y desaparece). |
| `duration-200` | La animación/transición dura 200 ms. |
| `duration-300` | La animación/transición dura 300 ms. |
| `duration-[5000ms]` | La animación/transición dura 5000ms. |
| `ease-linear` | La animación va a velocidad constante. |
| `after:transition` | Anima suavemente los cambios de color, opacidad, sombra y transformaciones, en el pseudo-elemento `::after` (la bolita del interruptor). |
| `transition` | Anima suavemente los cambios de color, opacidad, sombra y transformaciones. |
| `transition-[width]` | Anima suavemente solo la propiedad «width». |
| `transition-all` | Anima suavemente los cambios de cualquier propiedad. |

### Interactividad y accesibilidad (11)

| Clase | Qué hace |
|---|---|
| `accent-fuchsia-500` | Color de los controles nativos (casillas, deslizadores): fucsia medio (500). |
| `cursor-default` | Cursor normal (flecha). |
| `cursor-pointer` | El cursor se convierte en una mano al pasar por encima. |
| `group` | Marca este elemento como «grupo»: sus hijos pueden usar `group-hover:`, `group-open:`… para reaccionar a él. |
| `list-none` | Quita las viñetas de una lista. |
| `focus:outline-none` | Quita el contorno que el navegador pone por defecto al enfocar un campo, al enfocarlo (hacer clic o llegar con el tabulador). |
| `peer` | Marca este elemento como «compañero»: los hermanos que van después pueden usar `peer-checked:`… para reaccionar a él. |
| `group-has-[#privada:checked]:pointer-events-auto` | El elemento vuelve a responder al ratón, cuando dentro del padre `group` está marcada la opción «Privada». |
| `pointer-events-none` | El elemento ignora el ratón (los clics lo atraviesan). |
| `resize-none` | Impide que el usuario cambie el tamaño del cuadro de texto. |
| `sr-only` | Oculta el elemento a la vista pero lo deja para lectores de pantalla (accesibilidad). |

### Propiedades a medida (2)

| Clase | Qué hace |
|---|---|
| `[mask-image:linear-gradient(to_bottom,black,transparent_70%)]` | Propiedad CSS a medida: `mask-image: linear-gradient(to bottom,black,transparent 70%)` (difumina el fondo hacia abajo). |
| `[writing-mode:vertical-rl]` | Propiedad CSS a medida: `writing-mode: vertical-rl` (escribe el texto en vertical, como el código del talón del ticket). |
