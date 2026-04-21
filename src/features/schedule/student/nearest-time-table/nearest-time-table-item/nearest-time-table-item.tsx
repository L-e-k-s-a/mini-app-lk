import { styleShadow } from '@/shared/style/styleShadow';
import { Typography } from '@/shared/ui';
import { HStack } from '@/shared/ui/stacks/h-stack/h-stack';
import { VStack } from '@/shared/ui/stacks/v-stack/v-stack';
import { StyleSheet } from 'react-native';

type Item = {
	status: string;
	date: string;
	subject: string;
};

type NearestTimeTableItemProps = {
	item: Item;
};

export const NearestTimeTableItem = ({ item }: NearestTimeTableItemProps) => {
	return (
		<VStack style={[styles.item, styleShadow.primary]}>
			<HStack style={styles.headerSection}>
				<Typography>{item.status}</Typography>
				<Typography>{item.date}</Typography>
			</HStack>
			<Typography>{item.subject}</Typography>
		</VStack>
	);
};

const styles = StyleSheet.create({
  item: {
    width: '100%',
    gap: 3,
    borderRadius: 10,
    padding: 8,
  },
	headerSection: {
    justifyContent: 'space-between',
  },
});
