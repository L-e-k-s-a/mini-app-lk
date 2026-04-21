import { MainLayout } from '@/shared/layouts';
import { NearestTimeTable } from '@/widgets/nearest-time-table/ui/nearest-time-table';
import { Profile } from '@/widgets/profile';
import React from 'react';

const Student = () => {
	return (
		<MainLayout>
			<Profile />
			<NearestTimeTable />
		</MainLayout>
	);
};

export default Student;
