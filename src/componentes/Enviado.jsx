import { Modal } from "./Modal"

export function Enviado(props){
    const {cerrar, irA} = props
    return(
        <Modal cerrar={cerrar}>
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-emerald-100 text-2xl ring-1 ring-emerald-200">📬</div>
            <h3 className="mt-5 text-xl font-bold">¡Revisa tu correo!</h3>
            <p className="mt-2 text-sm text-slate-500">Si existe una cuenta con ese correo, te hemos enviado un enlace para cambiar la contraseña.</p>
            <button onClick={() => irA("login")} className="mt-7 block w-full rounded-xl bg-violet-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-violet-500">Volver a iniciar sesión</button>
        </Modal>
    )
}
