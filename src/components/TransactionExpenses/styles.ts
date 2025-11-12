import { StyleSheet } from "react-native"
import { colors } from "../../styles/color"
import { fontFamily } from "../../styles/font-family"

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.gray[300],
    borderRadius: 5,
    padding: 17,
    marginBottom: 14,
    
  },
  description: {
    fontFamily: fontFamily.bold,
    fontSize: 20,
    color: colors.black
  },
  amount: {
    fontFamily: fontFamily.bold,
    fontSize:14,
    color: colors.gray[500]
  },
  local: {
    fontFamily: fontFamily.bold,
    color: colors.gray[500],
    fontSize: 14,
    },
  Header: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16
  },
  descriptionSale: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    gap: 8,
    alignItems: 'flex-start'
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 19
  },
  category: {
    fontSize: 14,
    fontFamily: fontFamily.bold,
    color: colors.gray[500]
  },
  date: {
    fontSize: 14,
    fontFamily: fontFamily.bold,
    color: colors.gray[500]
  }
})

