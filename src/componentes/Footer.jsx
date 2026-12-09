import { MiniMascota } from "./MiniMascota"

export function Footer(props){
    const {irA} = props
    return(
        <footer className="relative mt-auto border-t border-slate-200 bg-white">
            <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-[1fr_auto] lg:px-10">
              <div>
                <a onClick={() => irA("inicio")} className="cursor-pointer inline-flex items-center gap-2.5">
                  <MiniMascota />
                  <span className="text-xl font-black tracking-tight">Flow<span className="text-fuchsia-500">.</span></span>
                </a>
                <form onSubmit={(e) => { e.preventDefault(); irA("buscar") }} className="mt-6 flex max-w-md items-center gap-2 rounded-full border border-slate-200 bg-white p-1.5 pl-5 focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100">
                  <svg className="h-4 w-4 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.2-5.2M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Z" /></svg>
                  <input type="text" placeholder="Buscar sala por nombre o código…" className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none" />
                  <button type="submit" className="shrink-0 whitespace-nowrap rounded-full bg-violet-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-violet-500">Buscar sala</button>
                </form>
                <p className="mt-6 text-sm text-slate-400">Hecho por <span className="text-slate-600">Sergio</span> · <span className="text-slate-600">Didac</span> · <span className="text-slate-600">Víctor</span> · <a onClick={() => irA("indice")} className="cursor-pointer text-violet-600 hover:underline">Mapa del prototipo</a></p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Juegos</h4>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li><a onClick={() => irA("juego-futbol")} className="cursor-pointer flex items-center gap-2 text-slate-600 transition hover:text-slate-900"><span>⚽</span>Fútbol</a></li>
                  <li><a onClick={() => irA("juego-basquet")} className="cursor-pointer flex items-center gap-2 text-slate-600 transition hover:text-slate-900"><span>🏀</span>Básquet</a></li>
                  <li><a onClick={() => irA("juego-trivia")} className="cursor-pointer flex items-center gap-2 text-slate-600 transition hover:text-slate-900"><span>🧠</span>Trivia</a></li>
                  <li><a onClick={() => irA("juego-enigmas")} className="cursor-pointer flex items-center gap-2 text-slate-600 transition hover:text-slate-900"><span>🧩</span>Enigmas</a></li>
                </ul>
              </div>
            </div>
          </footer>
    )
}
