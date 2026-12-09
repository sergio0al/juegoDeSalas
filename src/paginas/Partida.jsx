export function Partida(props){
    const {irA, abrirModal} = props
    return(
        <>
            <main className="relative mx-auto w-full max-w-7xl px-6 py-8 lg:px-10">
                {/* Barra superior de la partida */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-slate-100 text-2xl">⚽</span>
                    <div>
                      <p className="font-bold">Fútbol · Sala de Raúl</p>
                      <p className="text-xs text-slate-500">Código A7F3 · 6 jugadores</p>
                    </div>
                  </div>
                  <a onClick={() => abrirModal("abandonar")} className="cursor-pointer rounded-xl border border-rose-200 bg-rose-100 px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-100">Abandonar partida</a>
                </div>

                {/* Marcador */}
                <div className="mt-6 flex items-center justify-center gap-6 rounded-3xl border border-slate-200 bg-white p-5 backdrop-blur sm:gap-10">
                  <div className="text-right">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-600">Violeta</p>
                    <p className="text-5xl font-black tabular-nums">2</p>
                  </div>
                  <div className="text-center">
                    <p className="rounded-full bg-slate-100 px-4 py-1.5 font-mono text-xl font-bold tabular-nums">02:14</p>
                    <div className="mt-2 h-1.5 w-28 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-[55%] rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400"></div></div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-600">Rosa</p>
                    <p className="text-5xl font-black tabular-nums">1</p>
                  </div>
                </div>

                <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_300px]">
                  {/* Campo de juego */}
                  <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border-4 border-white/20 bg-emerald-600 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.07)_0_10%,transparent_10%_20%)] shadow-2xl shadow-emerald-900/40 text-white">
                    <span className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-white/60"></span>
                    <span className="absolute left-1/2 top-1/2 h-1/3 w-[21%] -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white/60"></span>
                    <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80"></span>
                    <span className="absolute left-0 top-1/2 h-1/2 w-[14%] -translate-y-1/2 border-4 border-l-0 border-white/60"></span>
                    <span className="absolute right-0 top-1/2 h-1/2 w-[14%] -translate-y-1/2 border-4 border-r-0 border-white/60"></span>
                    <span className="absolute left-0 top-1/2 h-1/5 w-2 -translate-y-1/2 bg-white"></span>
                    <span className="absolute right-0 top-1/2 h-1/5 w-2 -translate-y-1/2 bg-white"></span>
                        <span className="absolute grid h-8 w-8 -translate-x-1/2 text-[10px] sm:h-10 sm:w-10 sm:text-xs -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-violet-400 to-violet-600 font-bold text-slate-950 shadow-lg ring-2 ring-white/30 sm:ring-4 left-[18%] top-[30%]">RA</span>
                        <span className="absolute grid h-8 w-8 -translate-x-1/2 text-[10px] sm:h-10 sm:w-10 sm:text-xs -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-violet-400 to-violet-600 font-bold text-slate-950 shadow-lg ring-2 ring-white/30 sm:ring-4 left-[30%] top-[62%]">MI</span>
                        <span className="absolute grid h-8 w-8 -translate-x-1/2 text-[10px] sm:h-10 sm:w-10 sm:text-xs -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-rose-500 font-bold text-slate-950 shadow-lg ring-2 ring-white/30 sm:ring-4 left-[42%] top-[40%]">SA</span>
                        <span className="absolute grid h-8 w-8 -translate-x-1/2 text-[10px] sm:h-10 sm:w-10 sm:text-xs -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-pink-300 to-rose-500 font-bold text-slate-950 shadow-lg ring-2 ring-white/30 sm:ring-4 left-[60%] top-[35%]">PA</span>
                        <span className="absolute grid h-8 w-8 -translate-x-1/2 text-[10px] sm:h-10 sm:w-10 sm:text-xs -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-pink-300 to-rose-500 font-bold text-slate-950 shadow-lg ring-2 ring-white/30 sm:ring-4 left-[72%] top-[65%]">RO</span>
                        <span className="absolute grid h-8 w-8 -translate-x-1/2 text-[10px] sm:h-10 sm:w-10 sm:text-xs -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-pink-300 to-rose-500 font-bold text-slate-950 shadow-lg ring-2 ring-white/30 sm:ring-4 left-[82%] top-[45%]">DI</span>
                    <span className="absolute left-1/2 top-[45%] text-2xl drop-shadow-lg">⚽</span>
                    <span className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 rounded-full bg-black/40 sm:block px-3 py-1 text-xs font-medium backdrop-blur">Usa las flechas para moverte · Espacio para chutar</span>
                  </div>

                  {/* Lateral: clasificación y chat */}
                  <aside className="space-y-6">
                    <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur">
                      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Clasificación</h2>
                      <ol className="mt-4 space-y-2">
                        <li className="flex items-center gap-3 rounded-xl bg-fuchsia-100 ring-1 ring-fuchsia-200 p-2.5">
                          <span className="w-4 text-center text-xs font-bold text-slate-400">1</span>
                          <span className="grid h-8 w-8 text-[10px] shrink-0 place-items-center rounded-xl bg-gradient-to-br from-amber-300 to-rose-500 font-bold text-slate-950">SA</span>
                          <span className="flex-1 text-sm font-medium">Sergio <span className="text-xs text-violet-600">(Tú)</span></span>
                          <span className="text-xs text-slate-500">2 goles</span>
                        </li>
                        <li className="flex items-center gap-3 rounded-xl bg-slate-50 p-2.5">
                          <span className="w-4 text-center text-xs font-bold text-slate-400">2</span>
                          <span className="grid h-8 w-8 text-[10px] shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-400 to-violet-600 font-bold text-slate-950">RA</span>
                          <span className="flex-1 text-sm font-medium">Raúl </span>
                          <span className="text-xs text-slate-500">1 gol</span>
                        </li>
                        <li className="flex items-center gap-3 rounded-xl bg-slate-50 p-2.5">
                          <span className="w-4 text-center text-xs font-bold text-slate-400">3</span>
                          <span className="grid h-8 w-8 text-[10px] shrink-0 place-items-center rounded-xl bg-gradient-to-br from-pink-300 to-rose-500 font-bold text-slate-950">PA</span>
                          <span className="flex-1 text-sm font-medium">Paco </span>
                          <span className="text-xs text-slate-500">1 gol</span>
                        </li>
                        <li className="flex items-center gap-3 rounded-xl bg-slate-50 p-2.5">
                          <span className="w-4 text-center text-xs font-bold text-slate-400">4</span>
                          <span className="grid h-8 w-8 text-[10px] shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-400 to-violet-600 font-bold text-slate-950">MI</span>
                          <span className="flex-1 text-sm font-medium">Miguel </span>
                          <span className="text-xs text-slate-500">0 goles</span>
                        </li>
                        <li className="flex items-center gap-3 rounded-xl bg-slate-50 p-2.5">
                          <span className="w-4 text-center text-xs font-bold text-slate-400">5</span>
                          <span className="grid h-8 w-8 text-[10px] shrink-0 place-items-center rounded-xl bg-gradient-to-br from-pink-300 to-rose-500 font-bold text-slate-950">RO</span>
                          <span className="flex-1 text-sm font-medium">Robert </span>
                          <span className="text-xs text-slate-500">0 goles</span>
                        </li>
                        <li className="flex items-center gap-3 rounded-xl bg-slate-50 p-2.5">
                          <span className="w-4 text-center text-xs font-bold text-slate-400">6</span>
                          <span className="grid h-8 w-8 text-[10px] shrink-0 place-items-center rounded-xl bg-gradient-to-br from-pink-300 to-rose-500 font-bold text-slate-950">DI</span>
                          <span className="flex-1 text-sm font-medium">Didac </span>
                          <span className="text-xs text-slate-500">0 goles</span>
                        </li>
                      </ol>
                    </section>
                    <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur">
                      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Chat</h2>
                      <ul className="mt-4 space-y-2.5 text-sm">
                        <li><span className="font-semibold text-violet-600">Raúl:</span> <span className="text-slate-600">¡Vamos equipo! 💪</span></li>
                        <li><span className="font-semibold text-pink-600">Paco:</span> <span className="text-slate-600">Esa la paro yo 😤</span></li>
                        <li><span className="font-semibold text-amber-600">Tú:</span> <span className="text-slate-600">GOOOL ⚽⚽</span></li>
                      </ul>
                      <form onSubmit={(e) => e.preventDefault()} className="mt-4 flex gap-2">
                        <input type="text" placeholder="Escribe un mensaje…" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100 py-2" />
                        <button type="submit" className="shrink-0 rounded-xl bg-violet-600 px-3 text-sm font-bold text-white">➤</button>
                      </form>
                    </section>
                  </aside>
                </div>
              </main>
        </>
    )
}
