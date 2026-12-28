import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How wrunn handles website visits, inquiry forms, and aggregate wallet pass reporting.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <LegalSection title="Who we are">
        <p>
          This policy explains how wrunn handles information when you visit wrunn.com, send an inquiry, or review reporting from an Apple Wallet pass experience.
        </p>
      </LegalSection>
      <LegalSection title="Website visits">
        <p>
          When you visit the site, our hosting provider may process standard technical data such as IP address, browser type, pages requested, and the time of the request. We also use Vercel Web Analytics to understand aggregate traffic, including page visits and referring sites. Analytics events do not include names, emails, LinkedIn URLs, or message text from forms. We use that information to operate the site, keep it secure, and understand aggregate traffic.
        </p>
      </LegalSection>
      <LegalSection title="Contact and guide inquiries">
        <p>
          If you submit a contact form, meeting request, custom pass request, Wallet Pass 101 guide request, or partnership inquiry, we receive the details you enter. That can include your name, company, email, LinkedIn profile, audience size, and the message or request itself. We use those details to respond and to follow up about the request.
        </p>
      </LegalSection>
      <LegalSection title="Wallet pass reporting">
        <p>
          Apple Wallet pass reporting is aggregate and event-level. It can include pass adds, removals, card scans, and button taps. It does not tell us that a specific person merely opened or looked at a pass. We use this reporting to measure how a pass experience is used.
        </p>
      </LegalSection>
      <LegalSection title="Sharing and retention">
        <p>
          We do not sell personal information. We may share information with service providers who help us host the site, deliver form submissions, or operate pass reporting, and only as needed for those services. We keep inquiry details for as long as needed to respond and to keep ordinary business records.
        </p>
      </LegalSection>
      <LegalSection title="Your choices">
        <p>
          You can ask to access, correct, or delete inquiry details you sent us by using the contact form on this website. You can also control cookies in your browser settings, as described in the Cookie Policy.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
