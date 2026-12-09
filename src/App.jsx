import { useState } from "react"
import { Fondo } from "./componentes/Fondo"
import { Header } from "./componentes/Header"
import { Footer } from "./componentes/Footer"
import { Invitacion } from "./componentes/Invitacion"
import { SalaPrivada } from "./componentes/SalaPrivada"
import { Enviado } from "./componentes/Enviado"
import { ModalConfirmar } from "./componentes/ModalConfirmar"
import { Indice } from "./paginas/Indice"
import { Inicio } from "./paginas/Inicio"
import { Login } from "./paginas/Login"
import { Registro } from "./paginas/Registro"
import { Recuperar } from "./paginas/Recuperar"
import { Buscar } from "./paginas/Buscar"
import { JuegoFutbol } from "./paginas/JuegoFutbol"
import { JuegoBasquet } from "./paginas/JuegoBasquet"
import { JuegoTrivia } from "./paginas/JuegoTrivia"
import { JuegoEnigmas } from "./paginas/JuegoEnigmas"
import { CrearSala } from "./paginas/CrearSala"
import { Sala } from "./paginas/Sala"
import { Partida } from "./paginas/Partida"
import { Perfil } from "./paginas/Perfil"
import { EditarPerfil } from "./paginas/EditarPerfil"
import { Amigos } from "./paginas/Amigos"
import { Notificaciones } from "./paginas/Notificaciones"
import { Ajustes } from "./paginas/Ajustes"
import { NoEncontrada } from "./paginas/NoEncontrada"

const paginas = {
    "indice": Indice,
    "inicio": Inicio,
    "login": Login,
    "registro": Registro,
    "recuperar": Recuperar,
    "buscar": Buscar,
    "juego-futbol": JuegoFutbol,
    "juego-basquet": JuegoBasquet,
    "juego-trivia": JuegoTrivia,
    "juego-enigmas": JuegoEnigmas,
    "crear-sala": CrearSala,
    "sala": Sala,
    "partida": Partida,
    "perfil": Perfil,
    "editar-perfil": EditarPerfil,
    "amigos": Amigos,
    "notificaciones": Notificaciones,
    "ajustes": Ajustes,
    "noEncontrada": NoEncontrada,
}

// Páginas que van sin la barra de arriba ni el pie
const sinMarco = ["indice", "login", "registro", "recuperar", "noEncontrada"]

export default function App(){
    const [pagina, setPagina] = useState("indice")
    const [modal, setModal] = useState(null)
    const [amigo, setAmigo] = useState("")

    function irA(nueva){
        setModal(null)
        setPagina(nueva)
        window.scrollTo(0, 0)
    }

    function abrirModal(nombre, dato){
        setModal(nombre)
        if (dato) setAmigo(dato)
    }

    function cerrar(){
        setModal(null)
    }

    const Pagina = paginas[pagina] || NoEncontrada
    const conMarco = !sinMarco.includes(pagina)

    return(
        <div className="relative isolate flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 antialiased">
            {pagina !== "indice" && <Fondo />}
            {conMarco && pagina !== "inicio" && <Header irA={irA} abrirModal={abrirModal} />}

            <Pagina irA={irA} abrirModal={abrirModal} />

            {conMarco && <Footer irA={irA} />}

            {modal === "invitacion" && <Invitacion irA={irA} cerrar={cerrar} />}
            {modal === "sala-privada" && <SalaPrivada irA={irA} cerrar={cerrar} />}
            {modal === "enviado" && <Enviado irA={irA} cerrar={cerrar} />}
            {modal === "eliminar-sala" && (
                <ModalConfirmar icono="🗑️" titulo="¿Seguro que deseas eliminar esta sala?"
                    texto="Se expulsará a todos los jugadores y no podrás recuperarla."
                    si="Sí, eliminar" cerrar={cerrar} aceptar={cerrar} />
            )}
            {modal === "eliminar-amigo" && (
                <ModalConfirmar icono="💔" titulo={"¿Seguro que quieres eliminar a " + amigo + "?"}
                    texto={amigo + " dejará de estar en tu lista de amigos y no podrá invitarte a sus salas."}
                    si="Eliminar" cerrar={cerrar} aceptar={cerrar} />
            )}
            {modal === "abandonar" && (
                <ModalConfirmar icono="🏃" titulo="¿Seguro que quieres abandonar la partida?"
                    texto="Tu equipo jugará con uno menos y no sumarás puntos de esta partida."
                    si="Sí, abandonar" cerrar={cerrar} aceptar={() => irA("sala")} />
            )}
            {modal === "eliminar-cuenta" && (
                <ModalConfirmar icono="⚠️" titulo="¿Seguro que quieres eliminar tu cuenta?"
                    texto="Esta acción no se puede deshacer. Perderás tu nivel, tus amigos y tus salas."
                    si="Eliminar cuenta" cerrar={cerrar} aceptar={() => irA("login")} />
            )}
        </div>
    )
}
