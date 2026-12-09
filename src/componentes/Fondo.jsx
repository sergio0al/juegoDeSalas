export function Fondo(){
    return(
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <div className="absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-violet-300/30 blur-3xl"></div>
            <div className="absolute -right-40 top-40 h-[28rem] w-[28rem] rounded-full bg-fuchsia-300/25 blur-3xl"></div>
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"></div>
        </div>
    )
}
