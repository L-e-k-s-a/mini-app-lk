import { MainLayout } from '@/shared/layouts';
import { Button } from '@/shared/ui';
import { DropDown } from '@/shared/ui/drop-down/drop-down';
import { ModalWindow } from '@/shared/ui/modal-window/modal-window';
import { RadioGroup } from '@/shared/ui/radio-group/radio-group';
import { ToggleWithLabel } from '@/shared/ui/toggle/toggle-with-label';
import { NearestTimeTable } from '@/widgets/nearest-time-table/ui/nearest-time-table';
import { Profile } from '@/widgets/profile';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

const Student = () => {
	const [isOn, setIsOn] = useState(false);
	const [visible, setIsVisible] = useState(false);
	return (
		<MainLayout>
			<Profile />
			<NearestTimeTable />
			<View style={styles.container}>
				{/* <RadioGroup items={['Справка 1', 'Справка 2', 'Справка 3']} /> */}

				<ToggleWithLabel
					label='Разрешить всем'
					isOn={isOn}
					setIsOn={() => setIsOn(!isOn)}
				/>
				<Button
					title='Открыть'
					onPress={() => setIsVisible(true)}
				/>

				<DropDown
					title='Категории'
					renderDropList={() => (
						<RadioGroup
							saveSelected={() => {}}
							items={[
								'Справка 1',
								'Справка 2',
								'Справка 3',
							]}
						/>
					)}
				/>

				<DropDown
					title='Категории'
					isPersonalDrop={isOn}
					setIsPersonalDrop={setIsOn}
					renderDropList={() => (
						<ModalWindow
							visible={isOn}
							renderContent={() => (
								<RadioGroup
									saveSelected={() => {}}
									items={[
										'Справка 1',
										'Справка 2',
										'Справка 3',
										'Справка 2',
										'Справка 3',
										'Справка 2',
										'Справка 3',
										'Справка 2',
										'Справка 3',
										'Справка 2',
										'Справка 3',
										'Справка 2',
										'Справка 3',
									]}
								/>
							)}
							renderSaveZone={() => (
								<Button
									title='Сохранить'
									onPress={() => {
										setIsOn(false);
									}}
								/>
							)}
						/>
					)}
				/>
			</View>
		</MainLayout>
	);
};

export default Student;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
	},
});
