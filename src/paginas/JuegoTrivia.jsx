import { Ticket } from "../componentes/Ticket"

const salas = [
  { nombre: "Noche de trivia", jugadores: 5, emoji: "🧠", juego: "Trivia (Español)", codigo: "A7F3", color: "fuchsia", giro: "-rotate-1" },
  { nombre: "Trivia de cine", jugadores: 3, emoji: "🧠", juego: "Trivia (Español)", codigo: "CINE", color: "fuchsia", giro: "rotate-1" },
  { nombre: "Chez Lucía", jugadores: 12, emoji: "🧠", juego: "Trivia (Español)", codigo: "LUCI", color: "fuchsia", giro: "-rotate-[0.6deg]", privada: true },
]

export function JuegoTrivia(props){
    const {irA, abrirModal} = props
    return(
        <>
            <main className="relative mx-auto w-full max-w-7xl px-6 py-12 lg:px-10">
                <a onClick={() => irA("inicio")} className="cursor-pointer inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-slate-900">← Volver al inicio</a>

                <section className="mt-6 grid items-center gap-8 overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 md:grid-cols-[auto_1fr] lg:p-10">
                  <div className="grid h-36 w-36 place-items-center rounded-[2rem] bg-gradient-to-br from-fuchsia-400 to-violet-600 text-7xl shadow-2xl ring-8 ring-white/5">🧠</div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Juego</p>
                    <h1 className="mt-2 text-5xl font-black tracking-tight">Trivia</h1>
                    <p className="mt-3 max-w-2xl text-slate-500">Preguntas de cultura general contra el reloj. Cuanto antes respondas, más puntos ganas.</p>
                    <div className="mt-5 flex flex-wrap gap-2 text-xs">
                      <span className="rounded-full bg-white px-3 py-1.5">👥 2–12 jugadores</span>
                      <span className="rounded-full bg-white px-3 py-1.5">⏱️ 5 min</span>
                      <span className="rounded-full bg-white px-3 py-1.5">🟢 3 salas abiertas</span>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a onClick={() => irA("crear-sala")} className="cursor-pointer rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-4 font-bold shadow-xl shadow-violet-600/40 ring-1 ring-white/20 transition hover:scale-105 text-white">Crear sala de Trivia</a>
                      <a onClick={() => irA("buscar")} className="cursor-pointer rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-semibold transition hover:bg-slate-100">Buscar partida</a>
                    </div>
                  </div>
                </section>

                <div className="mt-10 grid gap-8 lg:grid-cols-[320px_1fr]">
                  <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur h-fit">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Cómo se juega</h2>
                    <ul className="mt-5 space-y-3 text-sm text-slate-700"><li className="flex items-start gap-3"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-fuchsia-100 text-[10px] text-violet-600">✓</span>De 2 a 12 jugadores</li><li className="flex items-start gap-3"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-fuchsia-100 text-[10px] text-violet-600">✓</span>15 preguntas por partida</li><li className="flex items-start gap-3"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-fuchsia-100 text-[10px] text-violet-600">✓</span>10 segundos por pregunta</li><li className="flex items-start gap-3"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-fuchsia-100 text-[10px] text-violet-600">✓</span>Bonus por rachas de aciertos</li></ul>
                  </section>
                  <section>
                    <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Salas abiertas de Trivia</h2>
                    <div className="mt-5 grid gap-x-6 gap-y-5 md:grid-cols-2">
                    {salas.map((s) => (
                      <Ticket key={s.codigo} {...s} irA={irA} abrirModal={abrirModal} />
                    ))}
            </div>
                  </section>
                </div>

                <div className="mt-12">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Otros juegos</h2>
                  <div className="mt-4 flex flex-wrap gap-2"><a onClick={() => irA("juego-futbol")} className="cursor-pointer flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-100"><span>⚽</span>Fútbol</a><a onClick={() => irA("juego-basquet")} className="cursor-pointer flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-100"><span>🏀</span>Básquet</a><a onClick={() => irA("juego-enigmas")} className="cursor-pointer flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-100"><span>🧩</span>Enigmas</a></div>
                </div>
              </main>
        </>
    )
}
