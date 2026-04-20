import { ReactNode } from "react"
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native"


type VStackProps = {
  children?: ReactNode,
  style?: StyleProp<ViewStyle>
}

export const HStack = ({children, style}: VStackProps) => {
  return (
    <View style={[styles.stack, style]}>{children}</View>
  )
}

const styles = StyleSheet.create({
  stack: {
    flexDirection: 'row'
  }
})
