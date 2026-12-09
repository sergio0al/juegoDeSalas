export function Mascota(props){
    const {triste} = props
    return(
        <div className="group mx-auto mt-8 flex w-fit flex-col items-center">
                  <div className="relative h-32 w-36 transition duration-300 group-hover:-translate-y-2">
                    {/* Antena */}
                    <div className="absolute left-1/2 -top-5 h-6 w-1 -translate-x-1/2 rounded-full bg-violet-300"></div>
                    <div className="absolute left-1/2 -top-8 h-4 w-4 -translate-x-1/2 rounded-full bg-amber-300 shadow-lg shadow-amber-300/60"></div>
                    {/* Cuerpo */}
                    <div className="absolute inset-0 rounded-[48%_48%_42%_42%] bg-gradient-to-br from-violet-400 via-violet-500 to-fuchsia-500 shadow-2xl shadow-fuchsia-500/40 ring-4 ring-white/10"></div>
                    {/* Brillo */}
                    <div className="absolute left-5 top-4 h-5 w-8 -rotate-12 rounded-full bg-white/25"></div>
                    {/* Ojos */}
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
                    {/* Mofletes */}
                    <div className="absolute left-4 top-[4.75rem] h-2.5 w-5 rounded-full bg-pink-300/70"></div>
                    <div className="absolute right-4 top-[4.75rem] h-2.5 w-5 rounded-full bg-pink-300/70"></div>
                    {/* Boca */}
                    <div className={"absolute left-1/2 top-[5.1rem] h-2.5 w-6 -translate-x-1/2  " + (triste ? "translate-y-1 rounded-t-full bg-slate-900" : "rounded-b-full bg-slate-900 transition-all duration-300 group-hover:h-4 group-hover:w-8")}></div>
                    {/* Brazos */}
                    <div className="absolute -left-3 top-16 h-8 w-4 rotate-[25deg] rounded-full bg-violet-500 transition duration-300 group-hover:-rotate-[35deg] group-hover:-translate-y-3"></div>
                    <div className="absolute -right-3 top-16 h-8 w-4 -rotate-[25deg] rounded-full bg-fuchsia-500"></div>
                  </div>
                  {/* Sombra */}
                  <div className="mt-3 h-3 w-24 rounded-full bg-black/40 blur-sm transition duration-300 group-hover:w-20 group-hover:opacity-60 text-white"></div>
                </div>
    )
}
