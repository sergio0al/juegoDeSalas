export function Indice(props){
    const {irA, abrirModal} = props
    return(
        <>
            <main className="mx-auto w-full max-w-3xl px-6 py-14">
                <h1 className="text-center text-4xl font-black tracking-tight">Flow<span className="text-fuchsia-500">.</span></h1>
                <p className="mt-2 text-center text-slate-500">Todas las páginas</p>

                <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Acceso</h2>
                <nav className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <a onClick={() => irA("login")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Iniciar sesión</a>
                    <a onClick={() => irA("registro")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Registro</a>
                    <a onClick={() => irA("recuperar")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Recuperar contraseña</a>
                </nav>

                <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Principal</h2>
                <nav className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <a onClick={() => irA("inicio")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Inicio</a>
                    <a onClick={() => irA("buscar")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Buscar sala</a>
                    <a onClick={() => irA("juego-futbol")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Fútbol</a>
                    <a onClick={() => irA("juego-basquet")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Básquet</a>
                    <a onClick={() => irA("juego-trivia")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Trivia</a>
                    <a onClick={() => irA("juego-enigmas")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Enigmas</a>
                </nav>

                <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Salas</h2>
                <nav className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <a onClick={() => irA("crear-sala")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Crear sala</a>
                    <a onClick={() => irA("sala")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Sala</a>
                    <a onClick={() => irA("partida")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Partida</a>
                </nav>

                <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Perfil</h2>
                <nav className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <a onClick={() => irA("perfil")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Mi perfil</a>
                    <a onClick={() => irA("editar-perfil")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Editar perfil</a>
                    <a onClick={() => irA("amigos")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Añadir amigos</a>
                    <a onClick={() => irA("notificaciones")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Notificaciones</a>
                    <a onClick={() => irA("ajustes")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Ajustes</a>
                </nav>

                <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Ventanas emergentes</h2>
                <nav className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <a onClick={() => { irA("inicio"); abrirModal("invitacion") }} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Invitación</a>
                    <a onClick={() => { irA("inicio"); abrirModal("sala-privada") }} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Sala privada</a>
                    <a onClick={() => { irA("inicio"); abrirModal("eliminar-sala") }} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Eliminar sala</a>
                    <a onClick={() => { irA("perfil"); abrirModal("eliminar-amigo", "Didac") }} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Eliminar amigo</a>
                    <a onClick={() => { irA("partida"); abrirModal("abandonar") }} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Abandonar partida</a>
                    <a onClick={() => { irA("editar-perfil"); abrirModal("eliminar-cuenta") }} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Eliminar cuenta</a>
                    <a onClick={() => { irA("recuperar"); abrirModal("enviado") }} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Correo enviado</a>
                </nav>

                <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Otros</h2>
                <nav className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <a onClick={() => irA("noEncontrada")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700">Página 404</a>
                </nav>
              </main>
        </>
    )
}
