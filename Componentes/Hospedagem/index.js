import React from "react"
import { View, Text, Image } from "react-native"
import Missanga from '../assets/assets/hospedagens/hospedagem01.png'
import MorrodoForte from '../assets/assets/hospedagens/hospedagem02.png'
import PortoImperial from '../assets/assets/hospedagens/hospedagem03.png'
import estilo from './EstiloHospedagem.js'
export default function Hospedagem(){
    return(
        <>
        <View style={estilo.Container} >
            <View>
            <Text style={estilo.CabecalhoTitulo} >Pousadas e Hotéis em Paraty </Text>
            <Text style={estilo.Cabecalho} >Paraty conta com excelente hoteis e pousadas cujos os preços
                podem variar de R$200,00 à R$1.500,00. Veja algumas pousadas abaixo:
            </Text>
            </View>

           <View style={estilo.Corpo}> 
           <Image style={estilo.imagem} source={Missanga}/>

           <View  style={estilo.Text}>
           <Text>Pousada Missanga</Text>
           <Text>Valor médio: R$350,00</Text>
           <Text>Localização: Próx. à Av.Roberto Silveira</Text>
           </View>

           </View>
            
           <View  style={estilo.Corpo}>
            <Image  style={estilo.imagem} source={MorrodoForte}/>

            <View  style={estilo.Text}>
            <Text>Pousada Morro do Forte</Text>
            <Text>Valor médio: R$450,00</Text>
            <Text>Localização: Próximo a Praia - Pontal</Text>
            <View/>
           </View>

            </View> 


            <View  style={estilo.Corpo}>
                <Image  style={estilo.imagem} source={PortoImperial}/>

                <View  style={estilo.Text}>
                 <Text>Pousada Porto Imperial</Text>   
                <Text>Valor médio: R$550,00</Text>
                <Text>Localização: Centro Histórico</Text>
                </View>

            </View>









        </View>
        </>
    )
}