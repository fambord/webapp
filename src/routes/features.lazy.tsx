import { FeaturesPage } from "@/features/landing/components/FeaturesPage";
import { LandingLayout } from "@/features/landing/components/LandingLayout";
import { createLazyFileRoute } from "@tanstack/react-router";

export const Route = createLazyFileRoute("/features")({
  component: Features,
});

function Features() {
  return (
    <LandingLayout
      title="Features | Fambord"
      description="See how Fambord helps parents assign tasks, approve work, and turn points into allowance and rewards."
      keywords="Fambord, features, chores, allowance, family, tasks, rewards"
    >
      <FeaturesPage />
    </LandingLayout>
  );
}

export default Features;
