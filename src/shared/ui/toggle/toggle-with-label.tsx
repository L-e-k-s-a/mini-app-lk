import { HStack } from '@/shared/ui/stacks/h-stack/h-stack';
import { Toggle } from '@/shared/ui/toggle/toggle';
import { Typography } from '@/shared/ui/typography/typography';
import { StyleSheet } from 'react-native';

type ToggleWithLabelProps = {
	label: string;
	isOn: boolean;
	setIsOn: (isOn: boolean) => void;
};

export const ToggleWithLabel = ({
	label,
	isOn,
	setIsOn,
}: ToggleWithLabelProps) => {
	return (
		<HStack style={styles.container}>
			<Typography>{label}</Typography>
			<Toggle
				isOn={isOn}
				setIsOn={setIsOn}
			/>
		</HStack>
	);
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    justifyContent: 'space-between'
  }
})
