import Link from "next/link";
import { Hero } from "@/components/layout/Hero";
import { buildPageMetadata } from "@/lib/metadata-helpers";

export const metadata = buildPageMetadata({
  locale: "en",
  title: "Terms and conditions",
  description:
    "Terms and conditions of Second Shot Media. Our agreements on services, payment, delivery and rights, translated from the Dutch.",
  path: "/algemene-voorwaarden/",
});

// Translation of src/app/(nl)/algemene-voorwaarden/page.tsx. Change both when the terms change.
const articles: { title: string; clauses: string[] }[] = [
  {
    title: "1. Definitions",
    clauses: [
      "1.1 Client: the natural person or legal entity that enters into an agreement with Second Shot Media.",
      "1.2 Contractor: Second Shot Media, established at Cambridgelaan 293, Utrecht, registered with the Dutch Chamber of Commerce (Kamer van Koophandel) under number 92016421.",
      "1.3 Agreement: the agreement between Client and Contractor concerning the supply of services or products.",
    ],
  },
  {
    title: "2. Applicability",
    clauses: [
      "2.1 These terms and conditions apply to all offers, quotes, assignments and agreements between Contractor and Client.",
      "2.2 Deviations from these terms and conditions are only valid if agreed in writing.",
    ],
  },
  {
    title: "3. Quotes and agreement",
    clauses: [
      "3.1 All quotes from Contractor are without obligation and valid for 30 days, unless stated otherwise.",
      "3.2 An agreement is concluded upon written acceptance by Client or written confirmation by Contractor.",
    ],
  },
  {
    title: "4. Payment",
    clauses: [
      "4.1 Payments must be made within 30 days of the invoice date, unless agreed otherwise.",
      "4.2 If payment is not made on time, Client is in default by operation of law and Contractor is entitled to charge statutory interest and collection costs.",
    ],
  },
  {
    title: "5. Cancellation and changes",
    clauses: [
      "5.1 If Client cancels between the conclusion of the agreement and 14 days before the agreed date, costs already incurred will be charged, up to a maximum of 50% of the total amount.",
      "5.2 If Client cancels less than 14 days before the agreed date, 50% of the total amount will be charged.",
      "5.3 If Client cancels less than 48 hours before the agreed date, 100% of the total amount will be charged.",
      "5.4 Changes to an assignment must be communicated in writing and may involve additional costs.",
    ],
  },
  {
    title: "6. Delivery",
    clauses: [
      "6.1 Contractor aims to deliver within the agreed period, but cannot be held liable for delays beyond its control.",
      "6.2 Contractor delivers photos and videos in an agreed format and resolution.",
    ],
  },
  {
    title: "7. Intellectual property",
    clauses: [
      "7.1 All images delivered by Contractor remain the property of Contractor, unless agreed otherwise in writing.",
      "7.2 Client obtains a licence for the agreed use of the images. Images may not be altered or resold without the written permission of Contractor.",
      "7.3 Contractor has the right to sell the images made to third parties, unless agreed otherwise in writing.",
      "7.4 Contractor has the right to use the images for promotional purposes, such as portfolio, website and social media, unless agreed otherwise in writing.",
      "7.5 Contractor is not liable for infringement of copyrights or portrait rights of third parties resulting from Client's use of the images.",
      "7.6 Where possible, Client will try to credit Contractor by name when using the images.",
    ],
  },
  {
    title: "8. Liability",
    clauses: [
      "8.1 Contractor is not liable for damage caused by incorrect or incomplete information provided by Client.",
      "8.2 The liability of Contractor is limited to the invoice amount of the assignment.",
    ],
  },
  {
    title: "9. Complaints",
    clauses: [
      "9.1 Complaints must be reported in writing within 7 days of delivery.",
      "9.2 If a complaint is justified, Contractor will provide a suitable solution within reason.",
    ],
  },
  {
    title: "10. Force majeure",
    clauses: [
      "10.1 Contractor is not liable for delay or non-performance of obligations due to force majeure, including illness, technical failures or extreme weather conditions.",
      "10.2 In the event of force majeure, the obligations of the Photographer may, in consultation with Client, be taken over by a fellow photographer. This photographer is appointed by the Photographer.",
      "10.3 If, when the force majeure occurs, the Photographer has already partially fulfilled his obligations or will only be able to fulfil them partially, he is entitled to invoice the part of the services already delivered separately, including the expenses incurred, and Client is obliged to pay this invoice.",
    ],
  },
  {
    title: "11. Applicable law",
    clauses: ["11.1 All agreements are governed by Dutch law."],
  },
  {
    title: "12. Privacy and data protection",
    clauses: [
      "12.1 Contractor treats all personal data confidentially and in accordance with the GDPR.",
      "12.2 Contractor is not responsible for obtaining individual consent from the persons recorded for the use of their images, and assumes that Client has done so, unless agreed otherwise in writing.",
    ],
  },
  {
    title: "13. Revisions and adjustments",
    clauses: [
      "13.1 The agreement includes one (1) round of revisions for videos as standard, unless agreed otherwise in writing. A second round of revisions is possible on the adjustments made in the first round of revisions.",
      "13.2 Adjustments outside the included rounds of revisions are considered additional work and are charged separately.",
      "13.3 Revisions are limited to small changes, such as colour corrections, text changes and simple edits. Major adjustments or changes to the original assignment are not covered by the rounds of revisions and are considered additional work.",
      "13.4 All revision requests must be submitted in writing within seven (7) days of delivery of the draft material. Revision requests submitted after this period may be invoiced as additional work.",
    ],
  },
  {
    title: "14. Other provisions",
    clauses: [
      "14.1 Contractor will not photograph or film at locations with lasers if the safety of the camera equipment is not taken into account.",
    ],
  },
  {
    title: "15. Final provisions",
    clauses: [
      "15.1 If a provision in these terms and conditions proves invalid, the remaining provisions remain in full force.",
      "15.2 By agreeing to an assignment, Client also declares to agree to these terms and conditions.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero locale="en" title="Terms and conditions" subtitle="Clear agreements, good cooperation." showCta={false} />

      <section className="container py-16 px-6 md:px-12 max-w-4xl mx-auto">
        <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
          <p className="border-l-2 border-primary pl-6">
            This is a translation for your convenience. The{" "}
            <Link href="/algemene-voorwaarden/" hrefLang="nl" className="underline underline-offset-4">
              Dutch version
            </Link>{" "}
            is the official text.
          </p>

          {articles.map((article) => (
            <div key={article.title}>
              <h2 className="text-xl font-bold mb-2">{article.title}</h2>
              {article.clauses.map((clause) => (
                <p key={clause.slice(0, 5)}>{clause}</p>
              ))}
            </div>
          ))}

          <div className="pt-8 text-sm text-muted-foreground">
            <p>Last updated: 27 October 2025</p>
          </div>
        </div>
      </section>
    </div>
  );
}
