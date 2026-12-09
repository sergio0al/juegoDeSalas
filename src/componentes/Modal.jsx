export function Modal(props){
    const {cerrar, children} = props
    return(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-6 backdrop-blur-sm">
            <a onClick={cerrar} className="absolute inset-0 cursor-default" aria-label="Cerrar"></a>
            <div className="relative w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-2xl shadow-slate-900/15">
                {children}
            </div>
        </div>
    )
}
