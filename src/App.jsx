import { Indice } from "./paginas/Indice"
import { Login } from "./paginas/Login"
import { Registro } from "./paginas/Registro"
import { Recuperar } from "./paginas/Recuperar"
import { Inicio } from "./paginas/Inicio"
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

export default function App(){
    return(
        <>
            <Indice />
            <Login />
            <Registro />
            <Recuperar />
            <Inicio />
            <Buscar />
            <JuegoFutbol />
            <JuegoBasquet />
            <JuegoTrivia />
            <JuegoEnigmas />
            <CrearSala />
            <Sala />
            <Partida />
            <Perfil />
            <EditarPerfil />
            <Amigos />
            <Notificaciones />
            <Ajustes />
            <NoEncontrada />
        </>
    )
}
