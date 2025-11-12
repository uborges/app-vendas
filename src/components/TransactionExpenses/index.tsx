import { View, Text } from 'react-native'

import { styles } from './styles';

import { SpendingStorageDTO }
  from "../../storage/spending/SpendingStorageDTO";

type Props = {
  data: SpendingStorageDTO
}


export function TransactionExpenses({ data }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.Header}>
        <Text style={styles.description}>Vendedor: {data.Vendedor}</Text>
      </View>
      <View style={styles.descriptionSale}>
        <Text style={styles.amount}>Região: {data.region}</Text>
        <Text style={styles.local}>Produto: {data.product}</Text>
        <Text style={styles.category}>valor: R$ {parseFloat(data.valor).toFixed(2)}</Text>
      </View>
      <View style={styles.footer}>
        <Text style={styles.date}>Quantidade:{data.quantity}</Text>
        <Text style={styles.date}>Total: R${(parseFloat(data.quantity) * parseFloat(data.valor)).toFixed(2)}</Text>
      </View>
    </View>
  )
}