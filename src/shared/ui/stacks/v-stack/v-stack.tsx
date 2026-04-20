import { ReactNode } from "react"
import { StyleProp, View, ViewStyle } from "react-native"


type VStackProps = {
  children: ReactNode,
  style?: StyleProp<ViewStyle>
}

export const VStack = ({children, style}: VStackProps) => {
  return (
    <View style={style}>{children}</View>
  )
}
