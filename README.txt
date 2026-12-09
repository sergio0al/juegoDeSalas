FLOW - JUEGO DE SALAS

Este es el prototipo de Flow, una web para crear salas, invitar a tus amigos y jugar partidas de fútbol, básquet, trivia y enigmas.

Lo he hecho solo con HTML y Tailwind, sin nada de JavaScript. Los botones te llevan de una página a otra y las ventanas emergentes se abren con el # de la url (por ejemplo inicio.html#invitacion).

Para verlo abre index.html, ahí están los enlaces a todas las páginas. La página de inicio de la web es inicio.html.


PÁGINAS

index.html: el índice con todas las páginas
inicio.html: la página principal con la mascota, las stats, crear sala y la ticketzone
login.html: iniciar sesión
registro.html: crear una cuenta
recuperar.html: recuperar la contraseña
buscar.html: buscar salas
juego-futbol.html, juego-basquet.html, juego-trivia.html, juego-enigmas.html: la ficha de cada juego
crear-sala.html: crear una sala e invitar a amigos
sala.html: la sala antes de empezar
partida.html: la partida
perfil.html: mi perfil y mis amigos
editar-perfil.html: editar el perfil
amigos.html: añadir amigos y ver solicitudes
notificaciones.html: las notificaciones
ajustes.html: los ajustes
404.html: cuando una página no existe


ESTILOS

styles.css lo genera Tailwind con las clases que hay en los html (sale de input.css). Si añado clases nuevas lo vuelvo a generar con:

npx tailwindcss@3 -i input.css -o styles.css --content "./*.html" --minify


CLASES DE TAILWIND QUE HE USADO

Pongo cada tipo de clase una sola vez con un ejemplo. Los números y los colores se pueden cambiar, por ejemplo p-3 también puede ser p-4 o p-8.

Los números van de 4 en 4 px, por ejemplo p-3 son 12px y w-10 son 40px.
Los colores van del 50 (muy claro) al 950 (muy oscuro) y lo que va después de la / es la opacidad, por ejemplo bg-white/10 es blanco al 10%.
Lo que va entre corchetes [ ] son valores a medida, por ejemplo w-[28rem].
Si la clase empieza por - es un valor negativo, por ejemplo -mt-4.

