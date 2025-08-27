import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from '@react-navigation/stack';

import TelaInicial from "./Componentes/TelaInicial";
import Hospedagem from "./Componentes/Hospedagem";
import Passeios from "./Componentes/Passeios";
import Restaurante from "./Componentes/Restaurantes"

  const Stack = createStackNavigator();

export default function App(){





  return(
    <>
   <NavigationContainer >
   <Stack.Navigator  initialRouteName="TelaInicial">
   <Stack.Screen name="TelaInicial" component={TelaInicial} />
   <Stack.Screen name="Restaurante" component={Restaurante} />
   <Stack.Screen name="Passeios" component={Passeios} />
   <Stack.Screen name="Hospedagem" component={Hospedagem} />

   </Stack.Navigator>
   </NavigationContainer>
    
    
    </>
  )
}




