import { Ticket } from "./Ticket"

export function TicketAdmin(props){
    const {giro, abrirModal} = props
    return(
        <div className={"relative " + giro}>
            <Ticket {...props} admin />
            <a onClick={() => abrirModal("eliminar-sala")} className="absolute -left-3 -top-3 z-10 grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-rose-500 text-sm font-bold text-white shadow-lg ring-4 ring-white transition hover:scale-110 hover:bg-rose-400" aria-label="Eliminar sala">✕</a>
        </div>
    )
}