Prefijos (se ponen delante de cualquier clase, por ejemplo hover:bg-white/10):
hover: cuando pasas el ratón por encima
focus: cuando haces clic en el campo o llegas con el tabulador
focus-visible: cuando llegas con el teclado
focus-within: cuando algo de dentro tiene el foco
sm: md: lg: xl: en pantallas de 640, 768, 1024 y 1280px o más
group-hover: cuando pasas el ratón por el padre que tiene la clase group
group-open: cuando el details del padre está abierto
group-target: cuando el padre es el # de la url
group-has-[#privada:checked]: cuando está marcada la opción privada
target: cuando el elemento es el # de la url (la ventana emergente está abierta)
peer-checked: cuando el input de al lado con la clase peer está marcado
peer-focus-visible: cuando el input de al lado con la clase peer tiene el foco
after: en el ::after (la bolita de los interruptores)
[&::-webkit-details-marker]: el triangulito del summary
[&_.check]: los hijos con la clase check

DISEÑO Y POSICIÓN

absolute: posición absoluta: se coloca respecto al padre relative más cercano
aspect-[16/10]: mantiene la proporción 16:10 (ancho:alto) al cambiar de tamaño
block: muestra el elemento como bloque: ocupa toda la línea
bottom-1: lo pone a 4px desde abajo
fixed: posición fija: se queda clavado en la pantalla aunque hagas scroll
flex: convierte el elemento en un contenedor flex (coloca a sus hijos en fila o columna)
grid: convierte el elemento en una rejilla (grid) para colocar hijos en filas y columnas
hidden: oculta el elemento (display: none)
inline: muestra el elemento en línea con el texto
inline-flex: contenedor flex que se comporta como una palabra dentro del texto (no ocupa toda la línea)
inset-0: lo pone a 0 (pegado al borde) en los cuatro lados
inset-x-0: lo pone a 0 (pegado al borde) desde izquierda y derecha
inset-y-0: lo pone a 0 (pegado al borde) desde arriba y abajo
invisible: hace invisible el elemento, pero sigue ocupando su sitio
left-0: lo pone a 0 (pegado al borde) desde la izquierda
overflow-hidden: recorta todo lo que se salga del elemento
relative: posición relativa: sirve de referencia para los hijos con absolute
right-0: lo pone a 0 (pegado al borde) desde la derecha
sticky: se queda pegado arriba al hacer scroll
top-0: lo pone a 0 (pegado al borde) desde arriba
visible: hace visible el elemento
z-10: orden de apilado 10: cuanto más alto, más por encima de los demás

FLEXBOX Y GRID

col-span-2: ocupa 2 columnas de la rejilla
flex-1: ocupa todo el espacio libre que quede en el contenedor flex
flex-col: coloca los hijos en columna (uno debajo de otro)
flex-col-reverse: coloca los hijos en columna, en orden inverso
flex-row: coloca los hijos en fila (uno al lado de otro)
flex-wrap: permite que los hijos salten a la siguiente línea si no caben
gap-3: separación de 12px entre los hijos de un flex o grid
gap-x-6: separación horizontal de 24px entre los hijos de un flex o grid
gap-y-5: separación vertical de 20px entre los hijos de un flex o grid
grid-cols-2: rejilla de 2 columnas iguales
items-center: centra los hijos en el eje transversal (verticalmente en una fila)
items-end: alinea los hijos al final del eje transversal (abajo en una fila)
items-start: alinea los hijos al principio del eje transversal (arriba en una fila)
justify-between: reparte los hijos: el primero al principio, el último al final y espacio igual entre ellos
justify-center: centra los hijos en el eje principal (horizontalmente en una fila)
justify-end: empuja los hijos al final del eje principal (a la derecha en una fila)
justify-start: coloca los hijos al principio del eje principal (a la izquierda en una fila)
place-items-center: centra el contenido de una rejilla horizontal y verticalmente
shrink-0: impide que el elemento se encoja aunque falte espacio
space-y-2: separación de 8px vertical entre hijos

ESPACIADO (PADDING Y MARGIN)

mb-1.5: margen de 6px abajo
ml-1: margen de 4px a la izquierda
mt-4: margen de 16px arriba
mx-auto: margen automático a izquierda y derecha: centra el bloque horizontalmente
my-1: margen de 4px arriba y abajo
p-3: padding de 12px por todos los lados
pb-20: padding de 80px abajo
pl-2: padding de 8px a la izquierda
pr-3: padding de 12px a la derecha
pt-8: padding de 32px arriba
px-4: padding de 16px a izquierda y derecha
py-2: padding de 8px arriba y abajo

TAMAÑO

h-10: alto de 40px
max-w-lg: ancho máximo de 512px
min-h-screen: alto mínimo de toda la altura de la pantalla (100vh)
min-w-0: ancho mínimo de 0px
w-10: ancho de 40px

TIPOGRAFÍA

antialiased: suaviza los bordes de las letras para que se vean más finas
font-black: grosor de letra la más gruesa (900)
font-bold: grosor de letra negrita (700)
font-extrabold: grosor de letra extra-negrita (800)
font-medium: grosor de letra media (500)
font-mono: usa una tipografía monoespaciada (todas las letras igual de anchas)
font-sans: usa la tipografía sin serifa del sistema
font-semibold: grosor de letra semi-negrita (600)
leading-tight: líneas de texto más juntas (interlineado 1,25)
placeholder-white/30: color del texto de ejemplo (placeholder) de los campos: blanco al 30% de opacidad
tabular-nums: números de ancho fijo (las cifras no bailan al cambiar)
text-center: centra el texto
text-left: alinea el texto a la izquierda
text-right: alinea el texto a la derecha
text-sm: letra de 14px
text-white/60: texto blanco al 60% de opacidad
tracking-[0.2em]: separación entre letras a medida: 0.2em
tracking-tight: letras un poco más juntas
tracking-wider: letras más separadas
tracking-widest: letras muy separadas
truncate: corta el texto en una sola línea y añade «…» si no cabe
underline: subraya el texto
uppercase: pone el texto en MAYÚSCULAS
whitespace-nowrap: impide que el texto se parta en varias líneas

FONDOS Y DEGRADADOS

bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]: fondo a medida con líneas finas que forman una cuadrícula
bg-[size:48px_48px]: tamaño del dibujo de fondo: 48px 48px (se repite en mosaico)
bg-clip-text: recorta el fondo a la forma de las letras (para texto con degradado)
bg-gradient-to-br: fondo con degradado hacia abajo a la derecha (diagonal). Los colores se ponen con from-, via- y to-
bg-gradient-to-r: fondo con degradado hacia la derecha. Los colores se ponen con from-, via- y to-
bg-white/10: fondo blanco al 10% de opacidad
from-sky-300: el degradado empieza en celeste claro (300)
to-red-500: el degradado acaba en rojo medio (500)
via-violet-500: el degradado pasa por violeta medio (500)

