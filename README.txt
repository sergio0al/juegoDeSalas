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

Pongo cada clase una sola vez con lo que hace.

Los números van de 4 en 4 px, por ejemplo p-3 son 12px y w-10 son 40px.
Los colores van del 50 (muy claro) al 950 (muy oscuro) y lo que va después de la / es la opacidad, por ejemplo bg-white/10 es blanco al 10%.
Lo que va entre corchetes [ ] son valores a medida.
Si la clase empieza por - es un valor negativo.

Prefijos:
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
after:absolute: posición absoluta: se coloca respecto al padre relative más cercano, en el pseudo-elemento ::after (la bolita del interruptor)
aspect-[16/10]: mantiene la proporción 16:10 (ancho:alto) al cambiar de tamaño
block: muestra el elemento como bloque: ocupa toda la línea
sm:block: muestra el elemento como bloque: ocupa toda la línea (en pantallas de 640px o más)
-bottom-0.5: lo pone a -2px desde abajo (sobresale por fuera)
-bottom-1: lo pone a -4px desde abajo (sobresale por fuera)
bottom-1: lo pone a 4px desde abajo
bottom-3: lo pone a 12px desde abajo
-bottom-32: lo pone a -128px desde abajo (sobresale por fuera)
fixed: posición fija: se queda clavado en la pantalla aunque hagas scroll
flex: convierte el elemento en un contenedor flex (coloca a sus hijos en fila o columna)
md:flex: convierte el elemento en un contenedor flex (coloca a sus hijos en fila o columna) (en pantallas de 768px o más)
grid: convierte el elemento en una rejilla (grid) para colocar hijos en filas y columnas
[&::-webkit-details-marker]:hidden: oculta el elemento (display: none), en el triangulito del <summary> (Safari)
hidden: oculta el elemento (display: none)
sm:inline: muestra el elemento en línea con el texto (en pantallas de 640px o más)
inline-flex: contenedor flex que se comporta como una palabra dentro del texto (no ocupa toda la línea)
inset-0: lo pone a 0 (pegado al borde) en los cuatro lados
inset-x-0: lo pone a 0 (pegado al borde) desde izquierda y derecha
inset-y-0: lo pone a 0 (pegado al borde) desde arriba y abajo
invisible: hace invisible el elemento, pero sigue ocupando su sitio
left-0: lo pone a 0 (pegado al borde) desde la izquierda
after:left-1: lo pone a 4px desde la izquierda, en el pseudo-elemento ::after (la bolita del interruptor)
left-1/2: lo pone a 50 % desde la izquierda
-left-20: lo pone a -80px desde la izquierda (sobresale por fuera)
-left-3: lo pone a -12px desde la izquierda (sobresale por fuera)
left-4: lo pone a 16px desde la izquierda
-left-40: lo pone a -160px desde la izquierda (sobresale por fuera)
left-5: lo pone a 20px desde la izquierda
left-[18%]: lo pone a 18% desde la izquierda
left-[30%]: lo pone a 30% desde la izquierda
left-[42%]: lo pone a 42% desde la izquierda
left-[60%]: lo pone a 60% desde la izquierda
left-[72%]: lo pone a 72% desde la izquierda
left-[82%]: lo pone a 82% desde la izquierda
overflow-hidden: recorta todo lo que se salga del elemento
relative: posición relativa: sirve de referencia para los hijos con absolute
right-0: lo pone a 0 (pegado al borde) desde la derecha
-right-0.5: lo pone a -2px desde la derecha (sobresale por fuera)
right-0.5: lo pone a 2px desde la derecha
-right-1: lo pone a -4px desde la derecha (sobresale por fuera)
right-1: lo pone a 4px desde la derecha
right-2: lo pone a 8px desde la derecha
-right-24: lo pone a -96px desde la derecha (sobresale por fuera)
-right-3: lo pone a -12px desde la derecha (sobresale por fuera)
right-3.5: lo pone a 14px desde la derecha
right-4: lo pone a 16px desde la derecha
-right-40: lo pone a -160px desde la derecha (sobresale por fuera)
-right-px: lo pone a -1px desde la derecha (sobresale por fuera)
sticky: se queda pegado arriba al hacer scroll
top-0: lo pone a 0 (pegado al borde) desde arriba
top-0.5: lo pone a 2px desde arriba
after:top-1: lo pone a 4px desde arriba, en el pseudo-elemento ::after (la bolita del interruptor)
-top-1.5: lo pone a -6px desde arriba (sobresale por fuera)
top-1/2: lo pone a 50 % desde arriba
top-16: lo pone a 64px desde arriba
top-2: lo pone a 8px desde arriba
-top-2.5: lo pone a -10px desde arriba (sobresale por fuera)
top-2.5: lo pone a 10px desde arriba
top-20: lo pone a 80px desde arriba
-top-24: lo pone a -96px desde arriba (sobresale por fuera)
-top-3: lo pone a -12px desde arriba (sobresale por fuera)
top-3.5: lo pone a 14px desde arriba
top-4: lo pone a 16px desde arriba
-top-40: lo pone a -160px desde arriba (sobresale por fuera)
top-40: lo pone a 160px desde arriba
-top-5: lo pone a -20px desde arriba (sobresale por fuera)
-top-8: lo pone a -32px desde arriba (sobresale por fuera)
top-9: lo pone a 36px desde arriba
top-[1.5rem]: lo pone a 1.5rem desde arriba
top-[30%]: lo pone a 30% desde arriba
top-[35%]: lo pone a 35% desde arriba
top-[4.75rem]: lo pone a 4.75rem desde arriba
top-[40%]: lo pone a 40% desde arriba
top-[45%]: lo pone a 45% desde arriba
top-[5.1rem]: lo pone a 5.1rem desde arriba
top-[62%]: lo pone a 62% desde arriba
top-[65%]: lo pone a 65% desde arriba
target:visible: hace visible el elemento, cuando este elemento es el destino del ancla de la URL (#id), es decir, cuando la ventana emergente está abierta
-z-0: orden de apilado 0: cuanto más alto, más por encima de los demás
hover:z-10: orden de apilado 10: cuanto más alto, más por encima de los demás, al pasar el ratón
z-10: orden de apilado 10: cuanto más alto, más por encima de los demás
z-20: orden de apilado 20: cuanto más alto, más por encima de los demás
z-40: orden de apilado 40: cuanto más alto, más por encima de los demás
z-50: orden de apilado 50: cuanto más alto, más por encima de los demás

FLEXBOX Y GRID

lg:col-span-2: ocupa 2 columnas de la rejilla (en pantallas de 1024px o más)
flex-1: ocupa todo el espacio libre que quede en el contenedor flex
lg:flex-1: ocupa todo el espacio libre que quede en el contenedor flex (en pantallas de 1024px o más)
flex-col: coloca los hijos en columna (uno debajo de otro)
flex-col-reverse: coloca los hijos en columna, en orden inverso
lg:flex-row: coloca los hijos en fila (uno al lado de otro) (en pantallas de 1024px o más)
sm:flex-row: coloca los hijos en fila (uno al lado de otro) (en pantallas de 640px o más)
flex-wrap: permite que los hijos salten a la siguiente línea si no caben
gap-1: separación de 4px entre los hijos de un flex o grid
gap-1.5: separación de 6px entre los hijos de un flex o grid
gap-10: separación de 40px entre los hijos de un flex o grid
sm:gap-10: separación de 40px entre los hijos de un flex o grid (en pantallas de 640px o más)
gap-2: separación de 8px entre los hijos de un flex o grid
gap-2.5: separación de 10px entre los hijos de un flex o grid
gap-3: separación de 12px entre los hijos de un flex o grid
gap-4: separación de 16px entre los hijos de un flex o grid
gap-5: separación de 20px entre los hijos de un flex o grid
gap-6: separación de 24px entre los hijos de un flex o grid
gap-8: separación de 32px entre los hijos de un flex o grid
gap-x-6: separación horizontal de 24px entre los hijos de un flex o grid
gap-y-5: separación vertical de 20px entre los hijos de un flex o grid
grid-cols-2: rejilla de 2 columnas iguales
md:grid-cols-2: rejilla de 2 columnas iguales (en pantallas de 768px o más)
sm:grid-cols-2: rejilla de 2 columnas iguales (en pantallas de 640px o más)
grid-cols-3: rejilla de 3 columnas iguales
lg:grid-cols-3: rejilla de 3 columnas iguales (en pantallas de 1024px o más)
xl:grid-cols-3: rejilla de 3 columnas iguales (en pantallas de 1280px o más)
lg:grid-cols-[1.2fr_1fr]: columnas de la rejilla a medida: 1.2fr 1fr (en pantallas de 1024px o más)
lg:grid-cols-[1fr_300px]: columnas de la rejilla a medida: 1fr 300px (en pantallas de 1024px o más)
md:grid-cols-[1fr_auto]: columnas de la rejilla a medida: 1fr auto (en pantallas de 768px o más)
lg:grid-cols-[320px_1fr]: columnas de la rejilla a medida: 320px 1fr (en pantallas de 1024px o más)
md:grid-cols-[auto_1fr]: columnas de la rejilla a medida: auto 1fr (en pantallas de 768px o más)
items-center: centra los hijos en el eje transversal (verticalmente en una fila)
items-end: alinea los hijos al final del eje transversal (abajo en una fila)
items-start: alinea los hijos al principio del eje transversal (arriba en una fila)
justify-between: reparte los hijos: el primero al principio, el último al final y espacio igual entre ellos
justify-center: centra los hijos en el eje principal (horizontalmente en una fila)
justify-end: empuja los hijos al final del eje principal (a la derecha en una fila)
sm:justify-start: coloca los hijos al principio del eje principal (a la izquierda en una fila) (en pantallas de 640px o más)
place-items-center: centra el contenido de una rejilla horizontal y verticalmente
shrink-0: impide que el elemento se encoja aunque falte espacio
space-y-2: separación de 8px vertical entre hijos
space-y-2.5: separación de 10px vertical entre hijos
space-y-3: separación de 12px vertical entre hijos
space-y-4: separación de 16px vertical entre hijos
space-y-5: separación de 20px vertical entre hijos
space-y-6: separación de 24px vertical entre hijos

ESPACIADO (PADDING Y MARGIN)

mb-1.5: margen de 6px abajo
ml-1: margen de 4px a la izquierda
ml-auto: margen izquierdo automático: empuja el elemento a la derecha
mt-0.5: margen de 2px arriba
mt-1: margen de 4px arriba
mt-1.5: margen de 6px arriba
mt-10: margen de 40px arriba
mt-12: margen de 48px arriba
mt-2: margen de 8px arriba
lg:-mt-24: margen de -96px arriba (tira del elemento hacia fuera) (en pantallas de 1024px o más)
mt-24: margen de 96px arriba
mt-3: margen de 12px arriba
mt-4: margen de 16px arriba
mt-5: margen de 20px arriba
mt-6: margen de 24px arriba
mt-7: margen de 28px arriba
mt-8: margen de 32px arriba
mt-auto: margen superior automático: empuja el elemento hacia abajo del todo
mx-auto: margen automático a izquierda y derecha: centra el bloque horizontalmente
my-1: margen de 4px arriba y abajo
my-6: margen de 24px arriba y abajo
p-1.5: padding de 6px por todos los lados
lg:p-10: padding de 40px por todos los lados (en pantallas de 1024px o más)
p-2: padding de 8px por todos los lados
p-2.5: padding de 10px por todos los lados
p-3: padding de 12px por todos los lados
p-4: padding de 16px por todos los lados
p-5: padding de 20px por todos los lados
p-6: padding de 24px por todos los lados
p-7: padding de 28px por todos los lados
p-8: padding de 32px por todos los lados
pb-20: padding de 80px abajo
pl-1.5: padding de 6px a la izquierda
pl-2: padding de 8px a la izquierda
pl-5: padding de 20px a la izquierda
pr-3: padding de 12px a la derecha
pr-4: padding de 16px a la derecha
pt-24: padding de 96px arriba
pt-8: padding de 32px arriba
px-1.5: padding de 6px a izquierda y derecha
lg:px-10: padding de 40px a izquierda y derecha (en pantallas de 1024px o más)
px-10: padding de 40px a izquierda y derecha
px-12: padding de 48px a izquierda y derecha
lg:px-16: padding de 64px a izquierda y derecha (en pantallas de 1024px o más)
px-2: padding de 8px a izquierda y derecha
px-3: padding de 12px a izquierda y derecha
px-4: padding de 16px a izquierda y derecha
px-5: padding de 20px a izquierda y derecha
px-6: padding de 24px a izquierda y derecha
px-7: padding de 28px a izquierda y derecha
px-8: padding de 32px a izquierda y derecha
py-0.5: padding de 2px arriba y abajo
py-1: padding de 4px arriba y abajo
py-1.5: padding de 6px arriba y abajo
py-12: padding de 48px arriba y abajo
py-14: padding de 56px arriba y abajo
py-16: padding de 64px arriba y abajo
py-2: padding de 8px arriba y abajo
py-2.5: padding de 10px arriba y abajo
py-3: padding de 12px arriba y abajo
py-3.5: padding de 14px arriba y abajo
py-4: padding de 16px arriba y abajo
py-5: padding de 20px arriba y abajo
py-8: padding de 32px arriba y abajo

TAMAÑO

h-1: alto de 4px
h-1.5: alto de 6px
h-1/2: alto de 50 %
h-1/3: alto de 33.33 %
h-1/5: alto de 20 %
h-10: alto de 40px
sm:h-10: alto de 40px (en pantallas de 640px o más)
h-11: alto de 44px
h-14: alto de 56px
h-16: alto de 64px
h-2: alto de 8px
h-2.5: alto de 10px
h-24: alto de 96px
h-28: alto de 112px
h-3: alto de 12px
h-3.5: alto de 14px
h-32: alto de 128px
h-36: alto de 144px
after:h-4: alto de 16px, en el pseudo-elemento ::after (la bolita del interruptor)
group-hover:h-4: alto de 16px, cuando el ratón está sobre el padre marcado con group
h-4: alto de 16px
after:h-5: alto de 20px, en el pseudo-elemento ::after (la bolita del interruptor)
h-5: alto de 20px
h-6: alto de 24px
h-7: alto de 28px
h-8: alto de 32px
h-9: alto de 36px
h-96: alto de 384px
h-[28rem]: alto de 28rem
h-[32rem]: alto de 32rem
h-fit: alto justo para su contenido
h-full: alto de 100 %
h-px: alto de 1px
max-w-2xl: ancho máximo de 672px
max-w-3xl: ancho máximo de 768px
max-w-5xl: ancho máximo de 1024px
max-w-6xl: ancho máximo de 1152px
max-w-7xl: ancho máximo de 1280px
max-w-lg: ancho máximo de 512px
max-w-md: ancho máximo de 448px
max-w-sm: ancho máximo de 384px
max-w-xl: ancho máximo de 576px
max-w-xs: ancho máximo de 320px
min-h-[6.5rem]: alto mínimo de 6.5rem
min-h-screen: alto mínimo de toda la altura de la pantalla (100vh)
min-w-0: ancho mínimo de 0px
min-w-6: ancho mínimo de 24px
group-target:w-0: ancho de 0px, cuando el padre con group es el destino del ancla de la URL (#id)
w-0.5: ancho de 2px
w-1: ancho de 4px
w-1.5: ancho de 6px
sm:w-10: ancho de 40px (en pantallas de 640px o más)
w-10: ancho de 40px
w-11: ancho de 44px
w-12: ancho de 48px
w-14: ancho de 56px
w-16: ancho de 64px
w-2: ancho de 8px
w-2.5: ancho de 10px
group-hover:w-20: ancho de 80px, cuando el ratón está sobre el padre marcado con group
w-24: ancho de 96px
w-28: ancho de 112px
w-3: ancho de 12px
w-3.5: ancho de 14px
w-36: ancho de 144px
after:w-4: ancho de 16px, en el pseudo-elemento ::after (la bolita del interruptor)
w-4: ancho de 16px
after:w-5: ancho de 20px, en el pseudo-elemento ::after (la bolita del interruptor)
w-5: ancho de 20px
w-56: ancho de 224px
w-6: ancho de 24px
w-7: ancho de 28px
group-hover:w-8: ancho de 32px, cuando el ratón está sobre el padre marcado con group
w-8: ancho de 32px
w-9: ancho de 36px
w-96: ancho de 384px
w-[1.125rem]: ancho de 1.125rem
w-[14%]: ancho de 14%
w-[21%]: ancho de 21%
w-[28rem]: ancho de 28rem
w-[32rem]: ancho de 32rem
w-[55%]: ancho de 55%
w-[62%]: ancho de 62%
sm:w-auto: ancho de automático (en pantallas de 640px o más)
w-fit: ancho justo para su contenido
w-full: ancho de 100 %

TIPOGRAFÍA

antialiased: suaviza los bordes de las letras para que se vean más finas
font-black: grosor de letra la más gruesa (900)
font-bold: grosor de letra negrita (700)
font-extrabold: grosor de letra extra-negrita (800)
font-medium: grosor de letra media (500)
font-mono: usa una tipografía monoespaciada (todas las letras igual de anchas)
font-sans: usa la tipografía sin serifa del sistema
font-semibold: grosor de letra semi-negrita (600)
peer-checked:font-semibold: grosor de letra semi-negrita (600), cuando el input hermano marcado con peer está seleccionado
leading-tight: líneas de texto más juntas (interlineado 1,25)
placeholder-white/30: color del texto de ejemplo (placeholder) de los campos: blanco al 30% de opacidad
placeholder-white/40: color del texto de ejemplo (placeholder) de los campos: blanco al 40% de opacidad
tabular-nums: números de ancho fijo (las cifras no bailan al cambiar)
text-2xl: letra de 24px
text-3xl: letra de 30px
text-4xl: letra de 36px
sm:text-5xl: letra de 48px (en pantallas de 640px o más)
text-5xl: letra de 48px
text-6xl: letra de 60px
sm:text-7xl: letra de 72px (en pantallas de 640px o más)
text-7xl: letra de 72px
lg:text-8xl: letra de 96px (en pantallas de 1024px o más)
text-8xl: letra de 96px
text-[10px]: letra de 10px
text-[11px]: letra de 11px
text-amber-200: texto ámbar muy claro (200)
text-amber-300: texto ámbar claro (300)
text-amber-900/40: texto ámbar muy oscuro (900) al 40% de opacidad
text-base: letra de 16px
text-center: centra el texto
text-emerald-300: texto esmeralda claro (300)
text-emerald-900/40: texto esmeralda muy oscuro (900) al 40% de opacidad
group-hover:text-fuchsia-200: texto fucsia muy claro (200), cuando el ratón está sobre el padre marcado con group
hover:text-fuchsia-200: texto fucsia muy claro (200), al pasar el ratón
group-hover:text-fuchsia-300: texto fucsia claro (300), cuando el ratón está sobre el padre marcado con group
text-fuchsia-300: texto fucsia claro (300)
text-fuchsia-400: texto fucsia claro (400)
text-fuchsia-900/40: texto fucsia muy oscuro (900) al 40% de opacidad
sm:text-left: alinea el texto a la izquierda (en pantallas de 640px o más)
text-left: alinea el texto a la izquierda
text-lg: letra de 18px
text-lime-900/40: texto lima muy oscuro (900) al 40% de opacidad
text-orange-900/40: texto naranja muy oscuro (900) al 40% de opacidad
text-pink-300: texto rosa chicle claro (300)
text-right: alinea el texto a la derecha
text-rose-200: texto rosa muy claro (200)
hover:text-rose-300: texto rosa claro (300), al pasar el ratón
text-rose-300: texto rosa claro (300)
text-sky-900/40: texto celeste muy oscuro (900) al 40% de opacidad
text-slate-700: texto gris pizarra oscuro (700)
text-slate-800: texto gris pizarra oscuro (800)
peer-checked:text-slate-900: texto gris pizarra muy oscuro (900), cuando el input hermano marcado con peer está seleccionado
text-slate-900: texto gris pizarra muy oscuro (900)
text-slate-950: texto gris pizarra muy oscuro (950)
text-sm: letra de 14px
text-transparent: texto transparente
text-violet-300: texto violeta claro (300)
text-violet-900/40: texto violeta muy oscuro (900) al 40% de opacidad
hover:text-white: texto blanco, al pasar el ratón
text-white: texto blanco
text-white/30: texto blanco al 30% de opacidad
text-white/40: texto blanco al 40% de opacidad
text-white/50: texto blanco al 50% de opacidad
text-white/60: texto blanco al 60% de opacidad
text-white/70: texto blanco al 70% de opacidad
text-white/80: texto blanco al 80% de opacidad
text-xl: letra de 20px
sm:text-xs: letra de 12px (en pantallas de 640px o más)
text-xs: letra de 12px
tracking-[0.2em]: separación entre letras a medida: 0.2em
tracking-tight: letras un poco más juntas
tracking-wider: letras más separadas
tracking-widest: letras muy separadas
truncate: corta el texto en una sola línea y añade «…» si no cabe
hover:underline: subraya el texto, al pasar el ratón
uppercase: pone el texto en MAYÚSCULAS
whitespace-nowrap: impide que el texto se parta en varias líneas

FONDOS Y DEGRADADOS

bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]: fondo a medida con líneas finas que forman una cuadrícula
bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)]: fondo a medida con líneas finas que forman una cuadrícula
bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.07)_0_10%,transparent_10%_20%)]: fondo a medida con franjas que se repiten (el césped del campo)
bg-[size:48px_48px]: tamaño del dibujo de fondo: 48px 48px (se repite en mosaico)
bg-amber-200: fondo ámbar muy claro (200)
bg-amber-300: fondo ámbar claro (300)
bg-amber-300/10: fondo ámbar claro (300) al 10% de opacidad
bg-amber-300/15: fondo ámbar claro (300) al 15% de opacidad
bg-amber-300/60: fondo ámbar claro (300) al 60% de opacidad
bg-amber-400: fondo ámbar claro (400)
bg-amber-500/20: fondo ámbar medio (500) al 20% de opacidad
bg-black/40: fondo negro al 40% de opacidad
bg-black/50: fondo negro al 50% de opacidad
bg-black/60: fondo negro al 60% de opacidad
bg-clip-text: recorta el fondo a la forma de las letras (para texto con degradado)
bg-emerald-200: fondo esmeralda muy claro (200)
bg-emerald-300: fondo esmeralda claro (300)
bg-emerald-300/60: fondo esmeralda claro (300) al 60% de opacidad
bg-emerald-400: fondo esmeralda claro (400)
bg-emerald-400/15: fondo esmeralda claro (400) al 15% de opacidad
bg-emerald-500/15: fondo esmeralda medio (500) al 15% de opacidad
bg-emerald-500/20: fondo esmeralda medio (500) al 20% de opacidad
bg-emerald-600: fondo esmeralda medio (600)
hover:bg-fuchsia-100: fondo fucsia muy claro (100), al pasar el ratón
bg-fuchsia-200: fondo fucsia muy claro (200)
bg-fuchsia-300: fondo fucsia claro (300)
bg-fuchsia-300/60: fondo fucsia claro (300) al 60% de opacidad
bg-fuchsia-400: fondo fucsia claro (400)
bg-fuchsia-500: fondo fucsia medio (500)
peer-checked:bg-fuchsia-500: fondo fucsia medio (500), cuando el input hermano marcado con peer está seleccionado
bg-fuchsia-500/10: fondo fucsia medio (500) al 10% de opacidad
peer-checked:bg-fuchsia-500/10: fondo fucsia medio (500) al 10% de opacidad, cuando el input hermano marcado con peer está seleccionado
bg-fuchsia-500/15: fondo fucsia medio (500) al 15% de opacidad
bg-fuchsia-500/20: fondo fucsia medio (500) al 20% de opacidad
bg-fuchsia-500/30: fondo fucsia medio (500) al 30% de opacidad
bg-fuchsia-600/15: fondo fucsia medio (600) al 15% de opacidad
bg-fuchsia-600/20: fondo fucsia medio (600) al 20% de opacidad
bg-gradient-to-br: fondo con degradado hacia abajo a la derecha (diagonal). Los colores se ponen con from-, via- y to-
bg-gradient-to-r: fondo con degradado hacia la derecha. Los colores se ponen con from-, via- y to-
bg-indigo-500/30: fondo índigo medio (500) al 30% de opacidad
bg-lime-200: fondo lima muy claro (200)
bg-lime-300: fondo lima claro (300)
bg-lime-300/60: fondo lima claro (300) al 60% de opacidad
bg-orange-200: fondo naranja muy claro (200)
bg-orange-300: fondo naranja claro (300)
bg-orange-300/60: fondo naranja claro (300) al 60% de opacidad
bg-orange-500/20: fondo naranja medio (500) al 20% de opacidad
bg-pink-300/70: fondo rosa chicle claro (300) al 70% de opacidad
hover:bg-rose-400: fondo rosa claro (400), al pasar el ratón
bg-rose-500: fondo rosa medio (500)
bg-rose-500/10: fondo rosa medio (500) al 10% de opacidad
hover:bg-rose-500/10: fondo rosa medio (500) al 10% de opacidad, al pasar el ratón
bg-rose-500/15: fondo rosa medio (500) al 15% de opacidad
hover:bg-rose-500/15: fondo rosa medio (500) al 15% de opacidad, al pasar el ratón
hover:bg-rose-500/20: fondo rosa medio (500) al 20% de opacidad, al pasar el ratón
bg-rose-500/5: fondo rosa medio (500) al 5% de opacidad
bg-sky-200: fondo celeste muy claro (200)
bg-sky-300: fondo celeste claro (300)
bg-sky-300/60: fondo celeste claro (300) al 60% de opacidad
bg-sky-500/20: fondo celeste medio (500) al 20% de opacidad
hover:bg-slate-100: fondo gris pizarra muy claro (100), al pasar el ratón
bg-slate-900: fondo gris pizarra muy oscuro (900)
bg-slate-900/95: fondo gris pizarra muy oscuro (900) al 95% de opacidad
bg-slate-950: fondo gris pizarra muy oscuro (950)
bg-slate-950/70: fondo gris pizarra muy oscuro (950) al 70% de opacidad
bg-slate-950/80: fondo gris pizarra muy oscuro (950) al 80% de opacidad
bg-transparent: fondo transparente
bg-violet-200: fondo violeta muy claro (200)
bg-violet-300: fondo violeta claro (300)
bg-violet-300/60: fondo violeta claro (300) al 60% de opacidad
bg-violet-500: fondo violeta medio (500)
bg-violet-500/20: fondo violeta medio (500) al 20% de opacidad
bg-violet-700/25: fondo violeta oscuro (700) al 25% de opacidad
bg-violet-700/30: fondo violeta oscuro (700) al 30% de opacidad
after:bg-white: fondo blanco, en el pseudo-elemento ::after (la bolita del interruptor)
bg-white: fondo blanco
peer-checked:bg-white: fondo blanco, cuando el input hermano marcado con peer está seleccionado
bg-white/10: fondo blanco al 10% de opacidad
focus:bg-white/10: fondo blanco al 10% de opacidad, al enfocarlo (hacer clic o llegar con el tabulador)
hover:bg-white/10: fondo blanco al 10% de opacidad, al pasar el ratón
bg-white/15: fondo blanco al 15% de opacidad
bg-white/25: fondo blanco al 25% de opacidad
bg-white/30: fondo blanco al 30% de opacidad
bg-white/5: fondo blanco al 5% de opacidad
hover:bg-white/5: fondo blanco al 5% de opacidad, al pasar el ratón
bg-white/60: fondo blanco al 60% de opacidad
bg-white/80: fondo blanco al 80% de opacidad
bg-white/[0.02]: fondo blanco al 2% de opacidad
bg-white/[0.03]: fondo blanco al 3% de opacidad
bg-white/[0.04]: fondo blanco al 4% de opacidad
bg-white/[0.06]: fondo blanco al 6% de opacidad
hover:bg-white/[0.06]: fondo blanco al 6% de opacidad, al pasar el ratón
hover:bg-white/[0.07]: fondo blanco al 7% de opacidad, al pasar el ratón
from-amber-300: el degradado empieza en ámbar claro (300)
from-cyan-300: el degradado empieza en cian claro (300)
from-emerald-300: el degradado empieza en esmeralda claro (300)
from-fuchsia-300: el degradado empieza en fucsia claro (300)
from-fuchsia-400: el degradado empieza en fucsia claro (400)
from-indigo-950: el degradado empieza en índigo muy oscuro (950)
from-lime-300: el degradado empieza en lima claro (300)
from-lime-400: el degradado empieza en lima claro (400)
from-orange-300: el degradado empieza en naranja claro (300)
from-pink-300: el degradado empieza en rosa chicle claro (300)
from-rose-300: el degradado empieza en rosa claro (300)
from-sky-300: el degradado empieza en celeste claro (300)
from-teal-300: el degradado empieza en verde azulado claro (300)
from-violet-400: el degradado empieza en violeta claro (400)
from-violet-500: el degradado empieza en violeta medio (500)
hover:from-violet-500: el degradado empieza en violeta medio (500), al pasar el ratón
from-violet-600: el degradado empieza en violeta medio (600)
to-amber-200: el degradado acaba en ámbar muy claro (200)
to-blue-500: el degradado acaba en azul medio (500)
to-emerald-500: el degradado acaba en esmeralda medio (500)
to-emerald-600: el degradado acaba en esmeralda medio (600)
to-fuchsia-400: el degradado acaba en fucsia claro (400)
hover:to-fuchsia-500: el degradado acaba en fucsia medio (500), al pasar el ratón
to-fuchsia-500: el degradado acaba en fucsia medio (500)
to-fuchsia-600: el degradado acaba en fucsia medio (600)
to-fuchsia-800: el degradado acaba en fucsia oscuro (800)
to-green-600: el degradado acaba en verde medio (600)
to-indigo-500: el degradado acaba en índigo medio (500)
to-orange-500: el degradado acaba en naranja medio (500)
to-orange-600: el degradado acaba en naranja medio (600)
to-pink-500: el degradado acaba en rosa chicle medio (500)
to-purple-500: el degradado acaba en morado medio (500)
to-red-500: el degradado acaba en rojo medio (500)
to-rose-500: el degradado acaba en rosa medio (500)
to-sky-500: el degradado acaba en celeste medio (500)
to-teal-500: el degradado acaba en verde azulado medio (500)
to-teal-600: el degradado acaba en verde azulado medio (600)
to-violet-500: el degradado acaba en violeta medio (500)
to-violet-600: el degradado acaba en violeta medio (600)
via-violet-500: el degradado pasa por violeta medio (500)
via-violet-900: el degradado pasa por violeta muy oscuro (900)

