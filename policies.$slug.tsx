import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";

export const Route = createFileRoute("/policies/$slug")({
  head: () => ({
    meta: [
      { title: "Policy — Bahuu Seva Foundation" },
      { name: "description", content: "Foundation policy document." },
    ],
  }),
  component: Policy,
});

const CONTENT: Record<string, { title: string; hindi: string; body: string }> = {
  privacy: {
    title: "Privacy Policy",
    hindi: "गोपनीयता नीति",
    body: "Bahuu Seva Foundation collects only the information required to process membership applications and donations. Sensitive documents such as identity proofs are stored in private, encrypted storage and are accessible only to authorised administrators. We do not sell or share personal data with third parties.",
  },
  terms: {
    title: "Terms & Conditions",
    hindi: "नियम एवं शर्तें",
    body: "By using this website or applying for membership, you agree to abide by the rules, code of conduct and constitution of Bahuu Seva Foundation. Misrepresentation of information may lead to cancellation of membership.",
  },
  refund: {
    title: "Refund & Cancellation Policy",
    hindi: "रिफंड एवं रद्दीकरण नीति",
    body: "Application fees are non-refundable once the application has been reviewed. Refund requests raised within 24 hours of payment, prior to review, will be considered in exceptional circumstances at the discretion of the Foundation.",
  },
  donation: {
    title: "Donation Policy",
    hindi: "दान नीति",
    body: "All donations are used towards the Foundation's stated objectives. Digital receipts are issued after verified payment. 80G tax deduction is not offered unless the Foundation holds valid applicable approval on record.",
  },
};

function Policy() {
  const { slug } = Route.useParams();
  const c = CONTENT[slug] ?? { title: "Policy", hindi: "", body: "Content pending." };
  return (
    <PageShell>
      <PageHeader eyebrow="Policy" hindi={c.hindi} title={c.title} />
      <section className="mx-auto max-w-3xl px-4 py-16">
        <div className="glass rounded-3xl p-8 text-muted-foreground leading-relaxed">
          {c.body}
          <p className="mt-4 text-xs">This document is a starting placeholder and will be finalised by the Foundation's legal advisor.</p>
        </div>
      </section>
    </PageShell>
  );
}
