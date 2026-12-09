export function Amigos(props){
    const {irA, abrirModal} = props
    return(
        <>
            <main className="relative mx-auto w-full max-w-3xl px-6 py-12">
                <a onClick={() => irA("perfil")} className="cursor-pointer inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-slate-900">← Volver a mi perfil</a>
                <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">Añadir <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">amigos</span></h1>
                <p className="mt-2 text-slate-500">Busca a gente por su nombre de usuario y gestiona tus solicitudes.</p>

                <form onSubmit={(e) => e.preventDefault()} className="mt-8 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 pl-5 focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100">
                  <span className="text-slate-400">@</span>
                  <input type="text" placeholder="nombre de usuario" className="w-full bg-transparent py-2 text-slate-900 placeholder-slate-400 focus:outline-none" />
                  <button type="submit" className="shrink-0 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3 text-sm font-bold text-white">Enviar solicitud</button>
                </form>

                <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur mt-8">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Solicitudes recibidas</h2>
                    <span className="rounded-full bg-fuchsia-500 px-2 py-0.5 text-[11px] font-bold">2</span>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                      <li className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
                        <span className="grid h-11 w-11 text-sm shrink-0 place-items-center rounded-xl bg-gradient-to-br from-rose-300 to-pink-500 font-bold text-slate-950">LA</span>
                        <span className="flex-1"><span className="block font-semibold">Laura</span><span className="block text-xs text-slate-500">@laura · 3 amigos en común</span></span>
                        <span className="flex gap-2"><button type="button" className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100">Rechazar</button><button type="button" className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-violet-500">Aceptar</button></span>
                      </li>
                      <li className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
                        <span className="grid h-11 w-11 text-sm shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-blue-500 font-bold text-slate-950">JO</span>
                        <span className="flex-1"><span className="block font-semibold">Jordi</span><span className="block text-xs text-slate-500">@jordi · 1 amigo en común</span></span>
                        <span className="flex gap-2"><button type="button" className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100">Rechazar</button><button type="button" className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-violet-500">Aceptar</button></span>
                      </li>
                  </ul>
                </section>

                <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur mt-6">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Solicitudes enviadas</h2>
                  <ul className="mt-5 space-y-2.5">
                      <li className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
                        <span className="grid h-11 w-11 text-sm shrink-0 place-items-center rounded-xl bg-gradient-to-br from-lime-300 to-emerald-500 font-bold text-slate-950">AN</span>
                        <span className="flex-1"><span className="block font-semibold">Andrea</span><span className="block text-xs text-slate-500">Enviada hace 2 días</span></span>
                        <span className="flex gap-2"><button type="button" className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100">Cancelar</button></span>
                      </li>
                  </ul>
                </section>

                <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur mt-6">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Sugerencias</h2>
                  <ul className="mt-5 space-y-2.5">
                      <li className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
                        <span className="grid h-11 w-11 text-sm shrink-0 place-items-center rounded-xl bg-gradient-to-br from-fuchsia-300 to-purple-500 font-bold text-slate-950">LU</span>
                        <span className="flex-1"><span className="block font-semibold">Lucía</span><span className="block text-xs text-slate-500">Jugasteis juntos en «Noche de trivia»</span></span>
                        <span className="flex gap-2"><button type="button" className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-violet-500">+ Añadir</button></span>
                      </li>
                      <li className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
                        <span className="grid h-11 w-11 text-sm shrink-0 place-items-center rounded-xl bg-gradient-to-br from-orange-300 to-red-500 font-bold text-slate-950">MA</span>
                        <span className="flex-1"><span className="block font-semibold">Marcos</span><span className="block text-xs text-slate-500">Amigo de Didac</span></span>
                        <span className="flex gap-2"><button type="button" className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-violet-500">+ Añadir</button></span>
                      </li>
                      <li className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
                        <span className="grid h-11 w-11 text-sm shrink-0 place-items-center rounded-xl bg-gradient-to-br from-teal-300 to-sky-500 font-bold text-slate-950">IR</span>
                        <span className="flex-1"><span className="block font-semibold">Irene</span><span className="block text-xs text-slate-500">Amiga de Robert y María</span></span>
                        <span className="flex gap-2"><button type="button" className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-violet-500">+ Añadir</button></span>
                      </li>
                  </ul>
                </section>
              </main>
        </>
    )
}
