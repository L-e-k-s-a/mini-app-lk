import { Colors } from '@/shared/constants';
import {
	IconSymbol,
	IconSymbolName,
} from '@/shared/ui/icon-symbol/icon-symbol';
import { HStack } from '@/shared/ui/stacks/h-stack/h-stack';
import { VStack } from '@/shared/ui/stacks/v-stack/v-stack';
import { Typography } from '@/shared/ui/typography/typography';
import { ReactNode, useState } from 'react';
import {
	StyleProp,
	StyleSheet,
	TouchableOpacity,
	ViewStyle,
} from 'react-native';

type DropDownProps = {
	iconName?: IconSymbolName;
	title: string;
	renderDropList: () => ReactNode;
	style?: StyleProp<ViewStyle>;
};

export const DropDown = ({
	iconName,
	title,
	renderDropList,
	style,
}: DropDownProps) => {
	const [isDrop, setIsDrop] = useState(false);

	const handleDrop = () => {
		setIsDrop((prev) => !prev);
	};

	return (
		<VStack style={style}>
			<HStack style={styles.titleContainer}>
				<HStack style={styles.title}>
					{iconName && (
						<IconSymbol
							style={styles.iconCalendar}
							name={iconName}
							color={Colors.primary}
						/>
					)}
					<Typography>{title}</Typography>
				</HStack>
				<TouchableOpacity onPress={handleDrop}>
					{isDrop ? (
						<IconSymbol
							style={styles.iconArrowUp}
							name='chevron.up'
							color={Colors.primary}
						/>
					) : (
						<IconSymbol
							style={styles.iconArrowDown}
							name='chevron.down'
							color={Colors.primary}
						/>
					)}
				</TouchableOpacity>
			</HStack>

			{isDrop && renderDropList()}
		</VStack>
	);
};

const styles = StyleSheet.create({
	titleContainer: {
		justifyContent: 'space-between',
	},
	title: {
		alignItems: 'center'
	},
	iconCalendar: {
		fontSize: 30,
	},
	iconArrowDown: {
		fontSize: 32,
	},
	iconArrowUp: {
		fontSize: 28,
	},
});
