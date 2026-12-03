import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Mail, Phone } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Bahuu Seva Foundation" },
      { name: "description", content: "Reach out to the head office in Gujarat or the state unit in Bihar." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <PageShell>
      <PageHeader eyebrow="Get in touch" hindi="संपर्क करें" title="We would love to hear from you." />

      <section className="mx-auto max-w-6xl px-4 py-16 grid lg:grid-cols-3 gap-6">
        <form
          className="lg:col-span-2 glass rounded-3xl p-6 sm:p-8 space-y-4"
          onSubmit={(e) => { e.preventDefault(); toast.success("Message sent (demo). Backend wiring pending."); }}
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div><Label>Name</Label><Input className="mt-1" required /></div>
            <div><Label>Mobile Number</Label><Input className="mt-1" type="tel" required /></div>
            <div><Label>Email</Label><Input className="mt-1" type="email" required /></div>
            <div>
              <Label>State</Label>
              <Select><SelectTrigger className="mt-1"><SelectValue placeholder="Select state" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="gujarat">Gujarat</SelectItem>
                  <SelectItem value="bihar">Bihar</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div><Label>Subject</Label><Input className="mt-1" required /></div>
          <div><Label>Message</Label><Textarea className="mt-1" rows={5} required /></div>
          <Button variant="saffron" size="lg" type="submit">Send Message</Button>
        </form>

        <aside className="space-y-4">
          <OfficeCard title="Head Office — Gujarat" hindi="मुख्य कार्यालय" />
          <OfficeCard title="State Unit — Bihar" hindi="राज्य इकाई" />
        </aside>
      </section>
    </PageShell>
  );
}

function OfficeCard({ title, hindi }: { title: string; hindi: string }) {
  return (
    <div className="glass rounded-3xl p-6">
      <p className="font-devanagari text-saffron-deep text-sm">{hindi}</p>
      <h3 className="font-display font-bold text-navy text-lg">{title}</h3>
      <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
        <li className="flex gap-3"><MapPin className="h-4 w-4 shrink-0 mt-0.5 text-saffron-deep" /> Address to be updated by admin</li>
        <li className="flex gap-3 items-center"><Phone className="h-4 w-4 shrink-0 text-saffron-deep" /> +91 — to be updated</li>
        <li className="flex gap-3 items-center"><Mail className="h-4 w-4 shrink-0 text-saffron-deep" /> info@bahuuseva.org</li>
      </ul>
    </div>
  );
}
