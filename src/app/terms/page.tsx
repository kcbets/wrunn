import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of service for using the wrunn website, demos, and examples.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <LegalSection title="Using the site">
        <p>
          By using wrunn.com, you agree to these terms. You may browse the site and use the demos for lawful purposes. You may not interfere with the site, attempt to access it without authorization, or use it to send unlawful or misleading material.
        </p>
      </LegalSection>
      <LegalSection title="Demos and examples">
        <p>
          Product demos, sample passes, chef examples, dishes, photos, and reported figures on this site are illustrations. They are not a promise of a particular result, a live customer report, or an offer of a specific commercial arrangement.
        </p>
      </LegalSection>
      <LegalSection title="Intellectual property">
        <p>
          The wrunn name, wordmark, site design, and original site content belong to wrunn or its licensors. You may not copy, modify, or reuse them except as needed to view the site, unless we give written permission.
        </p>
      </LegalSection>
      <LegalSection title="Third-party services">
        <p>
          Some experiences may link to Apple Wallet or other third-party services. Those services are governed by their own terms. We are not responsible for third-party sites or services.
        </p>
      </LegalSection>
      <LegalSection title="Disclaimer and limitation of liability">
        <p>
          The site is provided as is. To the fullest extent permitted by law, wrunn is not liable for indirect, incidental, or consequential damages arising from use of the site, demos, or examples. Nothing in these terms limits liability that cannot be limited by law.
        </p>
      </LegalSection>
      <LegalSection title="Changes">
        <p>
          We may update these terms by posting a revised version on this page. Continued use of the site after an update means you accept the revised terms.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
