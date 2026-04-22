import { Colors } from '@/shared/constants';
import { IconSymbol } from '@/shared/ui/icon-symbol/icon-symbol';
import { HStack } from '@/shared/ui/stacks/h-stack/h-stack';
import { Typography } from '@/shared/ui/typography/typography';
import { StyleSheet, View } from 'react-native';

type RadioItemProps = {
	item: string;
	isSelected: boolean;
	direction?: 'straight' | 'reverse';
};

export const RadioItem = ({
	item,
	isSelected,
	direction = 'straight',
}: RadioItemProps) => {
	return (
		<HStack style={[styles.item, styles[direction]]}>
			{isSelected ? (
				<>
					<Typography style={styles.isSelected}>{item}</Typography>
					<IconSymbol
						name='checkmark.circle.fill'
						color={Colors.primary}
					/>
				</>
			) : (
				<>
					<Typography>{item}</Typography>
					<View style={styles.circle} />
				</>
			)}
		</HStack>
	);
};

const styles = StyleSheet.create({
	item: {
		gap: 8,
	},
	circle: {
		borderStyle: 'dashed',
		borderWidth: 1,
		borderColor: Colors.secondary,
		borderRadius: '50%',
		width: 22,
		height: 22,
	},
	straight: {
		flexDirection: 'row',
	},
	reverse: {
		flexDirection: 'row-reverse',
	},
	isSelected: {
		color: Colors.primary
	}
});
