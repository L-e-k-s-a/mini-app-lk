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
			<Stack.Screen
				name='schedule'
				options={{
					title: 'Расписание',
					headerShown: true,
					headerTintColor: Colors.white,
					headerTitleAlign: 'center',
					headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <IconSymbol name='chevron.left' color={Colors.white} style={{fontSize: 32}} />
            </TouchableOpacity>
          ),
					headerStyle: {
						backgroundColor: Colors.primary,
					},
				}}
			/>
		</Stack>
	);
}
