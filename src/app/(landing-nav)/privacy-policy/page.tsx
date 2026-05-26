import { GenericPage } from "@/components/generic-page";

export default function PrivacyPolicyPage() {
  return (
    <GenericPage
      variant="thin"
      titleEle="Privacy Policy"
      subtitleEle="How ByteFight collects, uses, and protects your information"
      className="pb-10"
    >
      <div className="space-y-6 text-muted-foreground">
        <section className="space-y-2">
          <h2 className="text-2xl font-semibold text-foreground">
            Information We Collect
          </h2>
          <p>
            We may collect account information you provide (such as name, email
            address, and profile details), competition activity, and technical
            information needed to operate the platform.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-2xl font-semibold text-foreground">
            How We Use Information
          </h2>
          <p>
            We use collected information to run ByteFight events, authenticate
            users, communicate important updates, improve features, and maintain
            platform security and reliability.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-2xl font-semibold text-foreground">Data Sharing</h2>
          <p>
            We do not sell personal data. Information may be shared only with
            trusted service providers required to operate ByteFight or when
            required by law.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-2xl font-semibold text-foreground">Your Choices</h2>
          <p>
            You can request correction or deletion of your personal information.
            Contact us at{" "}
            <a
              className="underline hover:text-foreground"
              href="mailto:tkwok7@gatech.edu"
              aria-label="Email ByteFight for privacy-related requests"
            >
              tkwok7@gatech.edu
            </a>{" "}
            for privacy-related requests.
          </p>
        </section>
      </div>
    </GenericPage>
  );
}
