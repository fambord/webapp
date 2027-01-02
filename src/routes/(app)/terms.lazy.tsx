import { AppLogo } from "@/common/layout/AppLogo";
import {
  HashNav,
  HashSection,
  type HashNavItem,
} from "@/common/layout/HashNavigation";
import { HeaderContainer } from "@/common/layout/HeaderContainer";
import { PageContainer } from "@/common/layout/PageContainer";
import { createLazyFileRoute } from "@tanstack/react-router";

export const Route = createLazyFileRoute("/(app)/terms")({
  component: TermsPage,
});

const NAV_ITEMS: HashNavItem[] = [
  { id: "acceptance", label: "Acceptance" },
  { id: "accounts", label: "Accounts" },
  { id: "points-and-rewards", label: "Points and Rewards" },
  { id: "disclaimer", label: "Disclaimer" },
  { id: "changes", label: "Changes" },
];

function TermsPage() {
  return (
    <>
      <HeaderContainer
        logo={<AppLogo />}
        navigation={<HashNav items={NAV_ITEMS} />}
      />
      <PageContainer
        title="Terms of Service"
        description="Terms of Service"
        className="flex flex-col gap-4"
      >
        <HashSection id="acceptance" title="Acceptance of Terms">
          <p>
            By accessing or using Fambord, you agree to be bound by these Terms
            of Service. If you do not agree to these terms, please do not use
            the service.
          </p>
        </HashSection>
        <HashSection id="use-of-service" title="Use of the Service">
          <p>
            Fambord is provided to help families organize tasks, track points,
            and manage rewards. You agree to use the service only for lawful
            purposes and in a way that does not interfere with other users or
            the operation of the service.
          </p>
        </HashSection>
        <HashSection id="accounts" title="Accounts">
          <p>
            You are responsible for keeping your login details secure and for
            all activity under your account. Parents and guardians are
            responsible for the accounts they create for their children and for
            supervising how those accounts are used.
          </p>
        </HashSection>
        <HashSection id="points-and-rewards" title="Points and Rewards">
          <p>
            Points, conversion rates, and rewards in Fambord are tracked for the
            convenience of your family only. Fambord does not hold, pay, or
            transfer money, and points have no cash value outside of any
            arrangement between family members.
          </p>
        </HashSection>
        <HashSection id="content" title="Your Content">
          <p>
            You keep ownership of the information you enter into Fambord. You
            give us permission to store and process that information only as
            needed to provide the service.
          </p>
        </HashSection>
        <HashSection
          id="disclaimer"
          title="Disclaimer and Limitation of Liability"
        >
          <p>
            The service is provided &quot;as is&quot; and &quot;as
            available&quot;, without warranties of any kind. We do not guarantee
            that the service will be uninterrupted or error-free. To the fullest
            extent permitted by law, we are not liable for any indirect,
            incidental, or consequential damages arising from your use of the
            service.
          </p>
        </HashSection>
        <HashSection id="termination" title="Termination">
          <p>
            We may suspend or terminate access to the service if these terms are
            violated. You may stop using the service at any time.
          </p>
        </HashSection>
        <HashSection id="changes" title="Changes to these Terms">
          <p>
            We reserve the right to modify these terms at any time. Changes will
            be posted on this page, and continued use of the service after
            changes are posted means you accept the updated terms.
          </p>
        </HashSection>
        <HashSection id="contact" title="Contact Information">
          <ul>
            <li>[Company Name]</li>
            <li>[Address]</li>
            <li>[Phone Number]</li>
            <li>[Email Address]</li>
          </ul>
        </HashSection>
      </PageContainer>
    </>
  );
}

export default TermsPage;
