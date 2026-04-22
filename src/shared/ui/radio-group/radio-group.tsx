import { RadioItem } from '@/shared/ui/radio-group/radio-item';
import { VStack } from '@/shared/ui/stacks/v-stack/v-stack';
import { useState } from 'react';
import { Pressable, StyleProp, StyleSheet, ViewProps } from 'react-native';

type RadioGroupProps = {
	items: string[];
	saveSelected: (item: string) => void;
	style?: StyleProp<ViewProps>;
};

export const RadioGroup = ({
	items,
	saveSelected,
	style,
}: RadioGroupProps) => {
	const [selected, setSelected] = useState<string>();

	const handleSelect = (item: string) => {
		setSelected(item);
		saveSelected(item);
	};

	return (
		<VStack style={[styles.group, style]}>
			{items.map((item) => (
				<Pressable
					key={item}
					onPress={() => handleSelect(item)}>
					<RadioItem
						direction='reverse'
						item={item}
						isSelected={selected === item}
					/>
				</Pressable>
			))}
		</VStack>
	);
};

const styles = StyleSheet.create({
	group: {
		gap: 5,
	},
});
