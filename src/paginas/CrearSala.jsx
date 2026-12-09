export function CrearSala(props){
    const {irA, abrirModal} = props
    return(
        <>
            <main className="relative mx-auto w-full max-w-5xl px-6 py-12">
                <a onClick={() => irA("inicio")} className="cursor-pointer inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-slate-900">← Volver al inicio</a>
                <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">Crear <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">sala</span></h1>
                <p className="mt-2 text-slate-500">Configura tu sala e invita a tus amigos.</p>

                <form onSubmit={(e) => { e.preventDefault(); irA("sala") }} className="group mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
                  {/* Configuración */}
                  <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur space-y-6">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Configuración</h2>

                    <div>
                      <label htmlFor="nombre" className="mb-1.5 block text-sm font-medium text-slate-700">Nombre de la sala</label>
                      <input id="nombre" type="text" placeholder="Ej. Noche de trivia" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100" />
                    </div>

                    <div>
                      <span className="mb-1.5 block text-sm font-medium text-slate-700">Privacidad</span>
                      <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5">
                        <label className="cursor-pointer">
                          <input type="radio" name="privacidad" className="peer sr-only" defaultChecked />
                          <span className="flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-slate-500 transition peer-checked:bg-violet-600 peer-checked:text-white">🌍 Pública</span>
                        </label>
                        <label className="cursor-pointer">
                          <input id="privada" type="radio" name="privacidad" className="peer sr-only" />
                          <span className="flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-slate-500 transition peer-checked:bg-violet-600 peer-checked:text-white">🔒 Privada</span>
                        </label>
                      </div>
                    </div>

                    <div className="pointer-events-none opacity-40 transition group-has-[#privada:checked]:pointer-events-auto group-has-[#privada:checked]:opacity-100">
                      <label htmlFor="pass" className="mb-1.5 block text-sm font-medium text-slate-700">Contraseña <span className="text-slate-400">(solo salas privadas)</span></label>
                      <input id="pass" type="password" placeholder="••••••••" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="max" className="mb-1.5 block text-sm font-medium text-slate-700">Jugadores máx.</label>
                        <select id="max" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100" defaultValue="8">
                          <option className="bg-white">4</option><option className="bg-white">8</option><option className="bg-white">12</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="juego" className="mb-1.5 block text-sm font-medium text-slate-700">Juego</label>
                        <select id="juego" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100">
                          <option className="bg-white">⚽ Fútbol</option><option className="bg-white">🏀 Básquet</option><option className="bg-white">🧠 Trivia</option><option className="bg-white">🧩 Enigmas</option>
                        </select>
                      </div>
                    </div>
                  </section>

                  {/* Amigos */}
                  <section className="rounded-3xl border border-slate-200 bg-white p-6 backdrop-blur">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Amigos</h2>
                      <span className="text-xs text-slate-400">1 dentro · 1 pendiente</span>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                        <li className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
                          <span className="grid h-10 w-10 text-xs shrink-0 place-items-center rounded-xl bg-gradient-to-br from-fuchsia-300 to-violet-500 font-bold text-slate-950">RO</span>
                          <span className="flex-1"><span className="block font-medium">Robert</span><span className="block text-xs text-slate-400">Sin invitar</span></span>
                          <button type="button" className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-violet-500">Invitar</button>
                        </li>
                        <li className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
                          <span className="grid h-10 w-10 text-xs shrink-0 place-items-center rounded-xl bg-gradient-to-br from-amber-300 to-orange-500 font-bold text-slate-950">VI</span>
                          <span className="flex-1"><span className="block font-medium">Víctor</span><span className="block text-xs text-amber-600">Invitación enviada</span></span>
                          <button type="button" className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100">Cancelar invitación</button>
                        </li>
                        <li className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
                          <span className="grid h-10 w-10 text-xs shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-300 to-indigo-500 font-bold text-slate-950">DI</span>
                          <span className="flex-1"><span className="block font-medium">Didac</span><span className="block text-xs text-emerald-600">Ya está en la sala</span></span>
                          <button type="button" className="rounded-lg border border-rose-200 bg-rose-100 px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-100">Eliminar</button>
                        </li>
                        <li className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
                          <span className="grid h-10 w-10 text-xs shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-300 to-teal-500 font-bold text-slate-950">MA</span>
                          <span className="flex-1"><span className="block font-medium">María</span><span className="block text-xs text-slate-400">Sin invitar</span></span>
                          <button type="button" className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-violet-500">Invitar</button>
                        </li>
                    </ul>
                  </section>

                  <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row lg:col-span-2">
                    <a onClick={() => irA("inicio")} className="cursor-pointer flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-center text-sm font-semibold transition hover:bg-slate-100">Cancelar</a>
                    <button type="submit" className="rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-10 py-4 text-lg font-bold shadow-xl shadow-violet-600/40 ring-1 ring-white/20 transition hover:scale-105 hover:from-violet-500 hover:to-fuchsia-500 text-white">Crear sala</button>
                  </div>
                </form>
              </main>
        </>
    )
}
