import { Card } from '@/shared/ui/card/card';
import { VStack } from '@/shared/ui/stacks/v-stack/v-stack';
import { ReactNode } from 'react';
import { Modal, ScrollView, StyleSheet } from 'react-native';

type ModalWindowProps = {
	renderContent: () => ReactNode;
	renderSaveZone: () => ReactNode;
	visible: boolean;
};

export const ModalWindow = ({
	renderContent,
	renderSaveZone,
	visible = false,
}: ModalWindowProps) => {
	return (
		<Modal
			visible={visible}
			animationType='fade'
			transparent={true}>
			<VStack style={styles.modalOverlay}>
				<Card style={styles.modalContent}>
					<ScrollView
						style={styles.scroll}
						contentContainerStyle={styles.scrollContent}>
						{renderContent()}
					</ScrollView>
					{renderSaveZone()}
				</Card>
			</VStack>
		</Modal>
	);
};

const alingCommon = {
	justifyContent: 'center',
	alignItems: 'center',
} as const;

const styles = StyleSheet.create({
	scroll: {
		maxHeight: 250,

	},
	scrollContent: {
		minHeight: 100,
		...alingCommon,
	},
	modalOverlay: {
		flex: 1,
		backgroundColor: 'rgba(0, 0, 0, 0.6)',
		...alingCommon,
	},
	modalContent: {
		padding: 10
	}
});
