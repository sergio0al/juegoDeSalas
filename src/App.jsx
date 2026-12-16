import { useEffect } from "react"
import { Routes, Route, useLocation } from "react-router-dom"
import { Indice } from "./vistas/Indice"
import { Login } from "./vistas/Login"
import { Registro } from "./vistas/Registro"
import { Recuperar } from "./vistas/Recuperar"
import { Inicio } from "./vistas/Inicio"
import { Buscar } from "./vistas/Buscar"
import { JuegoFutbol } from "./vistas/JuegoFutbol"
import { JuegoBasquet } from "./vistas/JuegoBasquet"
import { JuegoTrivia } from "./vistas/JuegoTrivia"
import { JuegoEnigmas } from "./vistas/JuegoEnigmas"
import { CrearSala } from "./vistas/CrearSala"
import { Sala } from "./vistas/Sala"
import { Partida } from "./vistas/Partida"
import { Perfil } from "./vistas/Perfil"
import { EditarPerfil } from "./vistas/EditarPerfil"
import { Amigos } from "./vistas/Amigos"
import { Notificaciones } from "./vistas/Notificaciones"
import { Ajustes } from "./vistas/Ajustes"
import { NoEncontrada } from "./vistas/NoEncontrada"

function SubirArriba(){
    const { pathname } = useLocation()
    useEffect(() => { window.scrollTo(0, 0) }, [pathname])
    return null
}

export default function App(){
    return(
        <>
            <SubirArriba />
            <Routes>
                <Route path="/" element={<Indice />} />
                <Route path="/login" element={<Login />} />
                <Route path="/registro" element={<Registro />} />
                <Route path="/recuperar" element={<Recuperar />} />
                <Route path="/inicio" element={<Inicio />} />
                <Route path="/buscar" element={<Buscar />} />
                <Route path="/juego-futbol" element={<JuegoFutbol />} />
                <Route path="/juego-basquet" element={<JuegoBasquet />} />
                <Route path="/juego-trivia" element={<JuegoTrivia />} />
                <Route path="/juego-enigmas" element={<JuegoEnigmas />} />
                <Route path="/crear-sala" element={<CrearSala />} />
                <Route path="/sala" element={<Sala />} />
                <Route path="/partida" element={<Partida />} />
                <Route path="/perfil" element={<Perfil />} />
                <Route path="/editar-perfil" element={<EditarPerfil />} />
                <Route path="/amigos" element={<Amigos />} />
                <Route path="/notificaciones" element={<Notificaciones />} />
                <Route path="/ajustes" element={<Ajustes />} />
                <Route path="*" element={<NoEncontrada />} />
            </Routes>
        </>
    )
}
