import { Typography } from '@/shared/ui/typography/typography';
import * as DocumentPicker from 'expo-document-picker';
import { ReactNode, useState } from 'react';
import {
	ActivityIndicator,
	StyleProp,
	StyleSheet,
	TouchableOpacity,
	View,
	ViewStyle,
} from 'react-native';
type UploadedLabelProps = {
	title: string;
	icon: ReactNode;
	isDisabled: boolean;
	isMultiple: boolean;
	accept: string;
	style?: StyleProp<ViewStyle>;
	handleFileChange: (files: DocumentPicker.DocumentPickerAsset[]) => void;
};

export const UploaderLabel = ({
	title,
	icon,
	isDisabled,
	isMultiple,
	accept,
	style,
	handleFileChange,
}: UploadedLabelProps) => {
	const [isLoading, setIsLoading] = useState(false);

	const getDocumentTypes = (acceptString: string): string[] => {
		if (!acceptString || acceptString === '*/*') {
			return [];
		}
		const types = acceptString.split(',').map((type) => type.trim());

		return types.map((type) => {
			if (type === 'image/*') return 'public.image';
			if (type === 'application/pdf') return 'com.adobe.pdf';
			if (type === 'text/*') return 'public.text';
			if (type === 'application/json') return 'public.json';
			return type;
		});
	};

	const pickFiles = async () => {
		if (isDisabled || isLoading) return;

		setIsLoading(true);

		try {
			const result = await DocumentPicker.getDocumentAsync({
				type: getDocumentTypes(accept),
				copyToCacheDirectory: true,
				multiple: isMultiple,
			});
			if (!result.canceled && result.assets) {
				handleFileChange(result.assets);
			}
		} catch (error) {
			console.error('Ошибка при выборе файлла', error);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<TouchableOpacity
			style={[styles.container, style, isDisabled && styles.disabled]}
			onPress={pickFiles}
			disabled={isDisabled || isLoading}
			activeOpacity={0.7}>
			<View style={styles.contentWrapper}>
				<View style={styles.iconContainer}>
					{icon}
					<Typography style={[styles.title, isDisabled && styles.disabledText]}>
						{title}
					</Typography>
				</View>
		
				{isLoading ? (
					<ActivityIndicator
						size='small'
						color='#666'
					/>
				) : (
					<Typography style={styles.plusIcon}>+</Typography>
				)}
			</View>
		</TouchableOpacity>
	);
};

const styles = StyleSheet.create({
	container: {
		borderWidth: 1,
		borderColor: '#ddd',
		borderRadius: 8,
		padding: 12,
		backgroundColor: '#fff',
		minHeight: 100,
		justifyContent: 'center',
	},
	disabled: {
		opacity: 0.5,
		backgroundColor: '#f5f5f5',
	},
	contentWrapper: {
		alignItems: 'center',
		justifyContent: 'center',
		gap: 8,
	},
	iconContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
	},
	title: {
		fontSize: 14,
		color: '#333',
	},
	disabledText: {
		color: '#999',
	},
	plusIcon: {
		fontSize: 24,
		color: '#666',
		marginTop: 4,
	},
})
