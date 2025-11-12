import { useCallback } from 'react'
import { useFocusEffect }
  from '@react-navigation/native'
import { View, Text, FlatList } from 'react-native'
import { styles } from './styles'
import { spendingGetAll }
  from '../../storage/spending/spendingGetAll'
import { useState } from 'react'
import { TotalCard } from '../../components/TotalCard'

type vendedoresData = {
  name: string;
  total: number;
}
type RegionData = {
  region: string;
  total: number;
}

export function Totals() {
  const [totalByVendedores, settotalByVendedores] =
    useState<vendedoresData[]>([])
  const [totalByRegion, settotalByRegion] =
    useState<RegionData[]>([])

  async function loadData() {
    const data = await spendingGetAll()
    const vendedor = [
      'Joao', 'Pedro', 'Maria', 'Rosa']
    const region = ['Norte', 'Sul', 'Leste', 'Oeste']

    const totalByVendedores: vendedoresData[] = []
    const totalByRegion: RegionData[] = []

    vendedor.forEach(vendedor => {
      let categorySum = 0

      data.forEach(dat => {
        if (dat.Vendedor.toLowerCase().trim() ===
          vendedor.toLowerCase().trim()) {
          categorySum += Number(dat.valor)
        }
      })
      if (categorySum > 0) {
        totalByVendedores.push({
          name: vendedor,
          total: categorySum
        })
      }
      settotalByVendedores(totalByVendedores)
    })

    region.forEach(region => {
      let categorySum = 0

      data.forEach(dat => {
        if (dat.region.toLowerCase().trim() ===
          region.toLowerCase().trim()) {
          categorySum += Number(dat.valor)
        }
      })
      if (categorySum > 0) {
        totalByRegion.push({
          region: region,
          total: categorySum
        })
      }
      settotalByRegion(totalByRegion)
    })
  }
  

  useFocusEffect(useCallback(() => {
    loadData()
  }, []))

  return (
      <View style={styles.container}>

        <View style={styles.header}>
          <Text style={styles.title}>Totais por Vendedor</Text>
        </View>

        <FlatList 
        data={totalByVendedores}
        renderItem={({item}) => <TotalCard name={item.name} total={item.total}/>}
        />

        <View style={styles.header}>
          <Text style={styles.title}>Totais por Região</Text>
        </View>
        
        <FlatList 
        data={totalByRegion}
        renderItem={({item}) => <TotalCard name={item.region} total={item.total}/>}
        />

    </View>
  )
}