BORDES, ESQUINAS Y ANILLOS

border: borde de 1px por todos los lados
border-2: borde de 2px por todos los lados
border-4: borde de 4px por todos los lados
border-amber-300: borde ámbar claro (300)
border-amber-300/20: borde ámbar claro (300) al 20% de opacidad
border-amber-400/60: borde ámbar claro (400) al 60% de opacidad
border-b: borde de 1px abajo
border-current: borde el color del texto actual
border-dashed: borde de línea discontinua
border-emerald-300: borde esmeralda claro (300)
border-emerald-400/60: borde esmeralda claro (400) al 60% de opacidad
border-fuchsia-300: borde fucsia claro (300)
hover:border-fuchsia-300/60: borde fucsia claro (300) al 60% de opacidad, al pasar el ratón
hover:border-fuchsia-400/40: borde fucsia claro (400) al 40% de opacidad, al pasar el ratón
border-fuchsia-400/60: borde fucsia claro (400) al 60% de opacidad
focus-within:border-fuchsia-400/60: borde fucsia claro (400) al 60% de opacidad, cuando algo de dentro tiene el foco
focus:border-fuchsia-400/60: borde fucsia claro (400) al 60% de opacidad, al enfocarlo (hacer clic o llegar con el tabulador)
peer-checked:border-fuchsia-400/60: borde fucsia claro (400) al 60% de opacidad, cuando el input hermano marcado con peer está seleccionado
border-l-0: quita el borde a la izquierda
border-l-2: borde de 2px a la izquierda
border-lime-300: borde lima claro (300)
border-lime-400/60: borde lima claro (400) al 60% de opacidad
border-orange-300: borde naranja claro (300)
border-orange-400/60: borde naranja claro (400) al 60% de opacidad
border-r-0: quita el borde a la derecha
border-rose-400/20: borde rosa claro (400) al 20% de opacidad
border-rose-400/30: borde rosa claro (400) al 30% de opacidad
border-sky-300: borde celeste claro (300)
border-sky-400/60: borde celeste claro (400) al 60% de opacidad
border-t: borde de 1px arriba
border-violet-300: borde violeta claro (300)
border-violet-400/60: borde violeta claro (400) al 60% de opacidad
peer-checked:border-white: borde blanco, cuando el input hermano marcado con peer está seleccionado
border-white/10: borde blanco al 10% de opacidad
border-white/15: borde blanco al 15% de opacidad
border-white/20: borde blanco al 20% de opacidad
border-white/60: borde blanco al 60% de opacidad
ring-1: contorno de 1px
peer-checked:ring-2: contorno de 2px, cuando el input hermano marcado con peer está seleccionado
ring-2: contorno de 2px
focus-within:ring-4: contorno de 4px, cuando algo de dentro tiene el foco
focus:ring-4: contorno de 4px, al enfocarlo (hacer clic o llegar con el tabulador)
peer-focus-visible:ring-4: contorno de 4px, cuando el input hermano marcado con peer tiene el foco del teclado
ring-4: contorno de 4px
sm:ring-4: contorno de 4px (en pantallas de 640px o más)
ring-8: contorno de 8px
ring-[3px]: contorno de 3px
ring-emerald-400/30: anillo esmeralda claro (400) al 30% de opacidad
ring-fuchsia-400/30: anillo fucsia claro (400) al 30% de opacidad
focus-within:ring-fuchsia-500/10: anillo fucsia medio (500) al 10% de opacidad, cuando algo de dentro tiene el foco
focus:ring-fuchsia-500/10: anillo fucsia medio (500) al 10% de opacidad, al enfocarlo (hacer clic o llegar con el tabulador)
peer-focus-visible:ring-fuchsia-500/30: anillo fucsia medio (500) al 30% de opacidad, cuando el input hermano marcado con peer tiene el foco del teclado
ring-offset-4: separa el anillo 4px del borde del elemento
ring-offset-slate-900: color del hueco entre el elemento y su anillo: gris pizarra muy oscuro (900)
ring-rose-400/30: anillo rosa claro (400) al 30% de opacidad
ring-slate-900: anillo gris pizarra muy oscuro (900)
ring-slate-950: anillo gris pizarra muy oscuro (950)
peer-checked:ring-white: anillo blanco, cuando el input hermano marcado con peer está seleccionado
ring-white/10: anillo blanco al 10% de opacidad
ring-white/20: anillo blanco al 20% de opacidad
ring-white/30: anillo blanco al 30% de opacidad
ring-white/5: anillo blanco al 5% de opacidad
rounded: esquinas redondeadas de 4px
rounded-2xl: esquinas redondeadas de 16px
rounded-3xl: esquinas redondeadas de 24px
rounded-[2rem]: esquinas redondeadas a medida: 2rem (forma de la mascota)
rounded-[48%_48%_42%_42%]: esquinas redondeadas a medida: 48% 48% 42% 42% (forma de la mascota)
rounded-b-full: esquinas totalmente redondas (círculo o píldora) solo en las esquinas de abajo
after:rounded-full: esquinas totalmente redondas (círculo o píldora), en el pseudo-elemento ::after (la bolita del interruptor)
rounded-full: esquinas totalmente redondas (círculo o píldora)
rounded-l-full: esquinas totalmente redondas (círculo o píldora) solo en las esquinas de la izquierda
rounded-lg: esquinas redondeadas de 8px
rounded-md: esquinas redondeadas de 6px
rounded-t-full: esquinas totalmente redondas (círculo o píldora) solo en las esquinas de arriba
rounded-xl: esquinas redondeadas de 12px

