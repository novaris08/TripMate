
import { ScreenLayout, ScreenCard } from '@/components/screen-layout';

export default function SavedPlacesScreen() {
  return (
    <ScreenLayout
      title="Saved Places"
      subtitle="Keep track of places you want to visit."
    >
      <ScreenCard
        title="Favorite Destinations"
        description="Your favorite destinations will appear here."
      />

      <ScreenCard
        title="Places to Visit"
        description="Save interesting locations for your future trips."
      />

      <ScreenCard
        title="Travel Wishlist"
        description="Build your personal list of dream destinations."
      />
    </ScreenLayout>
  );
}
