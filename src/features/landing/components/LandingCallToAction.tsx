import { Button } from "@/common/ui/actions/button";
import { Header2, Paragraph } from "@/common/ui/typography/typography";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

interface LandingCallToActionProps {
  title: ReactNode;
  description: ReactNode;
  actions?: ReactNode;
}

export const LandingCallToAction = ({
  title,
  description,
  actions,
}: LandingCallToActionProps) => {
  return (
    <section className="my-16 rounded-2xl border bg-linear-to-br from-primary/10 to-chart-2/10 px-6 py-12">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
        <Header2>{title}</Header2>
        <Paragraph className="text-center text-muted-foreground">
          {description}
        </Paragraph>
        <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
          <Button asChild variant="primary" size="lg">
            <Link to="/login">Log in to Fambord</Link>
          </Button>
          {actions}
        </div>
      </div>
    </section>
  );
};
