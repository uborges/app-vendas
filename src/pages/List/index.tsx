// hooks
import { useState, useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import { FlatList, View, Text, RefreshControl } from 'react-native'

import { styles } from './styles'

import { spendingGetAll }
  from '../../storage/spending/spendingGetAll'

import { SpendingStorageDTO }
  from '../../storage/spending/SpendingStorageDTO'

import { TransactionExpenses }
  from '../../components/TransactionExpenses'
import { Loading } from '../../components/Loading'


export function List() {
  const [dataExpenses, setDataExpenses] = useState<SpendingStorageDTO[]>([])
  const [refreshing, setRefreshing] = useState(false)

  async function handleRefresh() {
    setRefreshing(true)
    await fetchNewData()
    const data: SpendingStorageDTO[] = await spendingGetAll()
    setDataExpenses(data)
    setRefreshing(false)
  }
  
  async function fetchNewData() {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(true)
      }, 2000)
  })
}
  async function loadDataSpending() {
    const data: SpendingStorageDTO[] = await spendingGetAll()
    setDataExpenses(data)
  }

  useFocusEffect(useCallback(() => {
    loadDataSpending()
  }, []))

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Listagem de Vendas</Text>
      </View>


      <View style={styles.transactions}>
        <FlatList
          data={dataExpenses}
          renderItem={({ item }) =>
            <TransactionExpenses data={item} />
          }
          refreshControl={
            <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#3b3dbf']}
            progressBackgroundColor="#f0f0f0"
            />
          }
          showsVerticalScrollIndicator={false}
        />
      </View>

    </View>
  )
}
