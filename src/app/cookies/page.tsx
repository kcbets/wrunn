import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Cookies",
  description: "How wrunn uses essential cookies and how to manage cookies in your browser.",
};

export default function CookiesPage() {
  return (
    <LegalPage title="Cookie Policy">
      <LegalSection title="What cookies are">
        <p>
          Cookies are small files stored by your browser. They can help a site remember a session, keep a form secure, or understand aggregate visits.
        </p>
      </LegalSection>
      <LegalSection title="Essential cookies">
        <p>
          wrunn may use essential cookies or similar browser storage that the site needs in order to load pages, protect forms, and keep the service working. These are not used to build an advertising profile.
        </p>
      </LegalSection>
      <LegalSection title="Analytics cookies">
        <p>
          wrunn uses Vercel Web Analytics to understand aggregate visits, such as which pages are viewed and which sites referred the visit. This analytics setup is not used to identify you for advertising, and it does not collect names, emails, or form contents. This site does not load a separate advertising cookie network.
        </p>
      </LegalSection>
      <LegalSection title="Managing cookies">
        <p>
          You can block or delete cookies in your browser settings. Blocking essential cookies may affect how some pages or forms work. Browser controls differ by browser, and the help pages for your browser explain the current steps.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
