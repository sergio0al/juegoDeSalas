import { Link } from "react-router-dom"

export function Indice(){
    return(
        <div id="indice" className="relative isolate min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
            <main className="mx-auto w-full max-w-3xl px-6 py-14">
              <h1 className="text-center text-4xl font-black tracking-tight">Flow<span className="text-fuchsia-500">.</span></h1>
              <p className="mt-2 text-center text-slate-500">Todas las páginas</p>
              <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Acceso</h2>
              <nav className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <Link to="/login" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Iniciar sesión</Link>
                  <Link to="/registro" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Registro</Link>
                  <Link to="/recuperar" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Recuperar contraseña</Link>
              </nav>
              <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Principal</h2>
              <nav className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <Link to="/inicio" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Inicio</Link>
                  <Link to="/buscar" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Buscar sala</Link>
                  <Link to="/juego-futbol" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Fútbol</Link>
                  <Link to="/juego-basquet" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Básquet</Link>
                  <Link to="/juego-trivia" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Trivia</Link>
                  <Link to="/juego-enigmas" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Enigmas</Link>
              </nav>
              <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Salas</h2>
              <nav className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <Link to="/crear-sala" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Crear sala</Link>
                  <Link to="/sala" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Sala</Link>
                  <Link to="/partida" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Partida</Link>
              </nav>
              <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Perfil</h2>
              <nav className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <Link to="/perfil" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Mi perfil</Link>
                  <Link to="/editar-perfil" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Editar perfil</Link>
                  <Link to="/amigos" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Añadir amigos</Link>
                  <Link to="/notificaciones" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Notificaciones</Link>
                  <Link to="/ajustes" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Ajustes</Link>
              </nav>
              <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Ventanas emergentes</h2>
              <nav className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <Link to="/inicio" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Invitación</Link>
                  <Link to="/inicio" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Sala privada</Link>
                  <Link to="/inicio" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Eliminar sala</Link>
                  <Link to="/perfil" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Eliminar amigo</Link>
                  <Link to="/partida" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Abandonar partida</Link>
                  <Link to="/editar-perfil" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Eliminar cuenta</Link>
                  <Link to="/recuperar" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Correo enviado</Link>
              </nav>
              <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Otros</h2>
              <nav className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <Link to="/no-encontrada" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Página 404</Link>
              </nav>
            </main>
        </div>
    )
}
