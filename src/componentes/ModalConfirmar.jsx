import { Modal } from "./Modal"

export function ModalConfirmar(props){
    const {icono, titulo, texto, si, cerrar, aceptar} = props
    return(
        <Modal cerrar={cerrar}>
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-rose-100 text-2xl ring-1 ring-rose-200">{icono}</div>
            <h3 className="mt-5 text-xl font-bold">{titulo}</h3>
            <p className="mt-2 text-sm text-slate-500">{texto}</p>
            <div className="mt-7 grid grid-cols-2 gap-3">
                <button onClick={cerrar} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold transition hover:bg-slate-100">No</button>
                <button onClick={aceptar} className="rounded-xl bg-rose-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/30 transition hover:bg-rose-400">{si}</button>
            </div>
        </Modal>
    )
}
