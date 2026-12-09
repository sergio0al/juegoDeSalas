import { Mascota } from "../componentes/Mascota"
import { MiniMascota } from "../componentes/MiniMascota"

export function Registro(props){
    const {irA, abrirModal} = props
    return(
        <>
            <main className="relative flex min-h-screen flex-col-reverse lg:flex-row-reverse">
                {/* Formulario */}
                <section className="flex flex-1 items-center justify-center bg-white px-6 py-14 lg:px-16">
                  <div className="w-full max-w-sm">
                    <a onClick={() => irA("inicio")} className="cursor-pointer inline-flex items-center gap-2.5"><MiniMascota /><span className="text-xl font-black tracking-tight">Flow<span className="text-fuchsia-500">.</span></span></a>
                    <h1 className="mt-8 text-3xl font-black tracking-tight">Crea tu cuenta</h1>
                    <p className="mt-2 text-sm text-slate-500">Solo te llevará un minuto.</p>
                    <div className="mt-8"></div>
                    <a onClick={() => irA("inicio")} className="cursor-pointer flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"><svg className="h-5 w-5" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" /><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" /><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" /><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" /></svg> Registrarse con Google</a>
                    <div className="my-6 flex items-center gap-4"><span className="h-px flex-1 bg-slate-100"></span><span className="text-xs font-medium uppercase tracking-wider text-slate-400">o con tu correo</span><span className="h-px flex-1 bg-slate-100"></span></div>
                    <form onSubmit={(e) => { e.preventDefault(); irA("inicio") }} className="space-y-4">
                    <div>
                      <div className="mb-1.5 flex items-center justify-between">
                        <label htmlFor="r-usuario" className="block text-sm font-medium text-slate-700">Nombre de usuario</label>
                      </div>
                      <input id="r-usuario" type="text" placeholder="sergio" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100" />
                    </div>
                    <div>
                      <div className="mb-1.5 flex items-center justify-between">
                        <label htmlFor="r-correo" className="block text-sm font-medium text-slate-700">Correo electrónico</label>
                      </div>
                      <input id="r-correo" type="email" placeholder="tu@correo.com" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100" />
                    </div>
                      <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="mb-1.5 flex items-center justify-between">
                        <label htmlFor="r-pass" className="block text-sm font-medium text-slate-700">Contraseña</label>
                      </div>
                      <input id="r-pass" type="password" placeholder="••••••••" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100" />
                    </div>
                    <div>
                      <div className="mb-1.5 flex items-center justify-between">
                        <label htmlFor="r-pass2" className="block text-sm font-medium text-slate-700">Repetir</label>
                      </div>
                      <input id="r-pass2" type="password" placeholder="••••••••" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100" />
                    </div>
                      </div>
                      <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-500">
                        <input type="checkbox" className="mt-0.5 h-4 w-4 rounded accent-fuchsia-500" />
                        <span>Acepto las <a className="text-violet-600 hover:underline">normas de la comunidad</a> y la política de privacidad.</span>
                      </label>
                      <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-3.5 text-sm font-bold shadow-lg shadow-violet-600/30 transition hover:from-violet-500 hover:to-fuchsia-500 text-white">Crear cuenta</button>
                    </form>
                    <p className="mt-8 text-center text-sm text-slate-500">¿Ya tienes cuenta? <a onClick={() => irA("login")} className="cursor-pointer font-semibold text-violet-600 hover:underline">Inicia sesión</a></p>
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
