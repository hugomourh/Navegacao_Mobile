import React from "react"
import { View, Text, Image} from "react-native"
import Tirolesa from '../assets/assets/passeios/passeio01.png'
import Rafting from '../assets/assets/passeios/passeio02.png'
import Canoagem from '../assets/assets/passeios/passeio03.png'
import estilo from './estiloPasseios.js'
export default function Passeios(){
    return(
        <>
        <View>
        <View >
            <Text style={estilo.containerTitulo}>Passeios em Paraty</Text>
            <Text style={estilo.containerTexto}>O município de Paraty está quase inteiro em área de parques e de preservação
             ambiental. Muitas são as opções de passeios para quem curte a natureza: passeios de jeep,
            de bike, caminhadas por trilhas entre outros. Veja dois exemplos:
            </Text>
        </View>

        <View style={estilo.corpo}>
            <Text style={estilo.TituloCorpo}>Tirolesa</Text>
            <Image style={estilo.imagem} source={Tirolesa}/>
        </View>

        <View style={estilo.corpo}>
            <Text  style={estilo.TituloCorpo}>Rafting</Text>
            <Image style={estilo.imagem} source={Rafting}/>
        </View>

        <View style={estilo.corpo}>
            <Text  style={estilo.TituloCorpo}>Canoagem de mangue</Text>
            <Image style={estilo.imagem} source={Canoagem}/>
        </View>






        </View>
        </>
    )
}