
import { ScreenLayout, ScreenCard } from '@/components/screen-layout';

export default function ExploreScreen() {
  return (
    <ScreenLayout
      title="Explore"
      subtitle="Discover places worth visiting."
    >
      <ScreenCard
        title="Popular Destinations"
        description="Explore popular destinations around the world."
      />

      <ScreenCard
        title="Nearby Attractions"
        description="Find interesting attractions and experiences near you."
      />

      <ScreenCard
        title="Travel Inspiration"
        description="Get inspired and discover your next adventure."
      />
    </ScreenLayout>
  );
}
