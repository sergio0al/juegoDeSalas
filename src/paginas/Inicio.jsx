import { Mascota } from "../componentes/Mascota"
import { Ticket } from "../componentes/Ticket"
import { TicketAdmin } from "../componentes/TicketAdmin"

const misSalas = [
  { nombre: "Fútbol de los jueves", jugadores: 6, emoji: "⚽", juego: "Fútbol · toca para editar", codigo: "FT10", color: "violet", giro: "rotate-[0.6deg]" },
  { nombre: "Básquet 3x3", jugadores: 3, emoji: "🏀", juego: "Básquet · toca para editar", codigo: "BSK3", color: "amber", giro: "-rotate-[0.6deg]" },
]

const salas = [
  { nombre: "Noche de trivia", jugadores: 5, emoji: "🧠", juego: "Trivia (Español)", codigo: "A7F3", color: "fuchsia", giro: "-rotate-1" },
  { nombre: "Torneo relámpago", jugadores: 2, emoji: "♟️", juego: "Estrategia (English)", codigo: "K2Q9", color: "orange", giro: "rotate-1" },
  { nombre: "Party sin fin", jugadores: 9, emoji: "🎉", juego: "Party (Español)", codigo: "P0LK", color: "sky", giro: "-rotate-[0.6deg]" },
  { nombre: "Sala de enigmas", jugadores: 3, emoji: "🧩", juego: "Enigmas (Español)", codigo: "ZX81", color: "emerald", giro: "rotate-[0.8deg]" },
  { nombre: "Conquista galáctica", jugadores: 6, emoji: "♟️", juego: "Estrategia (Français)", codigo: "M4RS", color: "orange", giro: "-rotate-[0.8deg]" },
  { nombre: "Chez Lucía", jugadores: 12, emoji: "🧠", juego: "Trivia (Español)", codigo: "LUCI", color: "fuchsia", giro: "rotate-[0.5deg]", privada: true },
  { nombre: "Guest1342's room", jugadores: 4, emoji: "🎉", juego: "Party (English)", codigo: "TJCP", color: "sky", giro: "rotate-1" },
  { nombre: "Cerebros a tope", jugadores: 7, emoji: "🧩", juego: "Enigmas (Español)", codigo: "VXJY", color: "emerald", giro: "-rotate-1" },
]

