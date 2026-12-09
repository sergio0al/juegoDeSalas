import { Mascota } from "../componentes/Mascota"
import { MiniMascota } from "../componentes/MiniMascota"

export function Recuperar(props){
    const {irA, abrirModal} = props
    return(
        <>
            <main className="relative flex min-h-screen flex-col-reverse lg:flex-row-reverse">
                {/* Formulario */}
                <section className="flex flex-1 items-center justify-center bg-white px-6 py-14 lg:px-16">
                  <div className="w-full max-w-sm">
                    <a onClick={() => irA("inicio")} className="cursor-pointer inline-flex items-center gap-2.5"><MiniMascota /><span className="text-xl font-black tracking-tight">Flow<span className="text-fuchsia-500">.</span></span></a>
                    <h1 className="mt-8 text-3xl font-black tracking-tight">Recupera tu contraseña</h1>
                    <p className="mt-2 text-sm text-slate-500">Escribe tu correo y te enviaremos un enlace para crear una nueva.</p>
                    <form onSubmit={(e) => { e.preventDefault(); abrirModal("enviado") }} className="mt-8 space-y-5">
                    <div>
                      <div className="mb-1.5 flex items-center justify-between">
                        <label htmlFor="rec-correo" className="block text-sm font-medium text-slate-700">Correo electrónico</label>
                      </div>
                      <input id="rec-correo" type="email" placeholder="tu@correo.com" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100" />
                    </div>
                      <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-3.5 text-sm font-bold shadow-lg shadow-violet-600/30 transition hover:from-violet-500 hover:to-fuchsia-500 text-white">Enviar enlace</button>
                    </form>
                    <p className="mt-8 text-center text-sm text-slate-500"><a onClick={() => irA("login")} className="cursor-pointer font-semibold text-violet-600 hover:underline">← Volver a iniciar sesión</a></p>
                  </div>
                </section>

                {/* Panel de marca */}
                <section className="relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-950 via-violet-900 to-fuchsia-800 px-6 py-14 text-center lg:flex-1 text-white">
                  <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-fuchsia-500/30 blur-3xl"></div>
                  <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-indigo-500/30 blur-3xl"></div>
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px]"></div>
                  <div className="relative">
        
                    <Mascota />
                    <h2 className="mt-4 text-6xl font-black tracking-tight lg:text-8xl">Flow<span className="text-fuchsia-300">.</span></h2>
                    <p className="mx-auto mt-4 max-w-sm text-white/70">Crea salas, invita a tus amigos y juega en segundos.</p>
                  </div>
                </section>
              </main>
        </>
    )
}
