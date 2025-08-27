
import { View,Text,Image, Button} from "react-native"
import React from "react"
import Imagem from '../assets/assets/01.png';
import estilo from './estilo'
 export default function PrimeiraTela(props){
    return(
        <>
        <View style={estilo.container}>
          
          <Text style={estilo.titulo}>Paraty</Text>
          <Text style={estilo.texto}>Saiba o que visita em Paraty</Text>
           <Image source={Imagem} style={estilo.imagem} />


        </View>
        
       <View style={estilo.containerbotoes}>
        <Button style={estilo.botoes} title="VER RESTAURANTE"  onPress={() => props.navigation.navigate("Restaurante")}/>
        <Button   style={estilo.botoes}title="VER PASSEIOS"  onPress={() => props.navigation.navigate("Passeios")}/>
        <Button   style={estilo.botoes}title="VER HOSPEDAGEM"  onPress={() => props.navigation.navigate("Hospedagem")}/>
       </View>

        
        
        
        </>
    )
}

