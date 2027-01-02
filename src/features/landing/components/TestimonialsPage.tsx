import { Button } from "@/common/ui/actions/button";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/common/ui/display/avatar";
import { Card, CardContent, CardFooter } from "@/common/ui/surfaces/card";
import { Header1, Paragraph } from "@/common/ui/typography/typography";
import { cn } from "@/common/utils/classNames";
import { LandingCallToAction } from "@/features/landing/components/LandingCallToAction";
import {
  featuredTestimonial,
  testimonials,
} from "@/features/landing/testimonials";
import type { Testimonial } from "@/features/landing/types";
import { Link } from "@tanstack/react-router";
import { QuoteIcon } from "lucide-react";

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part.charAt(0))
    .filter((char) => char === char.toUpperCase())
    .join("")
    .slice(0, 2);

const TestimonialAuthor = ({
  testimonial,
  className,
}: {
  testimonial: Testimonial;
  className?: string;
}) => (
  <div className={cn("flex items-center gap-3", className)}>
    <Avatar className="size-12 border-2 border-highlight/40">
      <AvatarImage src={testimonial.avatarUrl} alt="" />
      <AvatarFallback>{getInitials(testimonial.name)}</AvatarFallback>
    </Avatar>
    <div className="text-left">
      <div className="font-semibold">{testimonial.name}</div>
      <div className="text-sm text-muted-foreground">{testimonial.family}</div>
    </div>
  </div>
);

const FeaturedTestimonial = ({ testimonial }: { testimonial: Testimonial }) => (
  <figure className="relative mx-auto my-12 max-w-4xl overflow-hidden rounded-2xl bg-linear-to-br from-primary to-chart-2 p-8 text-primary-foreground shadow-lg md:p-12">
    <QuoteIcon
      aria-hidden
      className="absolute -top-2 right-4 size-32 rotate-180 opacity-15"
    />
    <blockquote className="relative text-xl leading-relaxed font-medium md:text-2xl">
      “{testimonial.quote}”
    </blockquote>
    <figcaption className="relative mt-8">
      <TestimonialAuthor
        testimonial={testimonial}
        className="[&_div]:text-primary-foreground"
      />
    </figcaption>
  </figure>
);

const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => (
  <Card className="h-full justify-between break-inside-avoid">
    <CardContent className="flex flex-col gap-3">
      <QuoteIcon aria-hidden className="size-6 rotate-180 text-highlight" />
      <blockquote className="text-lg leading-relaxed">
        {testimonial.quote}
      </blockquote>
    </CardContent>
    <CardFooter className="border-t pt-4">
      <TestimonialAuthor testimonial={testimonial} />
    </CardFooter>
  </Card>
);

export const TestimonialsPage = () => {
  return (
    <>
      <section className="mx-auto max-w-3xl pt-12 text-center">
        <Header1 className="bg-linear-to-r from-primary to-chart-2 bg-clip-text text-transparent">
          Parents, in their own words
        </Header1>
        <Paragraph className="text-center text-xl text-muted-foreground">
          Every family runs a little differently. Here's how a few of them use
          Fambord to keep the house running and teach their kids that effort
          pays off.
        </Paragraph>
      </section>
      <FeaturedTestimonial testimonial={featuredTestimonial} />
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.name} testimonial={testimonial} />
        ))}
      </section>
      <LandingCallToAction
        title="Your family could be next"
        description="See the full workflow, or log in and set up your first task list tonight."
        actions={
          <Button asChild variant="outline" size="lg">
            <Link to="/features">See how it works</Link>
          </Button>
        }
      />
    </>
  );
};
