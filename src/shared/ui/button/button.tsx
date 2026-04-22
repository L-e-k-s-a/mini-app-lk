import { Colors } from '@/shared/constants/model/theme';
import React, { ReactNode } from 'react';
import {
	StyleProp,
	StyleSheet,
	Text,
	TextStyle,
	TouchableOpacity,
	ViewStyle,
} from 'react-native';

interface ButtonProps {
	title?: string;
	variant?: 'primary' | 'secondary';
	disabled?: boolean;
	textStyle?: TextStyle;
	addonLeft?: ReactNode;
	addonRight?: ReactNode; 
	style?: StyleProp<ViewStyle>;
	onPress: () => void;
}

export const Button: React.FC<ButtonProps> = ({
	title,
	variant = 'primary',
	disabled = false,
	textStyle,
	addonLeft,
	addonRight,
	style,
	onPress,
}) => {
	const buttonStyles = {
		primary: styles.primaryButton,
		secondary: styles.secondaryButton,
	};

	const textStyles = {
		primary: styles.primaryText,
		secondary: styles.secondaryText,
	};

	return (
		<TouchableOpacity
			disabled={disabled}
			style={[buttonStyles[variant], style]}
			onPress={onPress}>
			{addonLeft}
			<Text style={[textStyles[variant], textStyle]}>{title}</Text>
			{addonRight}
		</TouchableOpacity>
	);
};

const commonButton = {
	paddingVertical: 12,
	paddingHorizontal: 24,
	borderRadius: 8,
	alignItems: 'center',
	justifyContent: 'center',
} as const;

const commonText = { fontSize: 16, fontWeight: '600' } as const;

const styles = StyleSheet.create({
	primaryButton: {
		backgroundColor: Colors.primary,
		...commonButton,
	},
	secondaryButton: {
		backgroundColor: Colors.secondary,
		...commonButton,
	},

	primaryText: {
		color: Colors.white,
		...commonText,
	},
	secondaryText: {
		color: Colors.text,
		...commonText,
	},
});