export function Inicio(props){
    const {irA, abrirModal} = props
    return(
        <>
            <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 lg:px-10">

                {/* ============ CABECERA / HERO ============ */}
                <header className="relative pt-8">
                  <div className="flex items-start justify-between gap-6">

                    {/* Menú de perfil */}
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
                        <a onClick={() => irA("perfil")} className="cursor-pointer flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50 hover:text-slate-900">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.1a7.5 7.5 0 0 1 15 0A17.9 17.9 0 0 1 12 21.75c-2.7 0-5.2-.6-7.5-1.65Z" /></svg>
                          Mi perfil
                        </a>
                        <a onClick={() => irA("ajustes")} className="cursor-pointer flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50 hover:text-slate-900">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M10.3 4.3c.4-1.8 3-1.8 3.4 0a1.7 1.7 0 0 0 2.6 1.1c1.5-.9 3.3.8 2.4 2.4a1.7 1.7 0 0 0 1 2.5c1.8.5 1.8 3 0 3.5a1.7 1.7 0 0 0-1 2.5c.9 1.6-.9 3.3-2.4 2.4a1.7 1.7 0 0 0-2.6 1c-.4 1.9-3 1.9-3.4 0a1.7 1.7 0 0 0-2.6-1c-1.5.9-3.3-.8-2.4-2.4a1.7 1.7 0 0 0-1-2.5c-1.8-.5-1.8-3 0-3.5a1.7 1.7 0 0 0 1-2.5c-.9-1.6.9-3.3 2.4-2.4a1.7 1.7 0 0 0 2.6-1Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
                          Ajustes
                        </a>
                        <div className="my-1 h-px bg-slate-100"></div>
                        <a onClick={() => irA("login")} className="cursor-pointer flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-rose-600 transition hover:bg-rose-100">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" /></svg>
                          Cerrar sesión
                        </a>
                      </div>
                    </details>
                    <a onClick={() => irA("notificaciones")} className="cursor-pointer relative grid h-14 w-14 place-items-center rounded-2xl border border-slate-200 bg-white text-slate-600 backdrop-blur transition hover:bg-slate-100 hover:text-slate-900" aria-label="Notificaciones">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M14.9 17.1a24 24 0 0 0 5.4-1.3A8.97 8.97 0 0 1 18 9.75V9a6 6 0 0 0-12 0v.75a8.97 8.97 0 0 1-2.3 6.02c1.7.6 3.5 1.1 5.4 1.3m5.8 0a24.3 24.3 0 0 1-5.8 0m5.8 0a3 3 0 1 1-5.8 0" /></svg>
                      <span className="absolute right-3.5 top-3.5 h-2.5 w-2.5 rounded-full bg-fuchsia-500 ring-2 ring-white"></span>
                    </a>
                    </div>

                    {/* Stats */}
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

                  {/* Hero central */}
                  <section className="mx-auto mt-10 max-w-2xl text-center lg:-mt-24">
        
                    <Mascota />
                    <h1 className="mt-6 text-6xl font-black tracking-tight sm:text-7xl">
                      Flow<span className="text-fuchsia-500">.</span>
                    </h1>
                    <p className="mx-auto mt-4 max-w-lg text-lg text-slate-500">
                      Crea tu sala, invita a tus amigos o únete a una partida pública. Todo fluye a partir de aquí.
                    </p>

                    <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                      <a onClick={() => irA("crear-sala")} className="cursor-pointer inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-12 py-5 text-lg font-bold shadow-xl shadow-violet-600/40 ring-1 ring-white/20 transition hover:scale-105 hover:from-violet-500 hover:to-fuchsia-500 sm:w-auto text-white">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                        Crear sala
                      </a>
                      <a onClick={() => irA("buscar")} className="cursor-pointer inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold backdrop-blur transition hover:bg-slate-100 sm:w-auto">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c2.5 0 4.5-4 4.5-9S14.5 3 12 3 7.5 7 7.5 12s2 9 4.5 9Zm-8.7-6h17.4M3.3 9h17.4" /></svg>
                        Unirse a sala pública
                      </a>
                    </div>

                    {/* Consejo */}
                    <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-1.5 text-xs text-amber-700">
                      <span>💡</span>
                      <span>Consejo: comparte el código de tu sala para que tus amigos entren al instante.</span>
                    </div>
                  </section>
                </header>

                {/* ============ TICKETZONE ============ */}
                <section id="ticketzone" className="mt-24">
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
                      <a onClick={() => irA("buscar")} className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium transition hover:bg-slate-100">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 4.5h18l-7 8.25v6l-4 1.5v-7.5L3 4.5Z" /></svg>
                        Filtrar
                      </a>
                    </div>
                  </div>

                  {/* Tus salas (admin) */}
                  <div className="mt-8">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Tus salas</h3>
                    <div className="mt-5 grid gap-x-6 gap-y-5 md:grid-cols-2 xl:grid-cols-3">
                    {misSalas.map((s) => (
                      <TicketAdmin key={s.codigo} {...s} irA={irA} abrirModal={abrirModal} />
                    ))}
            </div>
                  </div>

                  <h3 className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Salas públicas</h3>
                  <div className="mt-5 grid gap-x-6 gap-y-5 md:grid-cols-2 xl:grid-cols-3">

                    {salas.map((s) => (
                      <Ticket key={s.codigo} {...s} irA={irA} abrirModal={abrirModal} />
                    ))}
            {/* Crear ticket */}
                    <a onClick={() => irA("crear-sala")} className="cursor-pointer relative flex min-h-[6.5rem] items-center justify-center gap-3 rounded-md border-2 border-dashed border-slate-300 text-slate-500 transition hover:border-violet-300 hover:text-violet-700">
                      <span className="grid h-9 w-9 place-items-center rounded-full border border-current text-xl">+</span>
                      <span className="text-sm font-semibold">Crea tu propio ticket</span>
                    </a>

                  </div>
                </section>

              </div>
        </>
    )
}
