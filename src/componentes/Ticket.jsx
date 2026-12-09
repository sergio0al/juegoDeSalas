// Las clases de color se escriben completas para que Tailwind las encuentre
export const colores = {
    violet:  { fondo: "bg-violet-200",  borde: "border-violet-300",  linea: "border-violet-400/60",  talon: "bg-violet-300/60",  bola: "bg-violet-300",  codigo: "text-violet-900/40" },
    amber:   { fondo: "bg-amber-200",   borde: "border-amber-300",   linea: "border-amber-400/60",   talon: "bg-amber-300/60",   bola: "bg-amber-300",   codigo: "text-amber-900/40" },
    fuchsia: { fondo: "bg-fuchsia-200", borde: "border-fuchsia-300", linea: "border-fuchsia-400/60", talon: "bg-fuchsia-300/60", bola: "bg-fuchsia-300", codigo: "text-fuchsia-900/40" },
    orange:  { fondo: "bg-orange-200",  borde: "border-orange-300",  linea: "border-orange-400/60",  talon: "bg-orange-300/60",  bola: "bg-orange-300",  codigo: "text-orange-900/40" },
    sky:     { fondo: "bg-sky-200",     borde: "border-sky-300",     linea: "border-sky-400/60",     talon: "bg-sky-300/60",     bola: "bg-sky-300",     codigo: "text-sky-900/40" },
    emerald: { fondo: "bg-emerald-200", borde: "border-emerald-300", linea: "border-emerald-400/60", talon: "bg-emerald-300/60", bola: "bg-emerald-300", codigo: "text-emerald-900/40" },
    rose:    { fondo: "bg-rose-200",    borde: "border-rose-300",    linea: "border-rose-400/60",    talon: "bg-rose-300/60",    bola: "bg-rose-300",    codigo: "text-rose-900/40" },
    lime:    { fondo: "bg-lime-200",    borde: "border-lime-300",    linea: "border-lime-400/60",    talon: "bg-lime-300/60",    bola: "bg-lime-300",    codigo: "text-lime-900/40" },
}

export function Ticket(props){
    const {nombre, jugadores, emoji, juego, codigo, color, giro, privada, admin, irA, abrirModal} = props
    const c = colores[color]
    function entrar(){
        if (admin) irA("crear-sala")
        else if (privada) abrirModal("sala-privada")
        else irA("sala")
    }
    return(
        <a onClick={entrar} className={"group relative flex cursor-pointer border text-slate-800 shadow-lg shadow-slate-900/10 transition duration-200 " + c.borde + " " + c.fondo + (admin ? " hover:scale-[1.02]" : " hover:z-10 hover:rotate-0 hover:scale-[1.03] " + giro)}>
            <div className="flex-1 p-2">
                <div className={"h-full rounded-md border-2 border-dashed px-4 py-3 " + c.linea}>
                    <div className="flex items-center gap-2">
                        <h3 className="truncate text-lg font-bold">{nombre}</h3>
                        <span className={"grid h-6 min-w-6 shrink-0 place-items-center rounded-full px-2 text-xs font-bold " + c.bola}>{jugadores}</span>
                        {privada && <span className="ml-auto text-sm">🔒</span>}
                        {admin && <span className="ml-auto rounded bg-slate-900 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">Admin</span>}
                    </div>
                    <p className="mt-1 flex items-center gap-2 text-sm text-slate-700"><span>{emoji}</span>{juego}</p>
                </div>
            </div>
            <div className={"relative flex w-14 shrink-0 items-center justify-center border-l-2 border-dashed " + c.linea + " " + c.talon}>
                <span className={"rotate-180 font-mono text-lg font-black tracking-widest [writing-mode:vertical-rl] " + c.codigo}>{codigo}</span>
            </div>
            <span className={"absolute -right-px top-1/2 h-9 w-[1.125rem] -translate-y-1/2 rounded-l-full border border-r-0 bg-slate-50 " + c.borde}></span>
        </a>
    )
}
