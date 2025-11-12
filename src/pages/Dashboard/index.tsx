import { useState } from 'react'

import AsyncStorage from "@react-native-async-storage/async-storage"

import { Alert, Keyboard, ScrollView, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { styles } from './styles';
import { spendingCreate } from '../../storage/spending/spendingCreate';
import { spendingGetAll } from '../../storage/spending/spendingGetAll';
export function Dashboard() {

  const [Vendedor, setVendedor] = useState('')
  const [region, setRegion] = useState('')
  const [quantity, setQuantity] = useState('')
  const [product, setProduct] = useState('')
  const [valor, setValor] = useState('')

  async function handleAddNewSpending() {

    // // limpa o AsyncStorage no ios
    // AsyncStorage.getAllKeys().then(AsyncStorage.multiRemove)
    // alert('O programa sera finalizado')
    // return

    // // limpa o AsyncStorage no android
    // await AsyncStorage.clear()
    // alert('O programa sera finalizado')
    // return

    if (Vendedor.trim() === '' || region.trim() === ''
      || quantity.trim() === '' ||
      product.trim() === '' || valor.trim() === '') {
      return Alert.
        alert('Vendas', 'Favor preencha todos os campos')
    }
    
    const data = {
      Vendedor,
      region,
      quantity,
      product,
      valor
    }
    if (Vendedor !== "Rosa" && Vendedor !== "Joao" && Vendedor !== "Maria" && Vendedor !== "Pedro") {
      return Alert.alert('Vendas', 'Nome de vendedor inexistente')
    }
    if (region !== "Norte" && region !== "Sul" && region !== "Leste" && region !== "Oeste") {
      return Alert.alert('Vendas', 'Região indisponível')
    }

    await spendingCreate(data)
    const result = await spendingGetAll()
    console.log(result)

    setVendedor('')
    setRegion('')
    setQuantity('')
    setProduct('')
    setValor('')
  }


  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Controle de Vendas</Text>
      </View>

      <ScrollView>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder='Vendedor:'
            value={Vendedor}
            onChangeText={value => setVendedor(value)}
          />

          <TextInput
            style={styles.input}
            placeholder='Região:'
            value={region}
            onChangeText={value => setRegion(value)}
          />
          <TextInput
            style={styles.input}
            placeholder='Produto: '
            value={product}
            onChangeText={value => setProduct(value)}
          />
            <TextInput
              style={styles.input}
              placeholder='valor: '
              keyboardType='numeric'
              value={valor}
              onChangeText={value => setValor(value)}
            />
          <TextInput
            style={styles.input}
            placeholder='Quantidade:'
            keyboardType='numeric'
            value={quantity}
            onChangeText={value => setQuantity(value)}
          />




          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.button}
              onPress={handleAddNewSpending}
            >
              <Text style={styles.buttonText}>
                Enviar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
    </TouchableWithoutFeedback>
  );
}


