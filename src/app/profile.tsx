
import { ScreenLayout, ScreenCard } from '@/components/screen-layout';

export default function ProfileScreen() {
  return (
    <ScreenLayout
      title="Profile"
      subtitle="Manage your TripMate experience."
    >
      <ScreenCard
        title="Personal Information"
        description="Your profile information will appear here."
      />

      <ScreenCard
        title="Travel Preferences"
        description="Manage your preferred destinations and travel interests."
      />

      <ScreenCard
        title="Settings"
        description="Customize your app experience and preferences."
      />
    </ScreenLayout>
  );
}