EFECTOS (SOMBRAS, OPACIDAD, DESENFOQUE)

backdrop-blur: desenfoca lo que hay detrás del elemento (efecto cristal) 8px
backdrop-blur-sm: desenfoca lo que hay detrás del elemento (efecto cristal) 4px
backdrop-blur-xl: desenfoca lo que hay detrás del elemento (efecto cristal) 24px
blur-3xl: desenfoca el elemento 64px
blur-sm: desenfoca el elemento 4px
drop-shadow-lg: sombra grande que sigue la forma real del contenido (útil en emojis e iconos)
opacity-0: opacidad del 0 %
group-has-[#privada:checked]:opacity-100: opacidad del 100 %, cuando dentro del padre group está marcada la opción «Privada»
peer-checked:[&_.check]:opacity-100: opacidad del 100 %, cuando el input hermano marcado con peer está seleccionado, y en los hijos con la clase check (la marca ✓)
target:opacity-100: opacidad del 100 %, cuando este elemento es el destino del ancla de la URL (#id), es decir, cuando la ventana emergente está abierta
opacity-40: opacidad del 40 %
group-hover:opacity-60: opacidad del 60 %, cuando el ratón está sobre el padre marcado con group
after:shadow: sombra normal, en el pseudo-elemento ::after (la bolita del interruptor)
shadow-2xl: sombra enorme
shadow-amber-300/60: sombra ámbar claro (300) al 60% de opacidad
shadow-black/30: sombra negro al 30% de opacidad
shadow-black/50: sombra negro al 50% de opacidad
shadow-black/60: sombra negro al 60% de opacidad
shadow-emerald-900/40: sombra esmeralda muy oscuro (900) al 40% de opacidad
shadow-fuchsia-500/30: sombra fucsia medio (500) al 30% de opacidad
shadow-fuchsia-500/40: sombra fucsia medio (500) al 40% de opacidad
shadow-lg: sombra grande
shadow-rose-500/30: sombra rosa medio (500) al 30% de opacidad
shadow-violet-600/30: sombra violeta medio (600) al 30% de opacidad
shadow-violet-600/40: sombra violeta medio (600) al 40% de opacidad
shadow-xl: sombra muy grande

TRANSFORMACIONES

hover:rotate-0: gira el elemento 0° en sentido horario, al pasar el ratón
-rotate-1: gira el elemento 1° en sentido antihorario
rotate-1: gira el elemento 1° en sentido horario
-rotate-12: gira el elemento 12° en sentido antihorario
group-open:rotate-180: gira el elemento 180° en sentido horario, cuando el <details> padre (con group) está abierto
rotate-180: gira el elemento 180° en sentido horario
rotate-[0.5deg]: gira el elemento 0.5deg en sentido horario
-rotate-[0.6deg]: gira el elemento 0.6deg en sentido antihorario
rotate-[0.6deg]: gira el elemento 0.6deg en sentido horario
-rotate-[0.8deg]: gira el elemento 0.8deg en sentido antihorario
rotate-[0.8deg]: gira el elemento 0.8deg en sentido horario
-rotate-[25deg]: gira el elemento 25deg en sentido antihorario
rotate-[25deg]: gira el elemento 25deg en sentido horario
group-hover:-rotate-[35deg]: gira el elemento 35deg en sentido antihorario, cuando el ratón está sobre el padre marcado con group
group-target:scale-100: escala el elemento ×1.0 (tamaño normal), cuando el padre con group es el destino del ancla de la URL (#id)
hover:scale-105: escala el elemento ×1.05 (más grande), al pasar el ratón
hover:scale-110: escala el elemento ×1.1 (más grande), al pasar el ratón
scale-95: escala el elemento ×0.95 (más pequeño)
hover:scale-[1.02]: escala el elemento ×1.02 (más grande), al pasar el ratón
hover:scale-[1.03]: escala el elemento ×1.03 (más grande), al pasar el ratón
group-hover:translate-x-1: desplaza el elemento 4px a la derecha (movimiento horizontal), cuando el ratón está sobre el padre marcado con group
-translate-x-1/2: desplaza el elemento 50 % a la izquierda (movimiento horizontal)
peer-checked:after:translate-x-4: desplaza el elemento 16px a la derecha (movimiento horizontal), cuando el input hermano marcado con peer está seleccionado, y en el pseudo-elemento ::after (la bolita del interruptor)
peer-checked:after:translate-x-5: desplaza el elemento 20px a la derecha (movimiento horizontal), cuando el input hermano marcado con peer está seleccionado, y en el pseudo-elemento ::after (la bolita del interruptor)
group-target:translate-y-0: sin desplazamiento vertical, cuando el padre con group es el destino del ancla de la URL (#id)
hover:-translate-y-0.5: desplaza el elemento 2px hacia arriba (movimiento vertical), al pasar el ratón
translate-y-1: desplaza el elemento 4px hacia abajo (movimiento vertical)
-translate-y-1/2: desplaza el elemento 50 % hacia arriba (movimiento vertical)
group-hover:-translate-y-2: desplaza el elemento 8px hacia arriba (movimiento vertical), cuando el ratón está sobre el padre marcado con group
group-hover:-translate-y-3: desplaza el elemento 12px hacia arriba (movimiento vertical), cuando el ratón está sobre el padre marcado con group
-translate-y-4: desplaza el elemento 16px hacia arriba (movimiento vertical)
translate-y-px: desplaza el elemento 1px hacia abajo (movimiento vertical)

TRANSICIONES Y ANIMACIONES

animate-pulse: animación de parpadeo suave (aparece y desaparece)
duration-200: la animación/transición dura 200 ms
duration-300: la animación/transición dura 300 ms
duration-[5000ms]: la animación/transición dura 5000ms
ease-linear: la animación va a velocidad constante
after:transition: anima suavemente los cambios de color, opacidad, sombra y transformaciones, en el pseudo-elemento ::after (la bolita del interruptor)
transition: anima suavemente los cambios de color, opacidad, sombra y transformaciones
transition-[width]: anima suavemente solo la propiedad «width»
transition-all: anima suavemente los cambios de cualquier propiedad

INTERACTIVIDAD Y ACCESIBILIDAD

accent-fuchsia-500: color de los controles nativos (casillas, deslizadores): fucsia medio (500)
cursor-default: cursor normal (flecha)
cursor-pointer: el cursor se convierte en una mano al pasar por encima
group: marca este elemento como «grupo»: sus hijos pueden usar group-hover:, group-open:… para reaccionar a él
list-none: quita las viñetas de una lista
focus:outline-none: quita el contorno que el navegador pone por defecto al enfocar un campo, al enfocarlo (hacer clic o llegar con el tabulador)
peer: marca este elemento como «compañero»: los hermanos que van después pueden usar peer-checked:… para reaccionar a él
group-has-[#privada:checked]:pointer-events-auto: el elemento vuelve a responder al ratón, cuando dentro del padre group está marcada la opción «Privada»
pointer-events-none: el elemento ignora el ratón (los clics lo atraviesan)
resize-none: impide que el usuario cambie el tamaño del cuadro de texto
sr-only: oculta el elemento a la vista pero lo deja para lectores de pantalla (accesibilidad)

PROPIEDADES A MEDIDA

[mask-image:linear-gradient(to_bottom,black,transparent_70%)]: propiedad CSS a medida: mask-image: linear-gradient(to bottom,black,transparent 70%) (difumina el fondo hacia abajo)
[writing-mode:vertical-rl]: propiedad CSS a medida: writing-mode: vertical-rl (escribe el texto en vertical, como el código del talón del ticket)
