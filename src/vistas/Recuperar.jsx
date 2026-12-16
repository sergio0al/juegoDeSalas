import { Link } from "react-router-dom"

export function Recuperar(){
    return(
        <div id="recuperar" className="relative isolate flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 antialiased">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-violet-300/30 blur-3xl"></div>
              <div className="absolute -right-40 top-40 h-[28rem] w-[28rem] rounded-full bg-fuchsia-300/25 blur-3xl"></div>
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"></div>
            </div>
            <main className="relative flex min-h-screen flex-col-reverse lg:flex-row-reverse">
              <section className="flex flex-1 items-center justify-center bg-white px-6 py-14 lg:px-16">
                <div className="w-full max-w-sm">
                  <Link to="/inicio" className="inline-flex items-center gap-2.5"><span className="relative mt-1.5 block h-9 w-10 shrink-0">
                      <span className="absolute -top-1.5 left-1/2 h-2 w-0.5 -translate-x-1/2 rounded-full bg-violet-300"></span>
                      <span className="absolute -top-2.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-amber-300"></span>
                      <span className="absolute inset-0 rounded-[48%_48%_42%_42%] bg-gradient-to-br from-violet-400 via-violet-500 to-fuchsia-500 shadow-lg shadow-fuchsia-500/30"></span>
                      <span className="absolute inset-x-0 top-2.5 flex justify-center gap-1">
                        <span className="grid h-3.5 w-3 place-items-center rounded-full bg-white"><span className="h-1.5 w-1.5 translate-y-px rounded-full bg-slate-900"></span></span>
                        <span className="grid h-3.5 w-3 place-items-center rounded-full bg-white"><span className="h-1.5 w-1.5 translate-y-px rounded-full bg-slate-900"></span></span>
                      </span>
                      <span className="absolute left-1/2 top-[1.5rem] h-1 w-2.5 -translate-x-1/2 rounded-b-full bg-slate-900"></span>
                    </span><span className="text-xl font-black tracking-tight">Flow<span className="text-fuchsia-500">.</span></span></Link>
                  <h1 className="mt-8 text-3xl font-black tracking-tight">Recupera tu contraseña</h1>
                  <p className="mt-2 text-sm text-slate-500">Escribe tu correo y te enviaremos un enlace para crear una nueva.</p>
                  <form className="mt-8 space-y-5">
                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label htmlFor="rec-correo" className="block text-sm font-medium text-slate-700">Correo electrónico</label>
                    </div>
                    <input id="rec-correo" type="email" placeholder="tu@correo.com" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100" />
                  </div>
                    <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-3.5 text-sm font-bold shadow-lg shadow-violet-600/30 transition hover:from-violet-500 hover:to-fuchsia-500 text-white">Enviar enlace</button>
                  </form>
                  <p className="mt-8 text-center text-sm text-slate-500"><Link to="/login" className="font-semibold text-violet-600 hover:underline">← Volver a iniciar sesión</Link></p>
                </div>
              </section>
              <section className="relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-950 via-violet-900 to-fuchsia-800 px-6 py-14 text-center lg:flex-1 text-white">
                <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-fuchsia-500/30 blur-3xl"></div>
                <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-indigo-500/30 blur-3xl"></div>
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px]"></div>
                <div className="relative">
                  <div className="group mx-auto mt-8 flex w-fit flex-col items-center">
                    <div className="relative h-32 w-36 transition duration-300 group-hover:-translate-y-2">
                      <div className="absolute left-1/2 -top-5 h-6 w-1 -translate-x-1/2 rounded-full bg-violet-300"></div>
                      <div className="absolute left-1/2 -top-8 h-4 w-4 -translate-x-1/2 rounded-full bg-amber-300 shadow-lg shadow-amber-300/60"></div>
                      <div className="absolute inset-0 rounded-[48%_48%_42%_42%] bg-gradient-to-br from-violet-400 via-violet-500 to-fuchsia-500 shadow-2xl shadow-fuchsia-500/40 ring-4 ring-white/10"></div>
                      <div className="absolute left-5 top-4 h-5 w-8 -rotate-12 rounded-full bg-white/25"></div>
                      <div className="absolute inset-x-0 top-9 flex justify-center gap-4">
                        <div className="grid h-11 w-9 place-items-center rounded-full bg-white">
                          <div className="relative h-5 w-5 translate-y-1 rounded-full bg-slate-900">
                            <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-white"></span>
                          </div>
                        </div>
                        <div className="grid h-11 w-9 place-items-center rounded-full bg-white">
                          <div className="relative h-5 w-5 translate-y-1 rounded-full bg-slate-900">
                            <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-white"></span>
                          </div>
                        </div>
                      </div>
                      <div className="absolute left-4 top-[4.75rem] h-2.5 w-5 rounded-full bg-pink-300/70"></div>
                      <div className="absolute right-4 top-[4.75rem] h-2.5 w-5 rounded-full bg-pink-300/70"></div>
                      <div className="absolute left-1/2 top-[5.1rem] h-2.5 w-6 -translate-x-1/2 rounded-b-full bg-slate-900 transition-all duration-300 group-hover:h-4 group-hover:w-8"></div>
                      <div className="absolute -left-3 top-16 h-8 w-4 rotate-[25deg] rounded-full bg-violet-500 transition duration-300 group-hover:-rotate-[35deg] group-hover:-translate-y-3"></div>
                      <div className="absolute -right-3 top-16 h-8 w-4 -rotate-[25deg] rounded-full bg-fuchsia-500"></div>
                    </div>
                    <div className="mt-3 h-3 w-24 rounded-full bg-black/40 blur-sm transition duration-300 group-hover:w-20 group-hover:opacity-60"></div>
                  </div>
                  <h2 className="mt-4 text-6xl font-black tracking-tight lg:text-8xl">Flow<span className="text-fuchsia-300">.</span></h2>
                  <p className="mx-auto mt-4 max-w-sm text-white/70">Crea salas, invita a tus amigos y juega en segundos.</p>
                </div>
              </section>
            </main>
        </div>
    )
}
