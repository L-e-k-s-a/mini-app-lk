import { ShortSchedule } from '@/features/schedule/short-schedule/short-schedule';
import { MainLayout } from '@/shared/layouts';
import { Typography } from '@/shared/ui';
import { DropDown } from '@/shared/ui/drop-down/drop-down';
import { VStack } from '@/shared/ui/stacks/v-stack/v-stack';
import { Profile } from '@/widgets/profile';
import React from 'react';

const Student = () => {
	return (
		<MainLayout>
			<Profile />
			<ShortSchedule />
		</MainLayout>
	);
};

export default Student;
