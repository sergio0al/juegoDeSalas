export function Perfil(props){
    const {irA, abrirModal} = props
    return(
        <>
            <main className="relative mx-auto w-full max-w-3xl px-6 py-12">
                {/* Cabecera de perfil */}
                <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
                  <div className="relative">
                    <span className="grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-rose-500 text-3xl font-black text-slate-950 ring-8 ring-white/5">SA</span>
                    <span className="absolute bottom-1 right-1 h-5 w-5 rounded-full bg-emerald-400 ring-4 ring-white"></span>
                  </div>
                  <div className="flex-1">
                    <h1 className="text-3xl font-black tracking-tight">Sergio</h1>
                    <p className="mt-1 text-sm text-slate-500">@sergio · Nivel 12 · Miembro desde 2026</p>
                    <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs sm:justify-start">
                      <span className="rounded-full bg-white px-3 py-1.5"><b>48</b> partidas</span>
                      <span className="rounded-full bg-white px-3 py-1.5"><b className="text-violet-600">31</b> victorias</span>
                      <span className="rounded-full bg-white px-3 py-1.5"><b className="text-amber-600">7🔥</b> racha</span>
                    </div>
                  </div>
                  <a onClick={() => irA("editar-perfil")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium transition hover:bg-slate-100">Editar perfil</a>
                </section>

                {/* Lista de amigos */}
                <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur mt-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Lista de amigos</h2>
                    <a onClick={() => irA("amigos")} className="cursor-pointer rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-violet-500">+ Añadir amigo</a>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                      <li className="flex items-center gap-4 rounded-2xl bg-slate-50 p-3 transition hover:bg-slate-100">
                        <span className="relative">
                          <span className="grid h-11 w-11 text-sm shrink-0 place-items-center rounded-xl bg-gradient-to-br from-fuchsia-300 to-violet-500 font-bold text-slate-950">RO</span>
                          <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 ring-[3px] ring-white"></span>
                        </span>
                        <span className="flex-1">
                          <span className="block font-semibold">Robert</span>
                          <span className="block text-xs text-slate-500">En línea</span>
                        </span>
                        <a onClick={() => abrirModal("eliminar-amigo", "Robert")} className="cursor-pointer grid h-9 w-9 place-items-center rounded-xl text-slate-400 transition hover:bg-rose-100 hover:text-rose-600" aria-label="Eliminar a Robert">
                          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
                        </a>
                      </li>
                      <li className="flex items-center gap-4 rounded-2xl bg-slate-50 p-3 transition hover:bg-slate-100">
                        <span className="relative">
                          <span className="grid h-11 w-11 text-sm shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-300 to-indigo-500 font-bold text-slate-950">DI</span>
                          <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-fuchsia-400 ring-[3px] ring-white"></span>
                        </span>
                        <span className="flex-1">
                          <span className="block font-semibold">Didac</span>
                          <span className="block text-xs text-slate-500">Jugando a Trivia</span>
                        </span>
                        <a onClick={() => abrirModal("eliminar-amigo", "Didac")} className="cursor-pointer grid h-9 w-9 place-items-center rounded-xl text-slate-400 transition hover:bg-rose-100 hover:text-rose-600" aria-label="Eliminar a Didac">
                          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
                        </a>
                      </li>
                      <li className="flex items-center gap-4 rounded-2xl bg-slate-50 p-3 transition hover:bg-slate-100">
                        <span className="relative">
                          <span className="grid h-11 w-11 text-sm shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-300 to-teal-500 font-bold text-slate-950">MA</span>
                          <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-white/30 ring-[3px] ring-white"></span>
                        </span>
                        <span className="flex-1">
                          <span className="block font-semibold">María</span>
                          <span className="block text-xs text-slate-500">Desconectada</span>
                        </span>
                        <a onClick={() => abrirModal("eliminar-amigo", "María")} className="cursor-pointer grid h-9 w-9 place-items-center rounded-xl text-slate-400 transition hover:bg-rose-100 hover:text-rose-600" aria-label="Eliminar a María">
                          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
                        </a>
                      </li>
                      <li className="flex items-center gap-4 rounded-2xl bg-slate-50 p-3 transition hover:bg-slate-100">
                        <span className="relative">
                          <span className="grid h-11 w-11 text-sm shrink-0 place-items-center rounded-xl bg-gradient-to-br from-amber-300 to-orange-500 font-bold text-slate-950">VI</span>
                          <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 ring-[3px] ring-white"></span>
                        </span>
                        <span className="flex-1">
                          <span className="block font-semibold">Víctor</span>
                          <span className="block text-xs text-slate-500">En línea</span>
                        </span>
                        <a onClick={() => abrirModal("eliminar-amigo", "Víctor")} className="cursor-pointer grid h-9 w-9 place-items-center rounded-xl text-slate-400 transition hover:bg-rose-100 hover:text-rose-600" aria-label="Eliminar a Víctor">
                          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
                        </a>
                      </li>
                  </ul>
                </section>
              </main>
        </>
    )
}
