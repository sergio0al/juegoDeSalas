export function Notificaciones(props){
    const {irA, abrirModal} = props
    return(
        <>
            <main className="relative mx-auto w-full max-w-3xl px-6 py-12">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h1 className="text-4xl font-black tracking-tight">Notificaciones</h1>
                    <p className="mt-2 text-slate-500">Tienes <span className="font-semibold text-violet-600">3 nuevas</span>.</p>
                  </div>
                  <button type="button" className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium transition hover:bg-slate-100">Marcar todo como leído</button>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  <label className="cursor-pointer"><input type="radio" name="tipo" className="peer sr-only" defaultChecked /><span className="block rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-100 peer-checked:border-violet-600 peer-checked:bg-violet-600 peer-checked:font-semibold peer-checked:text-white">Todas</span></label><label className="cursor-pointer"><input type="radio" name="tipo" className="peer sr-only" /><span className="block rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-100 peer-checked:border-violet-600 peer-checked:bg-violet-600 peer-checked:font-semibold peer-checked:text-white">✉️ Invitaciones</span></label><label className="cursor-pointer"><input type="radio" name="tipo" className="peer sr-only" /><span className="block rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-100 peer-checked:border-violet-600 peer-checked:bg-violet-600 peer-checked:font-semibold peer-checked:text-white">🤝 Amistad</span></label><label className="cursor-pointer"><input type="radio" name="tipo" className="peer sr-only" /><span className="block rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-100 peer-checked:border-violet-600 peer-checked:bg-violet-600 peer-checked:font-semibold peer-checked:text-white">🏆 Logros</span></label>
                </div>

                <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur mt-6">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Hoy</h2>
                  <ul className="mt-4 space-y-2.5">
                    <li className="flex gap-4 rounded-2xl bg-slate-100 p-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-fuchsia-100 text-xl">✉️</span>
                      <div className="flex-1">
                        <p className="text-sm text-slate-900"><b>Didac</b> te ha invitado a la sala <b>Noche de trivia</b>.</p>
                        <p className="mt-0.5 text-xs text-slate-400">Hace 2 min</p><div className="mt-3 flex flex-wrap gap-2"><a className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100">Rechazar</a><a onClick={() => abrirModal("invitacion")} className="cursor-pointer rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-violet-500">Ver invitación</a></div>
                      </div>
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-fuchsia-500"></span>
                    </li>
                    <li className="flex gap-4 rounded-2xl bg-slate-100 p-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sky-100 text-xl">🤝</span>
                      <div className="flex-1">
                        <p className="text-sm text-slate-900"><b>Laura</b> te ha enviado una solicitud de amistad.</p>
                        <p className="mt-0.5 text-xs text-slate-400">Hace 1 h</p><div className="mt-3 flex flex-wrap gap-2"><a onClick={() => irA("amigos")} className="cursor-pointer rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100">Rechazar</a><a onClick={() => irA("amigos")} className="cursor-pointer rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-violet-500">Aceptar</a></div>
                      </div>
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-fuchsia-500"></span>
                    </li>
                    <li className="flex gap-4 rounded-2xl bg-slate-100 p-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-100 text-xl">👥</span>
                      <div className="flex-1">
                        <p className="text-sm text-slate-900">Tu sala <b>Fútbol de los jueves</b> está llena. ¡Ya podéis empezar!</p>
                        <p className="mt-0.5 text-xs text-slate-400">Hace 3 h</p><div className="mt-3 flex flex-wrap gap-2"><a onClick={() => irA("sala")} className="cursor-pointer rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-violet-500">Ir a la sala</a></div>
                      </div>
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-fuchsia-500"></span>
                    </li>
                  </ul>
                </section>

                <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur mt-6">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Esta semana</h2>
                  <ul className="mt-4 space-y-2.5">
                    <li className="flex gap-4 rounded-2xl bg-white p-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-100 text-xl">✅</span>
                      <div className="flex-1">
                        <p className="text-sm text-slate-500"><b>Víctor</b> ha aceptado tu solicitud de amistad.</p>
                        <p className="mt-0.5 text-xs text-slate-400">Ayer</p>
                      </div>
                      <span className="h-2.5 w-2.5 shrink-0"></span>
                    </li>
                    <li className="flex gap-4 rounded-2xl bg-white p-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-100 text-xl">🏆</span>
                      <div className="flex-1">
                        <p className="text-sm text-slate-500">¡Has subido al <b>nivel 12</b>! Sigue así.</p>
                        <p className="mt-0.5 text-xs text-slate-400">Hace 3 días</p>
                      </div>
                      <span className="h-2.5 w-2.5 shrink-0"></span>
                    </li>
                    <li className="flex gap-4 rounded-2xl bg-white p-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange-100 text-xl">🔥</span>
                      <div className="flex-1">
                        <p className="text-sm text-slate-500">Llevas una racha de <b>7 victorias</b>.</p>
                        <p className="mt-0.5 text-xs text-slate-400">Hace 4 días</p>
                      </div>
                      <span className="h-2.5 w-2.5 shrink-0"></span>
                    </li>
                  </ul>
                </section>
              </main>
        </>
    )
}
