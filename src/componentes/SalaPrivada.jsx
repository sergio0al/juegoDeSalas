import { Modal } from "./Modal"

export function SalaPrivada(props){
    const {cerrar, irA} = props
    return(
        <Modal cerrar={cerrar}>
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-fuchsia-100 text-2xl ring-1 ring-fuchsia-200">🔒</div>
            <h3 className="mt-5 text-xl font-bold">Sala privada</h3>
            <p className="mt-2 text-sm text-slate-500">Introduce la contraseña que te ha pasado el anfitrión para entrar.</p>
            <form onSubmit={(e) => { e.preventDefault(); irA("sala") }} className="mt-6 text-left">
                <label htmlFor="pass-sala" className="mb-1.5 block text-sm font-medium text-slate-700">Contraseña</label>
                <input id="pass-sala" type="password" placeholder="••••••••" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100" />
                <div className="mt-6 grid grid-cols-2 gap-3">
                    <button type="button" onClick={cerrar} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold transition hover:bg-slate-100">Cancelar</button>
                    <button type="submit" className="rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:from-violet-500 hover:to-fuchsia-500">Entrar</button>
                </div>
            </form>
        </Modal>
    )
}
