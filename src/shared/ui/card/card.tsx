import { Colors } from '@/shared/constants';
import { VStack } from '@/shared/ui/stacks/v-stack/v-stack';
import { ReactNode, useMemo } from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';

export type CardVariant = 'normal' | 'outlined' | 'light';
export type CardPadding = '0' | '8' | '16' | '24' | '30';
export type CardBorder = 'round' | 'normal' | 'partial';
export type CardSize = 'max' | 'fullWidth' | 'fullHeight' 

type CardProps = {
	children: ReactNode;
	size?: CardSize;
	variant?: CardVariant;
	padding?: CardPadding;
	border?: CardBorder;
	style?: StyleProp<ViewStyle>;
};

export const Card = ({
	children,
  size,
	variant = 'normal',
	padding,
	border = 'normal',
	style,
}: CardProps) => {

  const collectStyles = useMemo(() => [
    styleCard.card,
    size && sizeCard[size],
    variant && variantCard[variant],
    border && borderCard[border],
    padding && paddings[`padding${padding}`],
    style,
  ].filter(Boolean), [size, variant, border, padding, style]);

	return <VStack style={[styleCard.card, collectStyles, style]}>{children}</VStack>;
};

const styleCard = StyleSheet.create({
	card: {
		backgroundColor: Colors.white,
	},
});

const sizeCard = StyleSheet.create({
	max: {
		flex: 1,
	},
	fullWidth: {
		width: '100%',
	},
	fullHeight: {
		height: '100%',
	},
});

const borderCard = StyleSheet.create({
	normal: {
		borderRadius: 12,
	},

	round: {
		borderRadius: 40,
	},

	partial: {
		borderRadius: 20,
	},
});

const variantCard = StyleSheet.create({
	normal: {
		backgroundColor: Colors.white
	},
	light: {
		backgroundColor: Colors.white
	},
	outlined: {
		borderWidth: 1,
		borderStyle: 'solid',
		borderColor: Colors.black
	},
});

const paddings = StyleSheet.create({
	padding0: {
		padding: 0,
	},
	padding8: {
		padding: 8,
	},
	padding16: {
		padding: 16,
	},
	padding24: {
		padding: 24,
	},
	padding30: {
		padding: 30,
	},
});
