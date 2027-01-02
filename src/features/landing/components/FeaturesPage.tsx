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
import {
  taskCategoryIcons,
  taskFrequencyIcons,
} from "@/features/tasks/components/task-icons";
import { TaskCategory, TaskFrequency } from "@/features/tasks/types";
import { Link } from "@tanstack/react-router";
import {
  BadgeCheckIcon,
  CircleCheckBigIcon,
  GiftIcon,
  ListTodoIcon,
  type LucideIcon,
  PiggyBankIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react";
import type { ReactNode } from "react";

type StepOwner = "You" | "Your kids" | "Together";

interface WorkflowStep {
  title: string;
  owner: StepOwner;
  icon: LucideIcon;
  description: string;
}

const workflowSteps: WorkflowStep[] = [
  {
    title: "Set up your family",
    owner: "You",
    icon: UsersIcon,
    description:
      "Add a profile for each kid and let them pick an avatar. Then set your conversion rate: how many points add up to one dollar. You can adjust it any time as your kids grow.",
  },
  {
    title: "Build the task list",
    owner: "You",
    icon: ListTodoIcon,
    description:
      "Create tasks with a point value, a category, and a schedule. Start from presets for common chores, then assign each task to one kid or split it across several.",
  },
  {
    title: "Kids get to work",
    owner: "Your kids",
    icon: CircleCheckBigIcon,
    description:
      "Each kid gets a personal dashboard with their assigned tasks and running point total. When a job is done, they mark it complete. Fewer reminders from you, more ownership from them.",
  },
  {
    title: "You review and approve",
    owner: "You",
    icon: BadgeCheckIcon,
    description:
      "Completed tasks land in your approval queue. Approve or reject, add bonus points for extra effort, and leave a note so they know why. Busy week? Approve a whole batch at once.",
  },
  {
    title: "Points pay out",
    owner: "Together",
    icon: PiggyBankIcon,
    description:
      "Approved points build up on each kid's profile. Cash them out to the piggy bank at your rate, or let them save toward rewards you've put on the menu.",
  },
];

const ownerStyles: Record<StepOwner, string> = {
  You: "bg-primary/10 text-primary",
  "Your kids": "bg-chart-2/15 text-chart-2",
  Together: "bg-chart-4/20 text-chart-1",
};

const toLabel = (value: string) =>
  value.charAt(0) + value.slice(1).toLowerCase();

const IconChip = ({
  icon: Icon,
  label,
}: {
  icon: LucideIcon;
  label: string;
}) => (
  <li className="flex items-center gap-1.5 rounded-full border bg-background px-3 py-1 text-sm">
    <Icon className="size-4 text-highlight" />
    {label}
  </li>
);

const FeatureCard = ({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  children?: ReactNode;
}) => (
  <Card className="h-full">
    <CardHeader className="flex items-center gap-3">
      <div className="rounded-lg bg-highlight/15 p-2">
        <Icon className="size-6 text-highlight" />
      </div>
      <Header4 className="m-0 text-xl">{title}</Header4>
    </CardHeader>
    <CardContent className="flex flex-col gap-4">
      <p className="text-muted-foreground">{description}</p>
      {children}
    </CardContent>
  </Card>
);

const WorkflowSection = () => (
  <section className="my-16">
    <Header2 className="text-center">
      From to-do to payday in five steps
    </Header2>
    <Paragraph className="mx-auto mb-10 max-w-2xl text-center text-muted-foreground">
      Fambord splits the work the way it should be split: you set the
      expectations and sign off, your kids handle the doing.
    </Paragraph>
    <ol className="relative mx-auto flex max-w-3xl flex-col gap-8">
      <div
        aria-hidden
        className="absolute top-6 bottom-6 left-6 w-0.5 bg-linear-to-b from-primary to-chart-2"
      />
      {workflowSteps.map((step, index) => (
        <li key={step.title} className="relative flex gap-6">
          <div className="z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground shadow-md">
            {index + 1}
          </div>
          <Card className="flex-1 gap-2">
            <CardHeader className="flex flex-wrap items-center gap-3">
              <step.icon className="size-6 text-highlight" />
              <Header4 className="m-0 text-xl">{step.title}</Header4>
              <span
                className={cn(
                  "ml-auto rounded-full px-3 py-0.5 text-xs font-semibold",
                  ownerStyles[step.owner],
                )}
              >
                {step.owner}
              </span>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{step.description}</p>
            </CardContent>
          </Card>
        </li>
      ))}
    </ol>
  </section>
);

const DetailsSection = () => (
  <section className="my-16">
    <Header2 className="text-center">The details that make it stick</Header2>
    <Paragraph className="mx-auto mb-10 max-w-2xl text-center text-muted-foreground">
      A chore chart works for about a week. These are the pieces that keep
      Fambord working long after the novelty wears off.
    </Paragraph>
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      <FeatureCard
        icon={ListTodoIcon}
        title="More than chores"
        description="Sort tasks by category so homework and helping a sibling get the same recognition as taking out the trash."
      >
        <ul className="flex flex-wrap gap-2">
          {Object.values(TaskCategory).map((category) => (
            <IconChip
              key={category}
              icon={taskCategoryIcons[category]}
              label={toLabel(category)}
            />
          ))}
        </ul>
      </FeatureCard>
      <FeatureCard
        icon={taskFrequencyIcons[TaskFrequency.Weekly]}
        title="Schedules that repeat"
        description="Set up a routine once and it keeps coming back. Use one-off tasks for the odd job and repeatable ones for anything that can be done again and again."
      >
        <ul className="flex flex-wrap gap-2">
          {Object.values(TaskFrequency).map((frequency) => (
            <IconChip
              key={frequency}
              icon={taskFrequencyIcons[frequency]}
              label={toLabel(frequency)}
            />
          ))}
        </ul>
      </FeatureCard>
      <FeatureCard
        icon={BadgeCheckIcon}
        title="Nothing counts until you sign off"
        description="Every completed task waits for a parent's approval. Reward extra effort with bonus points, or send it back with a note explaining what “done” really means."
      />
      <FeatureCard
        icon={PiggyBankIcon}
        title="Points with real value"
        description="Pick your own points-per-dollar rate. Kids can see exactly what their effort is worth, which opens the door to real conversations about earning and saving."
      />
      <FeatureCard
        icon={GiftIcon}
        title="Rewards worth working for"
        description="Build a menu of rewards with their own point prices: a later bedtime, picking Friday's movie, a trip for ice cream. You decide what's on it."
      />
      <FeatureCard
        icon={ShieldCheckIcon}
        title="The right view for everyone"
        description="Parents get the tools to manage tasks, approvals, and settings. Kids get a focused dashboard with just their tasks and progress, and no way to approve their own work."
      />
    </div>
  </section>
);

export const FeaturesPage = () => {
  return (
    <>
      <section className="mx-auto max-w-3xl py-12 text-center">
        <Header1 className="bg-linear-to-r from-primary to-chart-2 bg-clip-text text-transparent">
          How Fambord works
        </Header1>
        <Paragraph className="text-center text-xl text-muted-foreground">
          One shared board for chores, schoolwork, and everything in between.
          You decide what needs doing and what it's worth. Your kids see exactly
          what's expected, check it off, and watch their effort add up.
        </Paragraph>
      </section>
      <WorkflowSection />
      <DetailsSection />
      <LandingCallToAction
        title="Ready to put your family on the board?"
        description="Log in to set up your kids, build your first task list, and see how quickly a routine takes hold."
        actions={
          <Button asChild variant="outline" size="lg">
            <Link to="/testimonials">Hear from other parents</Link>
          </Button>
        }
      />
    </>
  );
};
