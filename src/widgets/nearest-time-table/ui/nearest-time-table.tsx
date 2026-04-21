import { NearestTimeTableList } from '@/features/schedule/student/nearest-time-table/nearest-time-table-list/nearest-time-table-list';
import { styleShadow } from '@/shared/style/styleShadow';
import { Card } from '@/shared/ui/card/card';
import { DropDown } from '@/shared/ui/drop-down/drop-down';
import { StyleSheet } from 'react-native';


export const NearestTimeTable = () => {
	return (
		<Card style={[styles.card, styleShadow.primary]}>
			<DropDown
				iconName='calendar'
				title='Расписание'
				style={styles.dropDown}
				renderDropList={() => (
					<NearestTimeTableList />
				)}
			/>
		</Card>
	);
};


const styles = StyleSheet.create({
	card: {
		position: 'absolute',
		top: 100,
		left: 7,
		right: 7,
	},
	dropDown: {
		padding: 10
	}
})
