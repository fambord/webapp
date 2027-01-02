import { LandingHero } from "@/features/landing/components/LandingHero";
import { LandingLayout } from "@/features/landing/components/LandingLayout";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  return (
    <LandingLayout
      title="Fambord"
      description="A family chore board that turns tasks into points, allowance, and rewards."
      keywords="app, landing, page, family, board, Fambord, chores, allowance"
    >
      <LandingHero />
    </LandingLayout>
  );
}
