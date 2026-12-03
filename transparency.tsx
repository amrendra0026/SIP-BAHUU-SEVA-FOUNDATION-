import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { FileText, ShieldCheck, Landmark, FileCheck } from "lucide-react";

export const Route = createFileRoute("/transparency")({
  head: () => ({
    meta: [
      { title: "Transparency — Bahuu Seva Foundation" },
      { name: "description", content: "Legal, financial and operational transparency documents of Bahuu Seva Foundation." },
    ],
  }),
  component: Transparency,
});

const SECTIONS = [
  {
    icon: Landmark,
    title: "Legal Registration",
    items: [
      { label: "Registered Name", value: "Bahuu Seva Foundation" },
      { label: "Registration Number", value: "To be updated by admin" },
      { label: "PAN", value: "To be updated by admin" },
      { label: "NGO Darpan ID", value: "To be updated by admin" },
    ],
  },
  {
    icon: ShieldCheck,
    title: "Tax & Compliance",
    items: [
      { label: "12AB Status", value: "Pending / To be updated" },
      { label: "80G Status", value: "Pending / To be updated" },
      { label: "Audit Firm", value: "To be updated" },
    ],
  },
  {
    icon: FileText,
    title: "Annual Reports",
    items: [{ label: "Uploaded reports", value: "No reports uploaded yet" }],
  },
  {
    icon: FileCheck,
    title: "Donation Utilisation",
    items: [{ label: "Latest utilisation summary", value: "Will be published once verified data is available" }],
  },
];

function Transparency() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Transparency"
        hindi="पारदर्शिता"
        title="Every rupee, every action — accountable."
        description="Only verified information uploaded by authorised administrators appears here."
      />
      <section className="mx-auto max-w-5xl px-4 py-16 space-y-6">
        {SECTIONS.map((s) => (
          <div key={s.title} className="glass rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-11 w-11 rounded-2xl gradient-saffron grid place-items-center text-white shadow-md">
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display font-bold text-navy text-xl">{s.title}</h3>
            </div>
            <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
              {s.items.map((it) => (
                <div key={it.label} className="flex justify-between gap-4 border-b border-border pb-2">
                  <dt className="text-sm text-muted-foreground">{it.label}</dt>
                  <dd className="text-sm font-medium text-navy text-right">{it.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
        <p className="text-xs text-muted-foreground text-center mt-8">
          The Foundation does not claim any government approval or certification that is not currently on record.
          All statutory details are configurable and will be published once verified.
        </p>
      </section>
    </PageShell>
  );
}
