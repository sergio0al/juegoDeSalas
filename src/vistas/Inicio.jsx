import { Link } from "react-router-dom"

export function Inicio(){
    return(
        <div id="inicio" className="relative isolate flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 antialiased">
            <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
              <div className="absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-violet-300/30 blur-3xl"></div>
              <div className="absolute -right-40 top-20 h-[28rem] w-[28rem] rounded-full bg-fuchsia-300/25 blur-3xl"></div>
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"></div>
            </div>
            <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 lg:px-10">
              <header className="relative pt-8">
                <div className="flex items-start justify-between gap-6">
                  <div className="flex items-start gap-2">
                  <details className="group relative z-20">
                    <summary className="flex cursor-pointer list-none items-center gap-3 rounded-2xl border border-slate-200 bg-white py-2 pl-2 pr-4 backdrop-blur transition hover:bg-slate-100 [&::-webkit-details-marker]:hidden">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-amber-300 to-rose-500 text-sm font-bold text-slate-950">SA</span>
                      <span className="hidden text-left sm:block">
                        <span className="block text-sm font-semibold leading-tight">Sergio</span>
                        <span className="block text-xs text-slate-500">Nivel 12</span>
                      </span>
                      <svg className="h-4 w-4 text-slate-500 transition group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" /></svg>
                    </summary>
                    <div className="absolute left-0 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xl shadow-slate-900/15 backdrop-blur">
                      <Link to="/perfil" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50 hover:text-slate-900">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.1a7.5 7.5 0 0 1 15 0A17.9 17.9 0 0 1 12 21.75c-2.7 0-5.2-.6-7.5-1.65Z" /></svg>
                        Mi perfil
                      </Link>
                      <Link to="/ajustes" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50 hover:text-slate-900">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M10.3 4.3c.4-1.8 3-1.8 3.4 0a1.7 1.7 0 0 0 2.6 1.1c1.5-.9 3.3.8 2.4 2.4a1.7 1.7 0 0 0 1 2.5c1.8.5 1.8 3 0 3.5a1.7 1.7 0 0 0-1 2.5c.9 1.6-.9 3.3-2.4 2.4a1.7 1.7 0 0 0-2.6 1c-.4 1.9-3 1.9-3.4 0a1.7 1.7 0 0 0-2.6-1c-1.5.9-3.3-.8-2.4-2.4a1.7 1.7 0 0 0-1-2.5c-1.8-.5-1.8-3 0-3.5a1.7 1.7 0 0 0 1-2.5c-.9-1.6.9-3.3 2.4-2.4a1.7 1.7 0 0 0 2.6-1Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
                        Ajustes
                      </Link>
                      <div className="my-1 h-px bg-slate-100"></div>
                      <Link to="/login" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-rose-600 transition hover:bg-rose-100">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" /></svg>
                        Cerrar sesión
                      </Link>
                    </div>
                  </details>
                  <Link to="/notificaciones" className="relative grid h-14 w-14 place-items-center rounded-2xl border border-slate-200 bg-white text-slate-600 backdrop-blur transition hover:bg-slate-100 hover:text-slate-900" aria-label="Notificaciones">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M14.9 17.1a24 24 0 0 0 5.4-1.3A8.97 8.97 0 0 1 18 9.75V9a6 6 0 0 0-12 0v.75a8.97 8.97 0 0 1-2.3 6.02c1.7.6 3.5 1.1 5.4 1.3m5.8 0a24.3 24.3 0 0 1-5.8 0m5.8 0a3 3 0 1 1-5.8 0" /></svg>
                    <span className="absolute right-3.5 top-3.5 h-2.5 w-2.5 rounded-full bg-fuchsia-500 ring-2 ring-white"></span>
                  </Link>
                  </div>
                  <aside className="w-full max-w-xs rounded-2xl border border-slate-200 bg-white p-5 backdrop-blur">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Tus stats</h3>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-600">▲ 12%</span>
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                      <div className="rounded-xl bg-slate-50 py-3">
                        <p className="text-xl font-bold">48</p>
                        <p className="text-[11px] text-slate-500">Partidas</p>
                      </div>
                      <div className="rounded-xl bg-slate-50 py-3">
                        <p className="text-xl font-bold text-violet-600">31</p>
                        <p className="text-[11px] text-slate-500">Victorias</p>
                      </div>
                      <div className="rounded-xl bg-slate-50 py-3">
                        <p className="text-xl font-bold text-amber-600">7🔥</p>
                        <p className="text-[11px] text-slate-500">Racha</p>
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="flex justify-between text-[11px] text-slate-500">
                        <span>Nivel 12</span><span>1.240 / 2.000 XP</span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400"></div>
                      </div>
                    </div>
                  </aside>
                </div>
                <section className="mx-auto mt-10 max-w-2xl text-center lg:-mt-24">
                  <div className="group mx-auto mt-8 flex w-fit flex-col items-center">
                    <div className="relative h-32 w-36 transition duration-300 group-hover:-translate-y-2">
                      <div className="absolute left-1/2 -top-5 h-6 w-1 -translate-x-1/2 rounded-full bg-violet-300"></div>
                      <div className="absolute left-1/2 -top-8 h-4 w-4 -translate-x-1/2 rounded-full bg-amber-300 shadow-lg shadow-amber-300/60"></div>
                      <div className="absolute inset-0 rounded-[48%_48%_42%_42%] bg-gradient-to-br from-violet-400 via-violet-500 to-fuchsia-500 shadow-2xl shadow-fuchsia-500/40 ring-4 ring-white/10"></div>
                      <div className="absolute left-5 top-4 h-5 w-8 -rotate-12 rounded-full bg-white/25"></div>
                      <div className="absolute inset-x-0 top-9 flex justify-center gap-4">
                        <div className="grid h-11 w-9 place-items-center rounded-full bg-white">
                          <div className="relative h-5 w-5 translate-y-1 rounded-full bg-slate-900">
                            <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-white"></span>
                          </div>
                        </div>
                        <div className="grid h-11 w-9 place-items-center rounded-full bg-white">
                          <div className="relative h-5 w-5 translate-y-1 rounded-full bg-slate-900">
                            <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-white"></span>
                          </div>
                        </div>
                      </div>
                      <div className="absolute left-4 top-[4.75rem] h-2.5 w-5 rounded-full bg-pink-300/70"></div>
                      <div className="absolute right-4 top-[4.75rem] h-2.5 w-5 rounded-full bg-pink-300/70"></div>
                      <div className="absolute left-1/2 top-[5.1rem] h-2.5 w-6 -translate-x-1/2 rounded-b-full bg-slate-900 transition-all duration-300 group-hover:h-4 group-hover:w-8"></div>
                      <div className="absolute -left-3 top-16 h-8 w-4 rotate-[25deg] rounded-full bg-violet-500 transition duration-300 group-hover:-rotate-[35deg] group-hover:-translate-y-3"></div>
                      <div className="absolute -right-3 top-16 h-8 w-4 -rotate-[25deg] rounded-full bg-fuchsia-500"></div>
                    </div>
                    <div className="mt-3 h-3 w-24 rounded-full bg-black/40 blur-sm transition duration-300 group-hover:w-20 group-hover:opacity-60 text-white"></div>
                  </div>
                  <h1 className="mt-6 text-6xl font-black tracking-tight sm:text-7xl">
                    Flow<span className="text-fuchsia-500">.</span>
                  </h1>
                  <p className="mx-auto mt-4 max-w-lg text-lg text-slate-500">
                    Crea tu sala, invita a tus amigos o únete a una partida pública. Todo fluye a partir de aquí.
                  </p>
                  <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Link to="/crear-sala" className="inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-12 py-5 text-lg font-bold shadow-xl shadow-violet-600/40 ring-1 ring-white/20 transition hover:scale-105 hover:from-violet-500 hover:to-fuchsia-500 sm:w-auto text-white">
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                      Crear sala
                    </Link>
                    <Link to="/buscar" className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold backdrop-blur transition hover:bg-slate-100 sm:w-auto">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c2.5 0 4.5-4 4.5-9S14.5 3 12 3 7.5 7 7.5 12s2 9 4.5 9Zm-8.7-6h17.4M3.3 9h17.4" /></svg>
                      Unirse a sala pública
                    </Link>
                  </div>
                  <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-1.5 text-xs text-amber-700">
                    <span>💡</span>
                    <span>Consejo: comparte el código de tu sala para que tus amigos entren al instante.</span>
                  </div>
                </section>
              </header>
              <section className="mt-24">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-extrabold tracking-tight">
                      Ticket<span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">zone</span>
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">Salas públicas abiertas ahora mismo.</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="hidden gap-2 md:flex">
                      <span className="rounded-full bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white">Todas</span>
                      <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600">Trivia</span>
                      <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600">Estrategia</span>
                      <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600">Party</span>
                    </div>
                    <Link to="/buscar" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium transition hover:bg-slate-100">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 4.5h18l-7 8.25v6l-4 1.5v-7.5L3 4.5Z" /></svg>
                      Filtrar
                    </Link>
                  </div>
                </div>
                <div className="mt-8">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Tus salas</h3>
                  <div className="mt-5 grid gap-x-6 gap-y-5 md:grid-cols-2 xl:grid-cols-3">
                  <div className="relative rotate-[0.6deg]">
                    <Link to="/crear-sala" className="group relative flex border border-violet-300 bg-violet-200 text-slate-800 shadow-lg shadow-slate-900/10 transition duration-200 hover:scale-[1.02]">
                      <div className="flex-1 p-2">
                        <div className="h-full rounded-md border-2 border-dashed border-violet-400/60 px-4 py-3">
                          <div className="flex items-center gap-2">
                            <h3 className="truncate text-lg font-bold">Fútbol de los jueves</h3>
                            <span className="grid h-6 min-w-6 shrink-0 place-items-center rounded-full bg-violet-300 px-2 text-xs font-bold">6</span>
                            <span className="ml-auto rounded bg-slate-900 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">Admin</span>
                          </div>
                          <p className="mt-1 flex items-center gap-2 text-sm text-slate-700"><span>⚽</span>Fútbol · toca para editar</p>
                        </div>
                      </div>
                      <div className="relative flex w-14 shrink-0 items-center justify-center border-l-2 border-dashed border-violet-400/60 bg-violet-300/60">
                        <span className="rotate-180 font-mono text-lg font-black tracking-widest text-violet-900/40 [writing-mode:vertical-rl]">FT10</span>
                      </div>
                      <span className="absolute -right-px top-1/2 h-9 w-[1.125rem] -translate-y-1/2 rounded-l-full border border-r-0 border-violet-300 bg-slate-50"></span>
                    </Link>
                    <a className="absolute -left-3 -top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-rose-500 text-sm font-bold text-white shadow-lg ring-4 ring-white transition hover:scale-110 hover:bg-rose-400" aria-label="Eliminar sala">✕</a>
                  </div>
                  <div className="relative -rotate-[0.6deg]">
                    <Link to="/crear-sala" className="group relative flex border border-amber-300 bg-amber-200 text-slate-800 shadow-lg shadow-slate-900/10 transition duration-200 hover:scale-[1.02]">
                      <div className="flex-1 p-2">
                        <div className="h-full rounded-md border-2 border-dashed border-amber-400/60 px-4 py-3">
                          <div className="flex items-center gap-2">
                            <h3 className="truncate text-lg font-bold">Básquet 3x3</h3>
                            <span className="grid h-6 min-w-6 shrink-0 place-items-center rounded-full bg-amber-300 px-2 text-xs font-bold">3</span>
                            <span className="ml-auto rounded bg-slate-900 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">Admin</span>
                          </div>
                          <p className="mt-1 flex items-center gap-2 text-sm text-slate-700"><span>🏀</span>Básquet · toca para editar</p>
                        </div>
                      </div>
                      <div className="relative flex w-14 shrink-0 items-center justify-center border-l-2 border-dashed border-amber-400/60 bg-amber-300/60">
                        <span className="rotate-180 font-mono text-lg font-black tracking-widest text-amber-900/40 [writing-mode:vertical-rl]">BSK3</span>
                      </div>
                      <span className="absolute -right-px top-1/2 h-9 w-[1.125rem] -translate-y-1/2 rounded-l-full border border-r-0 border-amber-300 bg-slate-50"></span>
                    </Link>
                    <a className="absolute -left-3 -top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-rose-500 text-sm font-bold text-white shadow-lg ring-4 ring-white transition hover:scale-110 hover:bg-rose-400" aria-label="Eliminar sala">✕</a>
                  </div>
                  </div>
                </div>
                <h3 className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Salas públicas</h3>
                <div className="mt-5 grid gap-x-6 gap-y-5 md:grid-cols-2 xl:grid-cols-3">
                  <Link to="/sala" className="group relative flex -rotate-1 border border-fuchsia-300 bg-fuchsia-200 text-slate-800 shadow-lg shadow-slate-900/10 transition duration-200 hover:z-10 hover:rotate-0 hover:scale-[1.03]">
                    <div className="flex-1 p-2">
                      <div className="h-full rounded-md border-2 border-dashed border-fuchsia-400/60 px-4 py-3">
                        <div className="flex items-center gap-2">
                          <h3 className="truncate text-lg font-bold">Noche de trivia</h3>
                          <span className="grid h-6 min-w-6 shrink-0 place-items-center rounded-full bg-fuchsia-300 px-2 text-xs font-bold">5</span>
                        </div>
                        <p className="mt-1 flex items-center gap-2 text-sm text-slate-700"><span>🧠</span>Trivia (Español)</p>
                      </div>
                    </div>
                    <div className="relative flex w-14 shrink-0 items-center justify-center border-l-2 border-dashed border-fuchsia-400/60 bg-fuchsia-300/60">
                      <span className="rotate-180 font-mono text-lg font-black tracking-widest text-fuchsia-900/40 [writing-mode:vertical-rl]">A7F3</span>
                    </div>
                    <span className="absolute -right-px top-1/2 h-9 w-[1.125rem] -translate-y-1/2 rounded-l-full border border-r-0 border-fuchsia-300 bg-slate-50"></span>
                  </Link>
                  <Link to="/sala" className="group relative flex rotate-1 border border-orange-300 bg-orange-200 text-slate-800 shadow-lg shadow-slate-900/10 transition duration-200 hover:z-10 hover:rotate-0 hover:scale-[1.03]">
                    <div className="flex-1 p-2">
                      <div className="h-full rounded-md border-2 border-dashed border-orange-400/60 px-4 py-3">
                        <div className="flex items-center gap-2">
                          <h3 className="truncate text-lg font-bold">Torneo relámpago</h3>
                          <span className="grid h-6 min-w-6 shrink-0 place-items-center rounded-full bg-orange-300 px-2 text-xs font-bold">2</span>
                        </div>
                        <p className="mt-1 flex items-center gap-2 text-sm text-slate-700"><span>♟️</span>Estrategia (English)</p>
                      </div>
                    </div>
                    <div className="relative flex w-14 shrink-0 items-center justify-center border-l-2 border-dashed border-orange-400/60 bg-orange-300/60">
                      <span className="rotate-180 font-mono text-lg font-black tracking-widest text-orange-900/40 [writing-mode:vertical-rl]">K2Q9</span>
                    </div>
                    <span className="absolute -right-px top-1/2 h-9 w-[1.125rem] -translate-y-1/2 rounded-l-full border border-r-0 border-orange-300 bg-slate-50"></span>
                  </Link>
                  <Link to="/sala" className="group relative flex -rotate-[0.6deg] border border-sky-300 bg-sky-200 text-slate-800 shadow-lg shadow-slate-900/10 transition duration-200 hover:z-10 hover:rotate-0 hover:scale-[1.03]">
                    <div className="flex-1 p-2">
                      <div className="h-full rounded-md border-2 border-dashed border-sky-400/60 px-4 py-3">
                        <div className="flex items-center gap-2">
                          <h3 className="truncate text-lg font-bold">Party sin fin</h3>
                          <span className="grid h-6 min-w-6 shrink-0 place-items-center rounded-full bg-sky-300 px-2 text-xs font-bold">9</span>
                        </div>
                        <p className="mt-1 flex items-center gap-2 text-sm text-slate-700"><span>🎉</span>Party (Español)</p>
                      </div>
                    </div>
                    <div className="relative flex w-14 shrink-0 items-center justify-center border-l-2 border-dashed border-sky-400/60 bg-sky-300/60">
                      <span className="rotate-180 font-mono text-lg font-black tracking-widest text-sky-900/40 [writing-mode:vertical-rl]">P0LK</span>
                    </div>
                    <span className="absolute -right-px top-1/2 h-9 w-[1.125rem] -translate-y-1/2 rounded-l-full border border-r-0 border-sky-300 bg-slate-50"></span>
                  </Link>
                  <Link to="/sala" className="group relative flex rotate-[0.8deg] border border-emerald-300 bg-emerald-200 text-slate-800 shadow-lg shadow-slate-900/10 transition duration-200 hover:z-10 hover:rotate-0 hover:scale-[1.03]">
                    <div className="flex-1 p-2">
                      <div className="h-full rounded-md border-2 border-dashed border-emerald-400/60 px-4 py-3">
                        <div className="flex items-center gap-2">
                          <h3 className="truncate text-lg font-bold">Sala de enigmas</h3>
                          <span className="grid h-6 min-w-6 shrink-0 place-items-center rounded-full bg-emerald-300 px-2 text-xs font-bold">3</span>
                        </div>
                        <p className="mt-1 flex items-center gap-2 text-sm text-slate-700"><span>🧩</span>Enigmas (Español)</p>
                      </div>
                    </div>
                    <div className="relative flex w-14 shrink-0 items-center justify-center border-l-2 border-dashed border-emerald-400/60 bg-emerald-300/60">
                      <span className="rotate-180 font-mono text-lg font-black tracking-widest text-emerald-900/40 [writing-mode:vertical-rl]">ZX81</span>
                    </div>
                    <span className="absolute -right-px top-1/2 h-9 w-[1.125rem] -translate-y-1/2 rounded-l-full border border-r-0 border-emerald-300 bg-slate-50"></span>
                  </Link>
                  <Link to="/sala" className="group relative flex -rotate-[0.8deg] border border-orange-300 bg-orange-200 text-slate-800 shadow-lg shadow-slate-900/10 transition duration-200 hover:z-10 hover:rotate-0 hover:scale-[1.03]">
                    <div className="flex-1 p-2">
                      <div className="h-full rounded-md border-2 border-dashed border-orange-400/60 px-4 py-3">
                        <div className="flex items-center gap-2">
                          <h3 className="truncate text-lg font-bold">Conquista galáctica</h3>
                          <span className="grid h-6 min-w-6 shrink-0 place-items-center rounded-full bg-orange-300 px-2 text-xs font-bold">6</span>
                        </div>
                        <p className="mt-1 flex items-center gap-2 text-sm text-slate-700"><span>♟️</span>Estrategia (Français)</p>
                      </div>
                    </div>
                    <div className="relative flex w-14 shrink-0 items-center justify-center border-l-2 border-dashed border-orange-400/60 bg-orange-300/60">
                      <span className="rotate-180 font-mono text-lg font-black tracking-widest text-orange-900/40 [writing-mode:vertical-rl]">M4RS</span>
                    </div>
                    <span className="absolute -right-px top-1/2 h-9 w-[1.125rem] -translate-y-1/2 rounded-l-full border border-r-0 border-orange-300 bg-slate-50"></span>
                  </Link>
                  <a className="group relative flex rotate-[0.5deg] border border-fuchsia-300 bg-fuchsia-200 text-slate-800 shadow-lg shadow-slate-900/10 transition duration-200 hover:z-10 hover:rotate-0 hover:scale-[1.03]">
                    <div className="flex-1 p-2">
                      <div className="h-full rounded-md border-2 border-dashed border-fuchsia-400/60 px-4 py-3">
                        <div className="flex items-center gap-2">
                          <h3 className="truncate text-lg font-bold">Chez Lucía</h3>
                          <span className="grid h-6 min-w-6 shrink-0 place-items-center rounded-full bg-fuchsia-300 px-2 text-xs font-bold">12</span>
                          <span className="ml-auto text-base" title="Sala privada">🔒</span>
                        </div>
                        <p className="mt-1 flex items-center gap-2 text-sm text-slate-700"><span>🧠</span>Trivia (Español)</p>
                      </div>
                    </div>
                    <div className="relative flex w-14 shrink-0 items-center justify-center border-l-2 border-dashed border-fuchsia-400/60 bg-fuchsia-300/60">
                      <span className="rotate-180 font-mono text-lg font-black tracking-widest text-fuchsia-900/40 [writing-mode:vertical-rl]">LUCI</span>
                    </div>
                    <span className="absolute -right-px top-1/2 h-9 w-[1.125rem] -translate-y-1/2 rounded-l-full border border-r-0 border-fuchsia-300 bg-slate-50"></span>
                  </a>
                  <Link to="/sala" className="group relative flex rotate-1 border border-sky-300 bg-sky-200 text-slate-800 shadow-lg shadow-slate-900/10 transition duration-200 hover:z-10 hover:rotate-0 hover:scale-[1.03]">
                    <div className="flex-1 p-2">
                      <div className="h-full rounded-md border-2 border-dashed border-sky-400/60 px-4 py-3">
                        <div className="flex items-center gap-2">
                          <h3 className="truncate text-lg font-bold">Guest1342's room</h3>
                          <span className="grid h-6 min-w-6 shrink-0 place-items-center rounded-full bg-sky-300 px-2 text-xs font-bold">4</span>
                        </div>
                        <p className="mt-1 flex items-center gap-2 text-sm text-slate-700"><span>🎉</span>Party (English)</p>
                      </div>
                    </div>
                    <div className="relative flex w-14 shrink-0 items-center justify-center border-l-2 border-dashed border-sky-400/60 bg-sky-300/60">
                      <span className="rotate-180 font-mono text-lg font-black tracking-widest text-sky-900/40 [writing-mode:vertical-rl]">TJCP</span>
                    </div>
                    <span className="absolute -right-px top-1/2 h-9 w-[1.125rem] -translate-y-1/2 rounded-l-full border border-r-0 border-sky-300 bg-slate-50"></span>
                  </Link>
                  <Link to="/sala" className="group relative flex -rotate-1 border border-emerald-300 bg-emerald-200 text-slate-800 shadow-lg shadow-slate-900/10 transition duration-200 hover:z-10 hover:rotate-0 hover:scale-[1.03]">
                    <div className="flex-1 p-2">
                      <div className="h-full rounded-md border-2 border-dashed border-emerald-400/60 px-4 py-3">
                        <div className="flex items-center gap-2">
                          <h3 className="truncate text-lg font-bold">Cerebros a tope</h3>
                          <span className="grid h-6 min-w-6 shrink-0 place-items-center rounded-full bg-emerald-300 px-2 text-xs font-bold">7</span>
                        </div>
                        <p className="mt-1 flex items-center gap-2 text-sm text-slate-700"><span>🧩</span>Enigmas (Español)</p>
                      </div>
                    </div>
                    <div className="relative flex w-14 shrink-0 items-center justify-center border-l-2 border-dashed border-emerald-400/60 bg-emerald-300/60">
                      <span className="rotate-180 font-mono text-lg font-black tracking-widest text-emerald-900/40 [writing-mode:vertical-rl]">VXJY</span>
                    </div>
                    <span className="absolute -right-px top-1/2 h-9 w-[1.125rem] -translate-y-1/2 rounded-l-full border border-r-0 border-emerald-300 bg-slate-50"></span>
                  </Link>
                  <Link to="/crear-sala" className="relative flex min-h-[6.5rem] items-center justify-center gap-3 rounded-md border-2 border-dashed border-slate-300 text-slate-500 transition hover:border-violet-300 hover:text-violet-700">
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-current text-xl">+</span>
                    <span className="text-sm font-semibold">Crea tu propio ticket</span>
                  </Link>
                </div>
              </section>
            </div>
            <footer className="relative mt-auto border-t border-slate-200 bg-white">
              <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-[1fr_auto] lg:px-10">
                <div>
                  <Link to="/inicio" className="inline-flex items-center gap-2.5">
                    <span className="relative mt-1.5 block h-9 w-10 shrink-0">
                      <span className="absolute -top-1.5 left-1/2 h-2 w-0.5 -translate-x-1/2 rounded-full bg-violet-300"></span>
                      <span className="absolute -top-2.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-amber-300"></span>
                      <span className="absolute inset-0 rounded-[48%_48%_42%_42%] bg-gradient-to-br from-violet-400 via-violet-500 to-fuchsia-500 shadow-lg shadow-fuchsia-500/30"></span>
                      <span className="absolute inset-x-0 top-2.5 flex justify-center gap-1">
                        <span className="grid h-3.5 w-3 place-items-center rounded-full bg-white"><span className="h-1.5 w-1.5 translate-y-px rounded-full bg-slate-900"></span></span>
                        <span className="grid h-3.5 w-3 place-items-center rounded-full bg-white"><span className="h-1.5 w-1.5 translate-y-px rounded-full bg-slate-900"></span></span>
                      </span>
                      <span className="absolute left-1/2 top-[1.5rem] h-1 w-2.5 -translate-x-1/2 rounded-b-full bg-slate-900"></span>
                    </span>
                    <span className="text-xl font-black tracking-tight">Flow<span className="text-fuchsia-500">.</span></span>
                  </Link>
                  <form className="mt-6 flex max-w-md items-center gap-2 rounded-full border border-slate-200 bg-white p-1.5 pl-5 focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100">
                    <svg className="h-4 w-4 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.2-5.2M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Z" /></svg>
                    <input type="text" placeholder="Buscar sala por nombre o código…" className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none" />
                    <button type="submit" className="shrink-0 whitespace-nowrap rounded-full bg-violet-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-violet-500">Buscar sala</button>
                  </form>
                  <p className="mt-6 text-sm text-slate-400">Hecho por <span className="text-slate-600">Sergio</span> · <span className="text-slate-600">Didac</span> · <span className="text-slate-600">Víctor</span> · <Link to="/" className="text-violet-600 hover:underline">Mapa del prototipo</Link></p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Juegos</h4>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    <li><Link to="/juego-futbol" className="flex items-center gap-2 text-slate-600 transition hover:text-slate-900"><span>⚽</span>Fútbol</Link></li>
                    <li><Link to="/juego-basquet" className="flex items-center gap-2 text-slate-600 transition hover:text-slate-900"><span>🏀</span>Básquet</Link></li>
                    <li><Link to="/juego-trivia" className="flex items-center gap-2 text-slate-600 transition hover:text-slate-900"><span>🧠</span>Trivia</Link></li>
                    <li><Link to="/juego-enigmas" className="flex items-center gap-2 text-slate-600 transition hover:text-slate-900"><span>🧩</span>Enigmas</Link></li>
                  </ul>
                </div>
              </div>
            </footer>
        </div>
    )
}
