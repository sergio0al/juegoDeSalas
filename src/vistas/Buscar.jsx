import { Link } from "react-router-dom"

export function Buscar(){
    return(
        <div id="buscar" className="relative isolate flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 antialiased">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-violet-300/30 blur-3xl"></div>
              <div className="absolute -right-40 top-40 h-[28rem] w-[28rem] rounded-full bg-fuchsia-300/25 blur-3xl"></div>
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"></div>
            </div>
            <header className="relative z-40 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
              <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
                <Link to="/perfil" className="flex items-center gap-3 rounded-xl py-1.5 pl-1.5 pr-3 transition hover:bg-slate-50">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-amber-300 to-rose-500 text-xs font-bold text-slate-950">SA</span>
                  <span className="hidden text-sm font-semibold sm:block">Sergio</span>
                </Link>
                <Link to="/inicio" className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2.5">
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
                  <span className="hidden text-xl font-black sm:inline tracking-tight">Flow<span className="text-fuchsia-500">.</span></span>
                </Link>
                <div className="flex items-center gap-1">
                  <Link to="/amigos" className="grid h-10 w-10 place-items-center rounded-xl text-slate-600 transition hover:bg-slate-50 hover:text-slate-900" aria-label="Amigos">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.1a9.4 9.4 0 0 0 2.6.4 9.3 9.3 0 0 0 4.1-1 4.1 4.1 0 0 0-7.5-2.5M15 19.1v0a12.3 12.3 0 0 1-6.4 1.6c-2.3 0-4.5-.6-6.4-1.7v-.1a6.4 6.4 0 0 1 12.8 0v.2ZM12 6.4a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 0 1 6.8 0Zm8.3 2.2a2.6 2.6 0 1 1-5.3 0 2.6 2.6 0 0 1 5.3 0Z" /></svg>
                  </Link>
                  <Link to="/notificaciones" className="relative grid h-10 w-10 place-items-center rounded-xl text-slate-600 transition hover:bg-slate-50 hover:text-slate-900" aria-label="Notificaciones">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M14.9 17.1a24 24 0 0 0 5.4-1.3A8.97 8.97 0 0 1 18 9.75V9a6 6 0 0 0-12 0v.75a8.97 8.97 0 0 1-2.3 6.02c1.7.6 3.5 1.1 5.4 1.3m5.8 0a24.3 24.3 0 0 1-5.8 0m5.8 0a3 3 0 1 1-5.8 0" /></svg>
                    <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-fuchsia-500 ring-2 ring-white"></span>
                  </Link>
                  <Link to="/ajustes" className="grid h-10 w-10 place-items-center rounded-xl text-slate-600 transition hover:bg-slate-50 hover:text-slate-900" aria-label="Ajustes">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M10.3 4.3c.4-1.8 3-1.8 3.4 0a1.7 1.7 0 0 0 2.6 1.1c1.5-.9 3.3.8 2.4 2.4a1.7 1.7 0 0 0 1 2.5c1.8.5 1.8 3 0 3.5a1.7 1.7 0 0 0-1 2.5c.9 1.6-.9 3.3-2.4 2.4a1.7 1.7 0 0 0-2.6 1c-.4 1.9-3 1.9-3.4 0a1.7 1.7 0 0 0-2.6-1c-1.5.9-3.3-.8-2.4-2.4a1.7 1.7 0 0 0-1-2.5c-1.8-.5-1.8-3 0-3.5a1.7 1.7 0 0 0 1-2.5c-.9-1.6.9-3.3 2.4-2.4a1.7 1.7 0 0 0 2.6-1Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
                  </Link>
                </div>
              </div>
            </header>
            <main className="relative mx-auto w-full max-w-7xl px-6 py-12 lg:px-10">
              <Link to="/inicio" className="inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-slate-900">← Volver al inicio</Link>
              <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">Buscar <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">sala</span></h1>
              <p className="mt-2 text-slate-500">Encuentra una partida por nombre, código o juego.</p>
              <form className="mt-8 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 pl-5 focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100">
                <svg className="h-5 w-5 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.2-5.2M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Z" /></svg>
                <input type="text" defaultValue="trivia" className="w-full bg-transparent py-2 text-lg text-slate-900 placeholder-slate-400 focus:outline-none" />
                <button type="submit" className="shrink-0 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 text-sm font-bold text-white">Buscar</button>
              </form>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  <label className="cursor-pointer"><input type="radio" name="filtro" className="peer sr-only" /><span className="block rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-100 peer-checked:border-violet-600 peer-checked:bg-violet-600 peer-checked:font-semibold peer-checked:text-white">Todos</span></label><label className="cursor-pointer"><input type="radio" name="filtro" className="peer sr-only" /><span className="block rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-100 peer-checked:border-violet-600 peer-checked:bg-violet-600 peer-checked:font-semibold peer-checked:text-white">⚽ Fútbol</span></label><label className="cursor-pointer"><input type="radio" name="filtro" className="peer sr-only" /><span className="block rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-100 peer-checked:border-violet-600 peer-checked:bg-violet-600 peer-checked:font-semibold peer-checked:text-white">🏀 Básquet</span></label><label className="cursor-pointer"><input type="radio" name="filtro" className="peer sr-only" defaultChecked /><span className="block rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-100 peer-checked:border-violet-600 peer-checked:bg-violet-600 peer-checked:font-semibold peer-checked:text-white">🧠 Trivia</span></label><label className="cursor-pointer"><input type="radio" name="filtro" className="peer sr-only" /><span className="block rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-100 peer-checked:border-violet-600 peer-checked:bg-violet-600 peer-checked:font-semibold peer-checked:text-white">🧩 Enigmas</span></label>
                </div>
                <div className="flex flex-wrap gap-5">
                  <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-600"><input type="checkbox" className="peer sr-only" defaultChecked /><span className="relative h-6 w-10 shrink-0 rounded-full bg-slate-200 transition after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition peer-checked:bg-fuchsia-500 peer-checked:after:translate-x-4"></span>Solo con hueco</label><label className="flex cursor-pointer items-center gap-3 text-sm text-slate-600"><input type="checkbox" className="peer sr-only" defaultChecked /><span className="relative h-6 w-10 shrink-0 rounded-full bg-slate-200 transition after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition peer-checked:bg-fuchsia-500 peer-checked:after:translate-x-4"></span>Incluir privadas</label>
                </div>
              </div>
              <p className="mt-10 text-sm text-slate-500"><span className="font-semibold text-slate-900">4 salas</span> para «trivia»</p>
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
                  <Link to="/sala" className="group relative flex rotate-1 border border-fuchsia-300 bg-fuchsia-200 text-slate-800 shadow-lg shadow-slate-900/10 transition duration-200 hover:z-10 hover:rotate-0 hover:scale-[1.03]">
                    <div className="flex-1 p-2">
                      <div className="h-full rounded-md border-2 border-dashed border-fuchsia-400/60 px-4 py-3">
                        <div className="flex items-center gap-2">
                          <h3 className="truncate text-lg font-bold">Trivia de cine</h3>
                          <span className="grid h-6 min-w-6 shrink-0 place-items-center rounded-full bg-fuchsia-300 px-2 text-xs font-bold">3</span>
                        </div>
                        <p className="mt-1 flex items-center gap-2 text-sm text-slate-700"><span>🧠</span>Trivia (Español)</p>
                      </div>
                    </div>
                    <div className="relative flex w-14 shrink-0 items-center justify-center border-l-2 border-dashed border-fuchsia-400/60 bg-fuchsia-300/60">
                      <span className="rotate-180 font-mono text-lg font-black tracking-widest text-fuchsia-900/40 [writing-mode:vertical-rl]">CINE</span>
                    </div>
                    <span className="absolute -right-px top-1/2 h-9 w-[1.125rem] -translate-y-1/2 rounded-l-full border border-r-0 border-fuchsia-300 bg-slate-50"></span>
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
                  <Link to="/sala" className="group relative flex -rotate-[0.6deg] border border-fuchsia-300 bg-fuchsia-200 text-slate-800 shadow-lg shadow-slate-900/10 transition duration-200 hover:z-10 hover:rotate-0 hover:scale-[1.03]">
                    <div className="flex-1 p-2">
                      <div className="h-full rounded-md border-2 border-dashed border-fuchsia-400/60 px-4 py-3">
                        <div className="flex items-center gap-2">
                          <h3 className="truncate text-lg font-bold">Trivia nocturna</h3>
                          <span className="grid h-6 min-w-6 shrink-0 place-items-center rounded-full bg-fuchsia-300 px-2 text-xs font-bold">7</span>
                        </div>
                        <p className="mt-1 flex items-center gap-2 text-sm text-slate-700"><span>🧠</span>Trivia (English)</p>
                      </div>
                    </div>
                    <div className="relative flex w-14 shrink-0 items-center justify-center border-l-2 border-dashed border-fuchsia-400/60 bg-fuchsia-300/60">
                      <span className="rotate-180 font-mono text-lg font-black tracking-widest text-fuchsia-900/40 [writing-mode:vertical-rl]">NITE</span>
                    </div>
                    <span className="absolute -right-px top-1/2 h-9 w-[1.125rem] -translate-y-1/2 rounded-l-full border border-r-0 border-fuchsia-300 bg-slate-50"></span>
                  </Link>
                <Link to="/crear-sala" className="relative flex min-h-[6.5rem] items-center justify-center gap-3 rounded-md border-2 border-dashed border-slate-300 text-slate-500 transition hover:border-violet-300 hover:text-violet-700">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-current text-xl">+</span>
                  <span className="text-sm font-semibold">¿No la encuentras? Créala tú</span>
                </Link>
              </div>
            </main>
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
