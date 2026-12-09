export function Ajustes(props){
    const {irA, abrirModal} = props
    return(
        <>
            <main className="relative mx-auto w-full max-w-2xl px-6 py-12">
                <h1 className="text-4xl font-black tracking-tight">Ajustes</h1>
                <p className="mt-2 text-slate-500">Decide quién puede contactarte y cómo suena Flow.</p>

                <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur mt-8">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Privacidad</h2>
                  <div className="mt-5 space-y-2.5">
                    <label className="flex cursor-pointer items-center justify-between gap-6 rounded-2xl bg-slate-50 p-4 transition hover:bg-slate-100">
                      <span>
                        <span className="block font-medium">No recibir invitaciones</span>
                        <span className="block text-sm text-slate-500">Nadie podrá invitarte a sus salas.</span>
                      </span>
                      <input type="checkbox" className="peer sr-only" />
                      <span className="relative h-7 w-12 shrink-0 rounded-full bg-slate-200 transition after:absolute after:left-1 after:top-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:bg-fuchsia-500 peer-checked:after:translate-x-5 peer-focus-visible:ring-4 peer-focus-visible:ring-fuchsia-500/30"></span>
                    </label>
                    <label className="flex cursor-pointer items-center justify-between gap-6 rounded-2xl bg-slate-50 p-4 transition hover:bg-slate-100">
                      <span>
                        <span className="block font-medium">No recibir solicitudes de amistad</span>
                        <span className="block text-sm text-slate-500">Ocultaremos tu perfil en las búsquedas.</span>
                      </span>
                      <input type="checkbox" className="peer sr-only" defaultChecked />
                      <span className="relative h-7 w-12 shrink-0 rounded-full bg-slate-200 transition after:absolute after:left-1 after:top-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:bg-fuchsia-500 peer-checked:after:translate-x-5 peer-focus-visible:ring-4 peer-focus-visible:ring-fuchsia-500/30"></span>
                    </label>
                  </div>
                </section>

                <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur mt-6">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Sonido</h2>
                  <div className="mt-5 space-y-2.5">
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 font-medium"><span>🎵</span>Música</span>
                        <span className="text-sm tabular-nums text-slate-500">70%</span>
                      </div>
                      <div className="mt-3 flex items-center gap-3">
                        <svg className="h-5 w-5 shrink-0 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19.1 5.6a9.75 9.75 0 0 1 0 12.8M16.5 8.2a5.25 5.25 0 0 1 0 7.6M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.5a1.5 1.5 0 0 1-1.5-1.5v-4.5a1.5 1.5 0 0 1 1.5-1.5h2.25Z" /></svg>
                        <input type="range" min="0" max="100" defaultValue="70" className="h-2 w-full cursor-pointer accent-fuchsia-500" />
                      </div>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 font-medium"><span>💥</span>Efectos</span>
                        <span className="text-sm tabular-nums text-slate-500">45%</span>
                      </div>
                      <div className="mt-3 flex items-center gap-3">
                        <svg className="h-5 w-5 shrink-0 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19.1 5.6a9.75 9.75 0 0 1 0 12.8M16.5 8.2a5.25 5.25 0 0 1 0 7.6M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.5a1.5 1.5 0 0 1-1.5-1.5v-4.5a1.5 1.5 0 0 1 1.5-1.5h2.25Z" /></svg>
                        <input type="range" min="0" max="100" defaultValue="45" className="h-2 w-full cursor-pointer accent-fuchsia-500" />
                      </div>
                    </div>
                  </div>
                </section>

                <div className="mt-8 flex justify-end gap-3">
                  <a onClick={() => irA("inicio")} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold transition hover:bg-slate-100">Cancelar</a>
                  <button type="button" className="rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 text-sm font-semibold shadow-lg shadow-violet-600/30 transition hover:from-violet-500 hover:to-fuchsia-500 text-white">Guardar cambios</button>
                </div>
              </main>
        </>
    )
}
