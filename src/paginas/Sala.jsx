export function Sala(props){
    const {irA, abrirModal} = props
    return(
        <>
            <main className="relative mx-auto w-full max-w-5xl px-6 py-12">
                <a onClick={() => irA("inicio")} className="cursor-pointer inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-slate-900">← Volver al inicio</a>

                <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Sala</p>
                    <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">Sala de <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">Raúl</span></h1>
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">Código <span className="ml-1 font-mono font-bold tracking-widest text-violet-600">A7F3</span></span>
                      <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">🌍 Pública</span>
                      <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">👥 4 / 8</span>
                    </div>
                  </div>
                  <button type="button" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium transition hover:bg-slate-100">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.4c0 .6-.5 1.1-1.1 1.1H4.9c-.6 0-1.1-.5-1.1-1.1V8.1c0-.6.5-1.1 1.1-1.1h3.4m7.5 10.3h3.4c.6 0 1.1-.5 1.1-1.1V3.4c0-.6-.5-1.1-1.1-1.1H9.4c-.6 0-1.1.5-1.1 1.1v3.4m7.5 10.3H9.4c-.6 0-1.1-.5-1.1-1.1V6.8" /></svg>
                    Copiar invitación
                  </button>
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-2">
                  {/* Jugadores */}
                  <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Jugadores</h2>
                      <span className="text-xs text-slate-400">4 de 8</span>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                        <li className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3 transition hover:bg-slate-100">
                          <span className="grid h-10 w-10 text-xs shrink-0 place-items-center rounded-xl bg-gradient-to-br from-amber-300 to-rose-500 font-bold text-slate-950">RA</span>
                          <span className="flex-1 font-medium">Raúl</span>
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-700">👑 Anfitrión</span>
                          <span className="flex items-center gap-1.5 text-xs text-emerald-600"><span className="h-2 w-2 rounded-full bg-emerald-400"></span>Listo</span>
                        </li>
                        <li className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3 transition hover:bg-slate-100">
                          <span className="grid h-10 w-10 text-xs shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-300 to-indigo-500 font-bold text-slate-950">MI</span>
                          <span className="flex-1 font-medium">Miguel</span>
              
                          <span className="flex items-center gap-1.5 text-xs text-emerald-600"><span className="h-2 w-2 rounded-full bg-emerald-400"></span>Listo</span>
                        </li>
                        <li className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3 transition hover:bg-slate-100">
                          <span className="grid h-10 w-10 text-xs shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-300 to-teal-500 font-bold text-slate-950">PA</span>
                          <span className="flex-1 font-medium">Paco</span>
              
                          <span className="flex items-center gap-1.5 text-xs text-amber-600"><span className="h-2 w-2 animate-pulse rounded-full bg-amber-400"></span>Esperando</span>
                        </li>
                        <li className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3 transition hover:bg-slate-100">
                          <span className="grid h-10 w-10 text-xs shrink-0 place-items-center rounded-xl bg-gradient-to-br from-fuchsia-300 to-violet-500 font-bold text-slate-950">RO</span>
                          <span className="flex-1 font-medium">Robert</span>
              
                          <span className="flex items-center gap-1.5 text-xs text-emerald-600"><span className="h-2 w-2 rounded-full bg-emerald-400"></span>Listo</span>
                        </li>
                        <li className="flex items-center gap-3 rounded-2xl border border-dashed border-slate-200 p-3 text-sm text-slate-400">
                          <span className="grid h-10 w-10 place-items-center rounded-xl border border-dashed border-slate-200">+</span>
                          Hueco libre
                        </li>
                        <li className="flex items-center gap-3 rounded-2xl border border-dashed border-slate-200 p-3 text-sm text-slate-400">
                          <span className="grid h-10 w-10 place-items-center rounded-xl border border-dashed border-slate-200">+</span>
                          Hueco libre
                        </li>
                        <li className="flex items-center gap-3 rounded-2xl border border-dashed border-slate-200 p-3 text-sm text-slate-400">
                          <span className="grid h-10 w-10 place-items-center rounded-xl border border-dashed border-slate-200">+</span>
                          Hueco libre
                        </li>
                        <li className="flex items-center gap-3 rounded-2xl border border-dashed border-slate-200 p-3 text-sm text-slate-400">
                          <span className="grid h-10 w-10 place-items-center rounded-xl border border-dashed border-slate-200">+</span>
                          Hueco libre
                        </li>
                    </ul>
                  </section>

                  {/* Juegos */}
                  <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Juegos</h2>
                      <span className="text-xs text-slate-400">Elige uno</span>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                        <li>
                          <label className="block cursor-pointer">
                            <input type="radio" name="juego" className="peer sr-only" defaultChecked />
                            <span className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:bg-slate-100 peer-checked:border-violet-400 peer-checked:bg-violet-50 peer-checked:[&_.check]:opacity-100">
                              <span className="grid h-11 w-11 place-items-center rounded-xl bg-slate-100 text-2xl">⚽</span>
                              <span className="flex-1">
                                <span className="block font-semibold">Fútbol</span>
                                <span className="block text-xs text-slate-500">Partidos rápidos de 3 minutos</span>
                              </span>
                              <span className="check grid h-6 w-6 place-items-center rounded-full bg-fuchsia-500 text-xs opacity-0 transition">✓</span>
                            </span>
                          </label>
                        </li>
                        <li>
                          <label className="block cursor-pointer">
                            <input type="radio" name="juego" className="peer sr-only" />
                            <span className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:bg-slate-100 peer-checked:border-violet-400 peer-checked:bg-violet-50 peer-checked:[&_.check]:opacity-100">
                              <span className="grid h-11 w-11 place-items-center rounded-xl bg-slate-100 text-2xl">🏀</span>
                              <span className="flex-1">
                                <span className="block font-semibold">Básquet</span>
                                <span className="block text-xs text-slate-500">Encesta antes que nadie</span>
                              </span>
                              <span className="check grid h-6 w-6 place-items-center rounded-full bg-fuchsia-500 text-xs opacity-0 transition">✓</span>
                            </span>
                          </label>
                        </li>
                        <li>
                          <label className="block cursor-pointer">
                            <input type="radio" name="juego" className="peer sr-only" />
                            <span className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:bg-slate-100 peer-checked:border-violet-400 peer-checked:bg-violet-50 peer-checked:[&_.check]:opacity-100">
                              <span className="grid h-11 w-11 place-items-center rounded-xl bg-slate-100 text-2xl">🧠</span>
                              <span className="flex-1">
                                <span className="block font-semibold">Trivia</span>
                                <span className="block text-xs text-slate-500">Preguntas de cultura general</span>
                              </span>
                              <span className="check grid h-6 w-6 place-items-center rounded-full bg-fuchsia-500 text-xs opacity-0 transition">✓</span>
                            </span>
                          </label>
                        </li>
                        <li>
                          <label className="block cursor-pointer">
                            <input type="radio" name="juego" className="peer sr-only" />
                            <span className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:bg-slate-100 peer-checked:border-violet-400 peer-checked:bg-violet-50 peer-checked:[&_.check]:opacity-100">
                              <span className="grid h-11 w-11 place-items-center rounded-xl bg-slate-100 text-2xl">🧩</span>
                              <span className="flex-1">
                                <span className="block font-semibold">Enigmas</span>
                                <span className="block text-xs text-slate-500">Resuelve el acertijo en equipo</span>
                              </span>
                              <span className="check grid h-6 w-6 place-items-center rounded-full bg-fuchsia-500 text-xs opacity-0 transition">✓</span>
                            </span>
                          </label>
                        </li>
                    </ul>
                  </section>
                </div>

                <div className="mt-10 flex flex-col-reverse items-center justify-end gap-3 sm:flex-row">
                  <a onClick={() => irA("inicio")} className="cursor-pointer w-full rounded-xl border border-rose-200 bg-rose-100 px-6 py-3.5 text-center text-sm font-semibold text-rose-600 transition hover:bg-rose-100 sm:w-auto">Salir de la sala</a>
                  <a onClick={() => irA("partida")} className="cursor-pointer w-full rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-10 py-4 text-center text-lg font-bold shadow-xl shadow-violet-600/40 ring-1 ring-white/20 transition hover:scale-105 hover:from-violet-500 hover:to-fuchsia-500 sm:w-auto text-white">¡Empezar partida!</a>
                </div>
              </main>
        </>
    )
}
