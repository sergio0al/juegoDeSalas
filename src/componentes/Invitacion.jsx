import { useEffect } from "react"

export function Invitacion(props){
    const {cerrar, irA} = props

    // Se cierra sola a los 5 segundos
    useEffect(() => {
        const t = setTimeout(cerrar, 5000)
        return () => clearTimeout(t)
    }, [])

    return(
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/30 p-6 pt-24 backdrop-blur-sm">
            <a onClick={cerrar} className="absolute inset-0 cursor-default" aria-label="Cerrar"></a>
            <div className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/15">
                <div className="p-7 text-center">
                    <div className="relative mx-auto w-fit">
                        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-sky-300 to-indigo-500 text-lg font-bold text-slate-950">DI</span>
                        <span className="absolute -bottom-1 -right-1 grid h-7 w-7 place-items-center rounded-full bg-fuchsia-500 text-sm ring-4 ring-white">✉️</span>
                    </div>
                    <p className="mt-5 text-lg"><span className="font-bold">Didac</span> quiere que te unas</p>
                    <p className="mt-1 text-sm text-slate-500">a la sala <span className="font-semibold text-violet-600">Noche de trivia</span> · 5/8 jugadores</p>
                    <div className="mt-6 grid grid-cols-2 gap-3">
                        <button onClick={cerrar} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold transition hover:bg-slate-100">Rechazar</button>
                        <button onClick={() => irA("sala")} className="rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:from-violet-500 hover:to-fuchsia-500">Unirse</button>
                    </div>
                </div>
                <div className="flex items-center gap-3 border-t border-slate-200 px-7 py-3">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full animate-vaciar rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400"></div>
                    </div>
                    <span className="text-xs tabular-nums text-slate-400">5 s</span>
                </div>
            </div>
        </div>
    )
}
