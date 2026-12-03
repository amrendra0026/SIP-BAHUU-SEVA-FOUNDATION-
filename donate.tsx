import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Smartphone, CreditCard, Building2, ShieldCheck, HeartHandshake, Loader2, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Donate — Bahuu Seva Foundation" },
      { name: "description", content: "Support education, healthcare, food relief and emergency response across Gujarat and Bihar." },
    ],
  }),
  component: Donate,
});

const AMOUNTS = [101, 501, 1100, 2100, 5100];
const CAUSES = [
  "Education",
  "Healthcare",
  "Food Support",
  "Rural Development",
  "Emergency Relief",
  "General Social Welfare",
];

function Donate() {
  const navigate = useNavigate();
  const [amt, setAmt] = useState(501);
  const [custom, setCustom] = useState("");
  const [cause, setCause] = useState("General Social Welfare");
  const [method, setMethod] = useState("upi");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pan, setPan] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [done, setDone] = useState<{ receipt: string; amount: number } | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUserId(data.user?.id ?? null);
      if (data.user?.email) setEmail(data.user.email);
    });
  }, []);

  const finalAmt = custom ? Number(custom) : amt;

  const submit = async () => {
    if (!name || !email || !finalAmt || finalAmt < 1) return toast.error("Please fill name, email and a valid amount.");
    setSubmitting(true);
    try {
      const { data, error } = await supabase.from("donations").insert({
        user_id: userId, donor_name: name, donor_email: email, donor_phone: phone || null,
        pan: pan || null, amount: finalAmt, cause, payment_method: method, message: message || null,
        payment_status: "pending",
      }).select("receipt_number").single();
      if (error) throw error;
      setDone({ receipt: data.receipt_number, amount: finalAmt });
      toast.success("Donation captured. Awaiting payment verification.");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to save");
    } finally { setSubmitting(false); }
  };

  if (done) {
    return (
      <PageShell>
        <PageHeader eyebrow="Thank you" hindi="धन्यवाद" title="Your contribution matters." />
        <section className="mx-auto max-w-2xl px-4 py-16">
          <div className="glass rounded-3xl p-8 text-center">
            <div className="mx-auto h-16 w-16 rounded-full gradient-emerald grid place-items-center text-white shadow-elegant"><Check className="h-8 w-8" /></div>
            <h2 className="mt-6 text-2xl font-display font-bold text-navy">Donation recorded</h2>
            <p className="mt-2 text-muted-foreground">Amount: <strong className="text-navy">₹ {done.amount.toLocaleString("en-IN")}</strong></p>
            <div className="mt-6 rounded-2xl bg-secondary p-5">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Receipt Number</div>
              <div className="mt-1 font-mono font-bold text-navy text-lg">{done.receipt}</div>
            </div>
            <p className="mt-6 text-xs text-muted-foreground">A digital receipt will be issued once payment verification is completed by administrators.</p>
            <div className="mt-6"><Button variant="saffron" onClick={() => navigate({ to: "/" })}>Back to Home</Button></div>
          </div>
        </section>
      </PageShell>
    );
  }


  return (
    <PageShell>
      <PageHeader
        eyebrow="Donate Now"
        hindi="आपका दान, हमारा संकल्प"
        title="Support the seva."
        description="Your donation directly powers programs on the ground. Choose a cause and give what feels right."
      />

      <section className="mx-auto max-w-5xl px-4 py-16 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass rounded-3xl p-6 sm:p-8 space-y-8">
          <div>
            <h3 className="font-display font-bold text-navy text-xl mb-3">Choose amount</h3>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {AMOUNTS.map((a) => (
                <button
                  key={a}
                  onClick={() => { setAmt(a); setCustom(""); }}
                  className={cn(
                    "rounded-2xl border py-4 font-semibold transition",
                    amt === a && !custom
                      ? "gradient-saffron text-white border-transparent shadow-md"
                      : "border-border bg-card hover:bg-secondary",
                  )}
                >
                  ₹ {a.toLocaleString("en-IN")}
                </button>
              ))}
            </div>
            <div className="mt-3">
              <Label className="text-sm">Custom Amount (₹)</Label>
              <Input
                type="number"
                min={1}
                value={custom}
                onChange={(e) => setCustom(e.target.value)}
                placeholder="Enter any amount"
                className="mt-1"
              />
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-navy text-xl mb-3">Select cause</h3>
            <div className="grid sm:grid-cols-2 gap-2">
              {CAUSES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCause(c)}
                  className={cn(
                    "rounded-2xl border p-3 text-sm text-left transition",
                    cause === c ? "border-emerald bg-emerald/5 shadow-sm" : "border-border hover:bg-secondary",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>


          <div>
            <h3 className="font-display font-bold text-navy text-xl mb-3">Donor details</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><Label>Full Name</Label><Input className="mt-1" value={name} onChange={(e) => setName(e.target.value)} /></div>
              <div><Label>Mobile</Label><Input className="mt-1" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
              <div className="sm:col-span-2"><Label>Email</Label><Input className="mt-1" type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
              <div className="sm:col-span-2"><Label>PAN (for 80G, optional)</Label><Input className="mt-1" value={pan} onChange={(e) => setPan(e.target.value.toUpperCase())} maxLength={10} /></div>
              <div className="sm:col-span-2"><Label>Message (optional)</Label><Textarea className="mt-1" rows={2} value={message} onChange={(e) => setMessage(e.target.value)} /></div>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-navy text-xl mb-3">Payment method</h3>
            <div className="grid sm:grid-cols-3 gap-2">
              {[
                { v: "upi", l: "UPI", icon: Smartphone },
                { v: "card", l: "Card", icon: CreditCard },
                { v: "netbanking", l: "Net Banking", icon: Building2 },
              ].map((m) => (
                <button
                  key={m.v}
                  onClick={() => setMethod(m.v)}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border p-4 text-left transition",
                    method === m.v ? "border-saffron bg-saffron/5 shadow-md" : "border-border hover:bg-secondary",
                  )}
                >
                  <m.icon className="h-5 w-5 text-navy" />
                  <span className="font-medium">{m.l}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <aside className="glass rounded-3xl p-6 sm:p-8 h-fit lg:sticky lg:top-28">
          <div className="flex items-center gap-2 text-saffron-deep">
            <HeartHandshake className="h-5 w-5" />
            <span className="text-xs uppercase tracking-widest">Summary</span>
          </div>
          <div className="mt-4 space-y-3 text-sm">
            <Row label="Cause" value={cause} />
            <Row label="Method" value={method.toUpperCase()} />
            <Row label="Amount" value={`₹ ${(finalAmt || 0).toLocaleString("en-IN")}`} strong />
          </div>
          <Button
            variant="hero"
            size="lg"
            className="w-full mt-6"
            onClick={submit}
            disabled={submitting}
          >
            {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Donate ₹ {(finalAmt || 0).toLocaleString("en-IN")}
          </Button>
          <div className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald mt-0.5" />
            <p>Secure payment. Digital receipt will be issued after verified payment. 80G tax deduction is not claimed unless the Foundation has valid approval on record.</p>
          </div>
        </aside>
      </section>
    </PageShell>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className={cn(strong && "font-semibold text-navy text-base")}>{value}</span>
    </div>
  );
}
