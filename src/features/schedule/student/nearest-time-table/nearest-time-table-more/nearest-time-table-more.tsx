import { Colors } from "@/shared/constants"
import { IconSymbol, Typography } from "@/shared/ui"
import { HStack } from "@/shared/ui/stacks/h-stack/h-stack"
import { StyleSheet, TouchableOpacity } from "react-native"

type NearestTimeTableMoreProps = {
  disabled: boolean
}

export const NearestTimeTableMore = ({disabled}: NearestTimeTableMoreProps) => {
  return (
    <HStack style={styles.button}>
				<TouchableOpacity disabled={disabled}>
					<Typography style={styles.text} >Подробнее</Typography>
				</TouchableOpacity>
				<IconSymbol
					name='chevron.right'
					color={Colors.primary}
				/>
		</HStack>
  )
}


const styles = StyleSheet.create({
  button: {
    width: '100%',
    justifyContent: 'flex-end',
  },
  text: {
    fontSize: 13
  }
})
