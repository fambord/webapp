import { LandingLayout } from "@/features/landing/components/LandingLayout";
import { TestimonialsPage } from "@/features/landing/components/TestimonialsPage";
import { createLazyFileRoute } from "@tanstack/react-router";

export const Route = createLazyFileRoute("/testimonials")({
  component: Testimonials,
});

function Testimonials() {
  return (
    <LandingLayout
      title="Testimonials | Fambord"
      description="Hear how parents use Fambord to manage chores, approve work, and teach kids the value of effort."
      keywords="Fambord, testimonials, reviews, parents, chores, allowance"
    >
      <TestimonialsPage />
    </LandingLayout>
  );
}

export default Testimonials;
