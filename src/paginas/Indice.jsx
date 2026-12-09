export function Indice(){
    return(
        <div id="indice" className="relative isolate min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
            <main className="mx-auto w-full max-w-3xl px-6 py-14">
              <h1 className="text-center text-4xl font-black tracking-tight">Flow<span className="text-fuchsia-500">.</span></h1>
              <p className="mt-2 text-center text-slate-500">Todas las páginas</p>
              <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Acceso</h2>
              <nav className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <a href="#login" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Iniciar sesión</a>
                  <a href="#registro" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Registro</a>
                  <a href="#recuperar" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Recuperar contraseña</a>
              </nav>
              <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Principal</h2>
              <nav className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <a href="#inicio" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Inicio</a>
                  <a href="#buscar" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Buscar sala</a>
                  <a href="#juego-futbol" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Fútbol</a>
                  <a href="#juego-basquet" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Básquet</a>
                  <a href="#juego-trivia" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Trivia</a>
                  <a href="#juego-enigmas" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Enigmas</a>
              </nav>
              <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Salas</h2>
              <nav className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <a href="#crear-sala" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Crear sala</a>
                  <a href="#sala" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Sala</a>
                  <a href="#partida" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Partida</a>
              </nav>
              <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Perfil</h2>
              <nav className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <a href="#perfil" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Mi perfil</a>
                  <a href="#editar-perfil" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Editar perfil</a>
                  <a href="#amigos" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Añadir amigos</a>
                  <a href="#notificaciones" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Notificaciones</a>
                  <a href="#ajustes" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Ajustes</a>
              </nav>
              <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Ventanas emergentes</h2>
              <nav className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <a href="#inicio" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Invitación</a>
                  <a href="#inicio" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Sala privada</a>
                  <a href="#inicio" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Eliminar sala</a>
                  <a href="#perfil" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Eliminar amigo</a>
                  <a href="#partida" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Abandonar partida</a>
                  <a href="#editar-perfil" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Eliminar cuenta</a>
                  <a href="#recuperar" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Correo enviado</a>
              </nav>
              <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Otros</h2>
              <nav className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <a href="#no-encontrada" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Página 404</a>
              </nav>
            </main>
        </div>
    )
}
