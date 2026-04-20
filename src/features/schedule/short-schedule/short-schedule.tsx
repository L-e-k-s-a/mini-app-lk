import { Colors } from '@/shared/constants';
import { Routes } from '@/shared/routes/routes';
import { IconSymbol, Typography } from '@/shared/ui';
import { Card } from '@/shared/ui/card/card';
import { DropDown } from '@/shared/ui/drop-down/drop-down';
import { HStack } from '@/shared/ui/stacks/h-stack/h-stack';
import { VStack } from '@/shared/ui/stacks/v-stack/v-stack';
import { router } from 'expo-router';
import { StyleSheet, TouchableOpacity } from 'react-native';

export const ShortSchedule = () => {

	const handlePressMore = () => {
		router.push(Routes.SCHEDULE)
	}

	return (
		<Card>
			<DropDown
				iconName='calendar'
				title='Расписание'
				style={styles.sortSchedule}
				renderDropList={() => <VStack>
					<TouchableOpacity onPress={handlePressMore}>
						<HStack style={styles.more}>
							<Typography style={styles.moreText}>Подробнее</Typography>
							<IconSymbol name="chevron.right" color={Colors.primary}/>
						</HStack>
					</TouchableOpacity>
				</VStack>}
			/>
		</Card>
	);
};


const styles = StyleSheet.create({
	sortSchedule: {
		flex: 1,
		justifyContent: 'center',
	},
	more: {
		width: "100%",
		justifyContent: 'flex-end'
	},
	moreText: {
		color: Colors.primary
	}
})
