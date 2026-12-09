export function EditarPerfil(props){
    const {irA, abrirModal} = props
    return(
        <>
            <main className="relative mx-auto w-full max-w-3xl px-6 py-12">
                <a onClick={() => irA("perfil")} className="cursor-pointer inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-slate-900">← Volver a mi perfil</a>
                <h1 className="mt-6 text-4xl font-black tracking-tight">Editar perfil</h1>

                <form onSubmit={(e) => { e.preventDefault(); irA("perfil") }} className="mt-8 space-y-6">
                  <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Avatar</h2>
                    <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row">
                      <span className="grid h-24 w-24 shrink-0 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-rose-500 text-2xl font-black text-slate-950 ring-8 ring-white/5">SA</span>
                      <div>
                        <p className="text-sm text-slate-500">Elige el color de tu avatar</p>
                        <div className="mt-3 flex flex-wrap gap-3"><label className="cursor-pointer"><input type="radio" name="color" className="peer sr-only" defaultChecked /><span className="block h-10 w-10 rounded-full bg-gradient-to-br from-amber-300 to-rose-500 ring-offset-4 ring-offset-white transition hover:scale-110 peer-checked:ring-2 peer-checked:ring-white"></span></label><label className="cursor-pointer"><input type="radio" name="color" className="peer sr-only" /><span className="block h-10 w-10 rounded-full bg-gradient-to-br from-sky-300 to-indigo-500 ring-offset-4 ring-offset-white transition hover:scale-110 peer-checked:ring-2 peer-checked:ring-white"></span></label><label className="cursor-pointer"><input type="radio" name="color" className="peer sr-only" /><span className="block h-10 w-10 rounded-full bg-gradient-to-br from-emerald-300 to-teal-500 ring-offset-4 ring-offset-white transition hover:scale-110 peer-checked:ring-2 peer-checked:ring-white"></span></label><label className="cursor-pointer"><input type="radio" name="color" className="peer sr-only" /><span className="block h-10 w-10 rounded-full bg-gradient-to-br from-fuchsia-300 to-violet-500 ring-offset-4 ring-offset-white transition hover:scale-110 peer-checked:ring-2 peer-checked:ring-white"></span></label><label className="cursor-pointer"><input type="radio" name="color" className="peer sr-only" /><span className="block h-10 w-10 rounded-full bg-gradient-to-br from-lime-300 to-green-600 ring-offset-4 ring-offset-white transition hover:scale-110 peer-checked:ring-2 peer-checked:ring-white"></span></label></div>
                      </div>
                    </div>
                  </section>

                  <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur space-y-5">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Datos</h2>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div><label htmlFor="e-nombre" className="mb-1.5 block text-sm font-medium text-slate-700">Nombre</label><input id="e-nombre" type="text" defaultValue="Sergio" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100" /></div>
                      <div><label htmlFor="e-user" className="mb-1.5 block text-sm font-medium text-slate-700">Usuario</label><input id="e-user" type="text" defaultValue="@sergio" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100" /></div>
                    </div>
                    <div><label htmlFor="e-correo" className="mb-1.5 block text-sm font-medium text-slate-700">Correo</label><input id="e-correo" type="email" defaultValue="sergio@correo.com" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100" /></div>
                    <div><label htmlFor="e-bio" className="mb-1.5 block text-sm font-medium text-slate-700">Sobre mí</label><textarea id="e-bio" rows="3" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100 resize-none" defaultValue="Fan de la trivia y del fútbol los jueves ⚽" /></div>
                  </section>

                  <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur space-y-5">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Cambiar contraseña</h2>
                    <div><label htmlFor="e-p1" className="mb-1.5 block text-sm font-medium text-slate-700">Contraseña actual</label><input id="e-p1" type="password" placeholder="••••••••" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100" /></div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div><label htmlFor="e-p2" className="mb-1.5 block text-sm font-medium text-slate-700">Nueva contraseña</label><input id="e-p2" type="password" placeholder="••••••••" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100" /></div>
                      <div><label htmlFor="e-p3" className="mb-1.5 block text-sm font-medium text-slate-700">Repetir nueva</label><input id="e-p3" type="password" placeholder="••••••••" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100" /></div>
                    </div>
                  </section>

                  <section className="rounded-3xl border border-rose-200 bg-rose-500/5 p-6">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">Zona peligrosa</h2>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                      <p className="text-sm text-slate-500">Eliminar tu cuenta borra tu perfil, tus amigos y tus salas para siempre.</p>
                      <a onClick={() => abrirModal("eliminar-cuenta")} className="cursor-pointer rounded-xl border border-rose-200 bg-rose-100 px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-100">Eliminar cuenta</a>
                    </div>
                  </section>

                  <div className="flex justify-end gap-3">
                    <a onClick={() => irA("perfil")} className="cursor-pointer flex items-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold transition hover:bg-slate-100">Cancelar</a>
                    <button type="submit" className="rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 text-sm font-semibold shadow-lg shadow-violet-600/30 transition hover:from-violet-500 hover:to-fuchsia-500 text-white">Guardar cambios</button>
                  </div>
                </form>
              </main>
        </>
    )
}
