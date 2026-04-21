import { NearestTimeTableButtonMore } from '@/features/schedule/student/nearest-time-table/nearest-time-table-button-more/nearest-time-table-button-more';
import { NearestTimeTableItem } from '@/features/schedule/student/nearest-time-table/nearest-time-table-item/nearest-time-table-item';
import { NoDataState } from '@/shared/ui/no-data-state/no-data-state';
import { VStack } from '@/shared/ui/stacks/v-stack/v-stack';
import { StyleSheet } from 'react-native';

export const NearestTimeTableList = () => {
	const mock = [
		{
			status: 'Следующая',
			date: '22ср 9:00 - 10:30',
			subject: 'Математика',
		},
		{
			status: 'Следующая',
			date: '22ср 10:40 - 12:10',
			subject: 'Физика',
		},
	];

	return (
		<VStack>
			{mock.length ? (
				<VStack style={styles.list}>
					{mock.map((item) => (
						<NearestTimeTableItem item={item} />
					))}
				</VStack>
			) : (
				<NoDataState />
			)}
			<NearestTimeTableButtonMore disabled={Boolean(mock.length)} />
		</VStack>
	);
};

const styles = StyleSheet.create({
	list: {
		gap: 10,
		padding: 10,
	},
});
