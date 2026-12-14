
import { ScreenLayout, ScreenCard } from '@/components/screen-layout';

export default function HomeScreen() {
  return (
    <ScreenLayout
      title="Welcome to TripMate"
      subtitle="Your journey starts here."
    >
      <ScreenCard
        title="Plan Your Next Adventure"
        description="Discover new destinations and start planning your next trip."
      />

      <ScreenCard
        title="Explore Destinations"
        description="Find exciting places, attractions, and experiences."
      />

      <ScreenCard
        title="Your Travel Dashboard"
        description="Keep your trips and saved destinations organized in one place."
      />
    </ScreenLayout>
  );
}
