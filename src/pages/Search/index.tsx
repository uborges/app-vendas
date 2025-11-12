import { useState } from 'react'
import {
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  FlatList,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { styles } from './styles';
import { spendingGetAll }
  from '../../storage/spending/spendingGetAll';
import { SpendingStorageDTO } from '../../storage/spending/SpendingStorageDTO';

import { TransactionExpenses }
  from '../../components/TransactionExpenses';

export function Search() {
  const [Vendedor, setVendedor] = useState('')
  const [region, setRegion] = useState('')
  const [listExpenses, setListExpenses] = useState<SpendingStorageDTO[]>([])

  async function handleSearch() {
    if (Vendedor.trim() === '') {
      return Alert.alert('Pesquisa de Vendas',
        'Favor preencha os campos de Vendedor e Região')
    }
    const data = await spendingGetAll()
    const newData = data.filter(dat =>
      dat.Vendedor.trim() === Vendedor.trim() && dat.region.trim() === region.trim())
    

    

    if (newData.length === 0) {
      return Alert.alert('Pesquisa de Vendas',
        'Nenhum resultado encontrado, tente um novo vendedor ou região'
      )
    }
    setRegion('')
    setVendedor('')
    setListExpenses(newData)
  }
  
return (    
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}> 
          
      <View style={styles.container}> 
        <View style={styles.header}>
          <Text style={styles.title}>Controle de Vendas</Text>
        </View>

        {/* <ScrollView> */}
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

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.button}
              onPress={handleSearch}
            >
              <Text style={styles.buttonText}>
                Enviar
              </Text>
            </TouchableOpacity>
          </View>
          <FlatList
          data={listExpenses}
          renderItem={({item}) => <TransactionExpenses data={item}/>
           }
           showsVerticalScrollIndicator={false}/>
          

          <View style={styles.list}>

          </View>

        </View>
        {/* </ScrollView> */}
      </View>
    </TouchableWithoutFeedback>
             
  );
}
