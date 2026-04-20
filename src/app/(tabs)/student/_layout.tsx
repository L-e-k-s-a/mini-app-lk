import { Colors } from '@/shared/constants';
import { IconSymbol } from '@/shared/ui';
import { router, Stack } from 'expo-router';
import { TouchableOpacity, Text } from 'react-native';

export default function StudentLayout() {
	return (
		<Stack screenOptions={{headerShown: false}}>
			<Stack.Screen
				name='index'
			/>
			
		</Stack>
	);
}
