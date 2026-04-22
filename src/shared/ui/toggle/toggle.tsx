import { Colors } from '@/shared/constants';
import { StyleSheet, Switch } from 'react-native';

type ToggleProps = {
	isOn: boolean;
	setIsOn: (isOn: boolean) => void;
};

export const Toggle = ({ isOn, setIsOn }: ToggleProps) => {
	return (
		<Switch
			value={isOn}
			onValueChange={setIsOn}
			trackColor={{ false: '#dbdbdb', true: Colors.primary }}
			thumbColor={isOn ? Colors.white : '#dbdbdb'}
			ios_backgroundColor='#3e3e3e'
		/>
	);
};

const styles = StyleSheet.create({
	on: {
		color: Colors.primary,
	},
});
