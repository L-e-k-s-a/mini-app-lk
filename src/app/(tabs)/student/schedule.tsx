import { MainLayout } from "@/shared/layouts";
import { Schedule } from "@/widgets/schedule/ui/schedule";


const ScheduleScreen = () => {
  return (
    <MainLayout showHeader={false}>
      <Schedule />
    </MainLayout>
  )
}

export default ScheduleScreen;



