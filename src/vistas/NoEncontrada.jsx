import { Link } from "react-router-dom"

export function NoEncontrada(){
    return(
        <div id="no-encontrada" className="relative isolate flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 antialiased">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-violet-300/30 blur-3xl"></div>
              <div className="absolute -right-40 top-40 h-[28rem] w-[28rem] rounded-full bg-fuchsia-300/25 blur-3xl"></div>
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"></div>
            </div>
            <main className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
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
                      <div className="absolute left-1/2 top-[5.1rem] h-2.5 w-6 -translate-x-1/2 translate-y-1 rounded-t-full bg-slate-900"></div>
                      <div className="absolute -left-3 top-16 h-8 w-4 rotate-[25deg] rounded-full bg-violet-500 transition duration-300 group-hover:-rotate-[35deg] group-hover:-translate-y-3"></div>
                      <div className="absolute -right-3 top-16 h-8 w-4 -rotate-[25deg] rounded-full bg-fuchsia-500"></div>
                    </div>
                    <div className="mt-3 h-3 w-24 rounded-full bg-black/40 blur-sm transition duration-300 group-hover:w-20 group-hover:opacity-60 text-white"></div>
                  </div>
              <p className="mt-8 bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-8xl font-black tracking-tight text-transparent">404</p>
              <h1 className="mt-2 text-3xl font-black tracking-tight">Esta sala no existe</h1>
              <p className="mt-3 max-w-md text-slate-500">Puede que el enlace esté mal escrito o que el anfitrión haya cerrado la sala.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link to="/inicio" className="rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-4 font-bold shadow-xl shadow-violet-600/40 ring-1 ring-white/20 transition hover:scale-105 text-white">Volver al inicio</Link>
                <Link to="/buscar" className="rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-semibold transition hover:bg-slate-100">Buscar otra sala</Link>
              </div>
            </main>
        </div>
    )
}
