import { Button } from "@/common/ui/actions/button";
import { Card, CardContent, CardHeader } from "@/common/ui/surfaces/card";
import {
  Header1,
  Header2,
  Header4,
  Paragraph,
} from "@/common/ui/typography/typography";
import { cn } from "@/common/utils/classNames";
import { LandingCallToAction } from "@/features/landing/components/LandingCallToAction";
import { featuredTestimonial } from "@/features/landing/testimonials";
import { Link } from "@tanstack/react-router";
import {
  ArrowRightIcon,
  CheckIcon,
  ClipboardListIcon,
  type LucideIcon,
  PiggyBankIcon,
  QuoteIcon,
  RocketIcon,
} from "lucide-react";

interface Highlight {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
  accent: string;
}

const highlights: Highlight[] = [
  {
    icon: ClipboardListIcon,
    title: "You set the expectations",
    description:
      "Build one task list for the whole family, decide what each job is worth, and assign it to the right kid.",
    points: [
      "Presets for common chores",
      "Daily, weekly, and monthly schedules",
      "Assign to one kid or several",
    ],
    accent: "bg-primary/15 text-primary",
  },
  {
    icon: RocketIcon,
    title: "Kids take ownership",
    description:
      "Each kid gets a dashboard with their own tasks and point total, so they always know what's next without asking you.",
    points: [
      "A personal, focused task list",
      "Points they can watch grow",
      "They mark their own work complete",
    ],
    accent: "bg-chart-2/15 text-chart-2",
  },
  {
    icon: PiggyBankIcon,
    title: "Effort turns into earnings",
    description:
      "You review finished work, then approved points convert to allowance at your rate or go toward rewards.",
    points: [
      "Approve, reject, or add a bonus",
      "Your own points-per-dollar rate",
      "A rewards menu you control",
    ],
    accent: "bg-chart-4/20 text-chart-1",
  },
];

const HighlightCard = ({ highlight }: { highlight: Highlight }) => (
  <Card className="h-full transition-shadow hover:shadow-lg">
    <CardHeader className="gap-4">
      <div
        className={cn(
          "flex size-14 items-center justify-center rounded-xl",
          highlight.accent,
        )}
      >
        <highlight.icon className="size-7" />
      </div>
      <Header4 className="m-0">{highlight.title}</Header4>
    </CardHeader>
    <CardContent className="flex flex-col gap-4">
      <p className="text-muted-foreground">{highlight.description}</p>
      <ul className="flex flex-col gap-2">
        {highlight.points.map((point) => (
          <li key={point} className="flex items-start gap-2">
            <CheckIcon className="mt-0.5 size-5 shrink-0 text-chart-2" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </CardContent>
  </Card>
);

export const LandingHero = () => {
  return (
    <>
      <section className="container mx-auto flex w-full flex-col items-center gap-8 px-4 py-8 md:flex-row">
        <div className="text-center md:w-1/2 md:pr-8 md:text-left">
          <span className="mx-2 inline-block rounded-full border border-highlight/40 bg-highlight/10 px-4 py-1 text-sm font-semibold text-highlight">
            The family chore board
          </span>
          <Header1 className="bg-linear-to-r from-primary to-chart-2 bg-clip-text text-transparent">
            Turning tasks into treasure
          </Header1>
          <Paragraph className="text-center text-xl md:text-left">
            Fambord turns everyday responsibilities into points your kids can
            cash out for allowance or rewards. You set the tasks and what
            they're worth. They do the work, and you sign off.
          </Paragraph>
          <div className="my-8 flex flex-col items-center justify-center gap-4 sm:flex-row md:justify-start">
            <Button asChild variant="primary" size="lg">
              <Link to="/features">
                Explore the features
                <ArrowRightIcon />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/testimonials">See what parents are saying</Link>
            </Button>
          </div>
        </div>
        <div className="md:w-1/2">
          <img
            src="/logos/tree-logo-main.png"
            alt="Fambord logo"
            className="h-auto w-full rounded-lg shadow-lg"
          />
        </div>
      </section>
      <section className="py-16">
        <Header2 className="text-center">
          Less nagging. More doing. Real rewards.
        </Header2>
        <Paragraph className="mx-auto mb-10 max-w-2xl text-center text-muted-foreground">
          Fambord gives everyone in the house a clear role, so chores stop being
          a daily negotiation.
        </Paragraph>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {highlights.map((highlight) => (
            <HighlightCard key={highlight.title} highlight={highlight} />
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Button asChild variant="link" className="text-lg">
            <Link to="/features">
              See the full workflow
              <ArrowRightIcon />
            </Link>
          </Button>
        </div>
      </section>
      <section className="mx-auto max-w-3xl text-center">
        <QuoteIcon
          aria-hidden
          className="mx-auto size-10 rotate-180 text-highlight"
        />
        <blockquote className="mt-4 text-2xl leading-relaxed font-medium">
          “{featuredTestimonial.quote}”
        </blockquote>
        <p className="mt-4 text-muted-foreground">
          {featuredTestimonial.name}, {featuredTestimonial.family}
        </p>
        <Button asChild variant="link" className="mt-2 text-lg">
          <Link to="/testimonials">
            Read more from parents
            <ArrowRightIcon />
          </Link>
        </Button>
      </section>
      <LandingCallToAction
        title="Ready to get your family on board?"
        description="Log in to add your kids, build your first task list, and set the rate their points are worth."
      />
    </>
  );
};
