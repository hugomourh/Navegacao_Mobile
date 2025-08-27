import React from "react"
import { View, Text, Image } from "react-native"
import Armazen from '../assets/assets/restaurantes/restaurante01.png';
import Benedita from '../assets/assets/restaurantes/restaurante02.png';
import sereia from '../assets/assets/restaurantes/restaurante03.png'
import estilo from "./estiloRestaurante";
export default function Restaurante(){

    return(
        <>
        
        <View style={estilo.container}>

         <View >
        <Text style={estilo.titulo}>Bares e restaurante</Text>
        <Text style={estilo.introducao}>O prazer da boa comida você encontra em Paraty. Com inúmeras opcês de restaurante,
        a cidade oferece o melhor da culinária internacional, justamente à saborosa cozinha caiçara
        confira alguns bares e restaurante famosos.
        </Text>
        </View>   

    <View style={estilo.Restaurante}>
      <Image source={Armazen} style={estilo.imagem}/>
      <Text>Armazén Mar</Text>
      <Text>Localização: Rod Rio-Santos</Text>
    </View>
 
    <View style={estilo.Restaurante}>
    <Image source={Benedita} style={estilo.imagem}/>
    <Text>Benedita's restaurante</Text>
    <Text>Localização: Centro Histórico</Text>
    </View>

    <View style={estilo.Restaurante}>
        <Image source={sereia} style={estilo.imagem}/>
        <Text>Sereia do Mar Pizza-Mar</Text>
        <Text>Localização: Praia da Jabaquara</Text>
    </View>





        </View>
        </>
    )
}