BORDES, ESQUINAS Y ANILLOS

border: borde de 1px por todos los lados
border-b: borde de 1px abajo
border-dashed: borde de línea discontinua
border-l-2: borde de 2px a la izquierda
border-r-0: quita el borde a la derecha
border-t: borde de 1px arriba
border-white/10: borde blanco al 10% de opacidad
ring-1: contorno de 1px
ring-offset-4: separa el anillo 4px del borde del elemento
ring-offset-slate-900: color del hueco entre el elemento y su anillo: gris pizarra muy oscuro (900)
ring-white: anillo blanco
rounded-b-full: esquinas totalmente redondas (círculo o píldora) solo en las esquinas de abajo
rounded-l-full: esquinas totalmente redondas (círculo o píldora) solo en las esquinas de la izquierda
rounded-t-full: esquinas totalmente redondas (círculo o píldora) solo en las esquinas de arriba
rounded-xl: esquinas redondeadas de 12px

EFECTOS (SOMBRAS, OPACIDAD, DESENFOQUE)

backdrop-blur: desenfoca lo que hay detrás del elemento (efecto cristal) 8px
blur-sm: desenfoca el elemento 4px
drop-shadow-lg: sombra grande que sigue la forma real del contenido (útil en emojis e iconos)
opacity-60: opacidad del 60 %
shadow-black/30: sombra negro al 30% de opacidad
shadow-lg: sombra grande

TRANSFORMACIONES

rotate-1: gira el elemento 1° en sentido horario
scale-105: escala el elemento ×1.05 (más grande)
translate-x-1: desplaza el elemento 4px a la derecha (movimiento horizontal)
translate-y-0: sin desplazamiento vertical

TRANSICIONES Y ANIMACIONES

animate-pulse: animación de parpadeo suave (aparece y desaparece)
duration-300: la animación/transición dura 300 ms
ease-linear: la animación va a velocidad constante
transition: anima suavemente los cambios de color, opacidad, sombra y transformaciones
transition-[width]: anima suavemente solo la propiedad «width»
transition-all: anima suavemente los cambios de cualquier propiedad

INTERACTIVIDAD Y ACCESIBILIDAD

accent-fuchsia-500: color de los controles nativos (casillas, deslizadores): fucsia medio (500)
cursor-default: cursor normal (flecha)
cursor-pointer: el cursor se convierte en una mano al pasar por encima
group: marca este elemento como «grupo»: sus hijos pueden usar group-hover:, group-open:… para reaccionar a él
list-none: quita las viñetas de una lista
outline-none: quita el contorno que el navegador pone por defecto al enfocar un campo
peer: marca este elemento como «compañero»: los hermanos que van después pueden usar peer-checked:… para reaccionar a él
pointer-events-none: el elemento ignora el ratón (los clics lo atraviesan)
resize-none: impide que el usuario cambie el tamaño del cuadro de texto
sr-only: oculta el elemento a la vista pero lo deja para lectores de pantalla (accesibilidad)

PROPIEDADES A MEDIDA

[mask-image:linear-gradient(to_bottom,black,transparent_70%)]: CSS a medida: mask-image: linear-gradient(to bottom,black,transparent 70%) (difumina el fondo hacia abajo)
[writing-mode:vertical-rl]: CSS a medida: writing-mode: vertical-rl (escribe el texto en vertical, como el código del talón del ticket)
