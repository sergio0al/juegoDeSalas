import { Mascota } from "../componentes/Mascota"

export function NoEncontrada(props){
    const {irA, abrirModal} = props
    return(
        <>
            <main className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
    
                    <Mascota triste />
                <p className="mt-8 bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-8xl font-black tracking-tight text-transparent">404</p>
                <h1 className="mt-2 text-3xl font-black tracking-tight">Esta sala no existe</h1>
                <p className="mt-3 max-w-md text-slate-500">Puede que el enlace esté mal escrito o que el anfitrión haya cerrado la sala.</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <a onClick={() => irA("inicio")} className="cursor-pointer rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-4 font-bold shadow-xl shadow-violet-600/40 ring-1 ring-white/20 transition hover:scale-105 text-white">Volver al inicio</a>
                  <a onClick={() => irA("buscar")} className="cursor-pointer rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-semibold transition hover:bg-slate-100">Buscar otra sala</a>
                </div>
              </main>
        </>
    )
}
