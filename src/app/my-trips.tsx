
import { ScreenLayout, ScreenCard } from '@/components/screen-layout';

export default function MyTripsScreen() {
  return (
    <ScreenLayout
      title="My Trips"
      subtitle="All your journeys, organized in one place."
    >
      <ScreenCard
        title="Upcoming Trips"
        description="Your upcoming travel plans will appear here."
      />

      <ScreenCard
        title="Past Trips"
        description="Look back at the journeys and places you have visited."
      />

      <ScreenCard
        title="Plan a New Trip"
        description="Start organizing your next travel adventure."
      />
    </ScreenLayout>
  );
}
