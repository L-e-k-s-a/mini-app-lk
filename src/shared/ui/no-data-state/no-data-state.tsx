import { VStack } from "@/shared/ui/stacks/v-stack/v-stack"
import { Typography } from "@/shared/ui/typography/typography"
import { StyleSheet } from "react-native"


type NoDataStateProps = {
  title?: string,
  description?: string
}


export const NoDataState = ({
  title = "Данных нет",
  description = "Данных в этом разделе нет"
}: NoDataStateProps) => {
  return(
    <VStack style={styles.container}>
      <Typography variant="h3">{title}</Typography>
      <Typography>{description}</Typography>
    </VStack>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
})
