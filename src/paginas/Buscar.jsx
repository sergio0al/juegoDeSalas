import { Ticket } from "../componentes/Ticket"

const salas = [
  { nombre: "Noche de trivia", jugadores: 5, emoji: "🧠", juego: "Trivia (Español)", codigo: "A7F3", color: "fuchsia", giro: "-rotate-1" },
  { nombre: "Trivia de cine", jugadores: 3, emoji: "🧠", juego: "Trivia (Español)", codigo: "CINE", color: "fuchsia", giro: "rotate-1" },
  { nombre: "Chez Lucía", jugadores: 12, emoji: "🧠", juego: "Trivia (Español)", codigo: "LUCI", color: "fuchsia", giro: "rotate-[0.5deg]", privada: true },
  { nombre: "Trivia nocturna", jugadores: 7, emoji: "🧠", juego: "Trivia (English)", codigo: "NITE", color: "fuchsia", giro: "-rotate-[0.6deg]" },
]

export function Buscar(props){
    const {irA, abrirModal} = props
    return(
        <>
            <main className="relative mx-auto w-full max-w-7xl px-6 py-12 lg:px-10">
                <a onClick={() => irA("inicio")} className="cursor-pointer inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-slate-900">← Volver al inicio</a>
    
                <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">Buscar <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">sala</span></h1>
                <p className="mt-2 text-slate-500">Encuentra una partida por nombre, código o juego.</p>

                <form onSubmit={(e) => { e.preventDefault(); irA("buscar") }} className="mt-8 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 pl-5 focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100">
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
                    {salas.map((s) => (
                      <Ticket key={s.codigo} {...s} irA={irA} abrirModal={abrirModal} />
                    ))}
            <a onClick={() => irA("crear-sala")} className="cursor-pointer relative flex min-h-[6.5rem] items-center justify-center gap-3 rounded-md border-2 border-dashed border-slate-300 text-slate-500 transition hover:border-violet-300 hover:text-violet-700">
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-current text-xl">+</span>
                    <span className="text-sm font-semibold">¿No la encuentras? Créala tú</span>
                  </a>
                </div>
              </main>
        </>
    )
}
