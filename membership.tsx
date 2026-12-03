import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Check, ArrowLeft, ArrowRight, Upload, ShieldCheck, CreditCard, Smartphone, Building2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Membership Application — Bahuu Seva Foundation" },
      { name: "description", content: "Apply for membership or volunteer role at Bahuu Seva Foundation. Multi-step secure application form." },
    ],
  }),
  component: Membership,
});

const STEPS = ["Personal Details","Address","Information","Foundation Role","Documents","Declaration","Payment"] as const;

type FormData = {
  full_name: string; father_name: string; dob: string; gender: string;
  phone: string; email: string;
  address_line1: string; state: string; district: string; block: string; city: string; pincode: string;
  occupation: string; education: string; blood_group: string; aadhaar: string;
  foundation_role: string; motivation: string;
  agree: boolean;
};

const initial: FormData = {
  full_name: "", father_name: "", dob: "", gender: "",
  phone: "", email: "",
  address_line1: "", state: "", district: "", block: "", city: "", pincode: "",
  occupation: "", education: "", blood_group: "", aadhaar: "",
  foundation_role: "volunteer", motivation: "",
  agree: false,
};

function Membership() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(initial);
  const [photo, setPhoto] = useState<File | null>(null);
  const [idDoc, setIdDoc] = useState<File | null>(null);
  const [suppDoc, setSuppDoc] = useState<File | null>(null);
  const [payMethod, setPayMethod] = useState("upi");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<{ appNo: string } | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUserId(data.user?.id ?? null);
      if (data.user?.email) setData((d) => ({ ...d, email: data.user!.email ?? "" }));
    });
  }, []);

  const set = <K extends keyof FormData>(k: K, v: FormData[K]) => setData((d) => ({ ...d, [k]: v }));
  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1));
  const prev = () => setStep((s) => Math.max(0, s - 1));

  const upload = async (file: File | null, folder: string): Promise<string | null> => {
    if (!file || !userId) return null;
    const bucket = folder === "photos" ? "member-photos" : "member-documents";
    const path = `${userId}/${folder}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
    const { error } = await supabase.storage.from(bucket).upload(path, file, { upsert: false });
    if (error) throw error;
    return path;
  };

  const submit = async () => {
    if (!userId) {
      toast.error("Please sign in first to submit your application.");
      navigate({ to: "/auth" });
      return;
    }
    if (!data.agree) return toast.error("Please confirm the declaration.");
    if (!data.full_name || !data.phone || !data.email) return toast.error("Please complete required fields.");
    setSubmitting(true);
    try {
      const [photoPath, idPath, suppPath] = await Promise.all([
        upload(photo, "photos"),
        upload(idDoc, "identity"),
        upload(suppDoc, "supporting"),
      ]);
      const { data: inserted, error } = await supabase.from("membership_applications").insert({
        user_id: userId,
        full_name: data.full_name,
        father_name: data.father_name || null,
        dob: data.dob || null,
        gender: data.gender || null,
        email: data.email,
        phone: data.phone,
        address_line1: data.address_line1 || null,
        state: data.state || null,
        district: data.district || null,
        city: data.city || null,
        pincode: data.pincode || null,
        occupation: data.occupation || null,
        education: data.education || null,
        blood_group: data.blood_group || null,
        aadhaar_last4: data.aadhaar ? data.aadhaar.slice(-4) : null,
        foundation_role: data.foundation_role,
        motivation: data.motivation || null,
        doc_photo_path: photoPath,
        doc_id_path: idPath,
        doc_signature_path: suppPath,
        declaration_accepted: true,
        payment_method: payMethod,
        payment_amount: 101,
        status: "submitted",
      }).select("application_number").single();
      if (error) throw error;
      setDone({ appNo: inserted.application_number });
      toast.success("Application submitted successfully");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Submission failed");
    } finally { setSubmitting(false); }
  };

  if (done) {
    return (
      <PageShell>
        <PageHeader eyebrow="Application Submitted" hindi="आवेदन प्राप्त हुआ" title="Thank you for stepping forward." />
        <section className="mx-auto max-w-2xl px-4 py-16">
          <div className="glass rounded-3xl p-8 text-center">
            <div className="mx-auto h-16 w-16 rounded-full gradient-emerald grid place-items-center text-white shadow-elegant">
              <Check className="h-8 w-8" />
            </div>
            <h2 className="mt-6 text-2xl font-display font-bold text-navy">Application received</h2>
            <p className="mt-2 text-muted-foreground">Save your Application Reference Number to track status.</p>
            <div className="mt-6 rounded-2xl bg-secondary p-5">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Application ID</div>
              <div className="mt-1 font-mono font-bold text-navy text-lg">{done.appNo}</div>
            </div>
            <div className="mt-6 flex gap-3 justify-center">
              <Button variant="saffron" onClick={() => navigate({ to: "/dashboard" })}>Go to My Dashboard</Button>
              <Button variant="outline" onClick={() => navigate({ to: "/track" })}>Track Application</Button>
            </div>
            <p className="mt-6 text-xs text-muted-foreground">
              Payment verification will be completed once your ₹101 application fee is processed. You will be notified when your application is reviewed.
            </p>
          </div>
        </section>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <PageHeader eyebrow="Membership Application" hindi="सदस्यता आवेदन" title="Join Bahuu Seva Foundation"
        description="Complete the secure multi-step application to become a volunteer, member, coordinator or team lead." />

      <section className="mx-auto max-w-4xl px-4 py-12">
        {!userId && (
          <div className="mb-6 rounded-2xl bg-saffron/5 border border-saffron/30 p-4 text-sm flex items-center justify-between gap-3">
            <span>Please sign in to save and submit your application.</span>
            <Button size="sm" variant="saffron" onClick={() => navigate({ to: "/auth" })}>Sign in</Button>
          </div>
        )}

        <ol className="flex flex-wrap gap-2 mb-8">
          {STEPS.map((s, i) => (
            <li key={s} className={cn(
              "flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium border",
              i < step && "bg-emerald text-emerald-foreground border-emerald",
              i === step && "gradient-saffron text-white border-transparent shadow-md",
              i > step && "bg-card text-muted-foreground border-border",
            )}>
              <span className={cn("grid place-items-center h-5 w-5 rounded-full text-[10px]",
                i < step ? "bg-white/20" : i === step ? "bg-white/25" : "bg-secondary")}>
                {i < step ? <Check className="h-3 w-3" /> : i + 1}
              </span>
              <span className="hidden sm:inline">{s}</span>
            </li>
          ))}
        </ol>

        <div className="glass rounded-3xl p-6 sm:p-10">
          {step === 0 && (
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Full Name" required><Input value={data.full_name} onChange={(e) => set("full_name", e.target.value)} placeholder="e.g. Amrendra Kumar" /></Field>
              <Field label="Father / Guardian Name"><Input value={data.father_name} onChange={(e) => set("father_name", e.target.value)} /></Field>
              <Field label="Date of Birth"><Input type="date" value={data.dob} onChange={(e) => set("dob", e.target.value)} /></Field>
              <Field label="Gender">
                <Select value={data.gender} onValueChange={(v) => set("gender", v)}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem><SelectItem value="female">Female</SelectItem><SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Mobile Number" required><Input type="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+91 " maxLength={14} /></Field>
              <Field label="Email Address" required><Input type="email" value={data.email} onChange={(e) => set("email", e.target.value)} /></Field>
            </div>
          )}

          {step === 1 && (
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Full Address" className="sm:col-span-2"><Textarea rows={2} value={data.address_line1} onChange={(e) => set("address_line1", e.target.value)} /></Field>
              <Field label="State" required>
                <Select value={data.state} onValueChange={(v) => set("state", v)}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Gujarat">Gujarat</SelectItem><SelectItem value="Bihar">Bihar</SelectItem><SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="District" required><Input value={data.district} onChange={(e) => set("district", e.target.value)} /></Field>
              <Field label="Block / Taluka"><Input value={data.block} onChange={(e) => set("block", e.target.value)} /></Field>
              <Field label="Village / City"><Input value={data.city} onChange={(e) => set("city", e.target.value)} /></Field>
              <Field label="PIN Code"><Input value={data.pincode} onChange={(e) => set("pincode", e.target.value)} maxLength={6} /></Field>
            </div>
          )}

          {step === 2 && (
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Occupation"><Input value={data.occupation} onChange={(e) => set("occupation", e.target.value)} /></Field>
              <Field label="Educational Qualification"><Input value={data.education} onChange={(e) => set("education", e.target.value)} /></Field>
              <Field label="Blood Group">
                <Select value={data.blood_group} onValueChange={(v) => set("blood_group", v)}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {["A+","A-","B+","B-","AB+","AB-","O+","O-","Unknown"].map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Aadhaar Number (optional)" hint="Only last 4 digits are stored. Full document should be uploaded in Documents step.">
                <Input value={data.aadhaar} onChange={(e) => set("aadhaar", e.target.value)} maxLength={12} placeholder="XXXX XXXX XXXX" />
              </Field>
              <div className="sm:col-span-2 flex items-start gap-3 rounded-2xl bg-secondary p-4 text-xs text-muted-foreground">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald mt-0.5" />
                <p>Sensitive identity information is never displayed publicly. Documents are stored in encrypted private storage.</p>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <Field label="Role you want to apply for" required>
                <RadioGroup value={data.foundation_role} onValueChange={(v) => set("foundation_role", v)} className="grid sm:grid-cols-2 gap-3">
                  {[
                    { v: "volunteer", l: "Volunteer" },
                    { v: "member", l: "Active Member" },
                    { v: "coordinator", l: "Coordinator" },
                    { v: "district", l: "District Team" },
                    { v: "state", l: "State Team" },
                  ].map(r => (
                    <label key={r.v} className={cn("flex items-center gap-3 rounded-2xl border p-4 cursor-pointer transition",
                      data.foundation_role === r.v ? "border-saffron bg-saffron/5" : "border-border hover:bg-secondary")}>
                      <RadioGroupItem value={r.v} />
                      <span className="font-medium">{r.l}</span>
                    </label>
                  ))}
                </RadioGroup>
              </Field>
              <Field label="Why do you want to join Bahuu Seva Foundation?">
                <Textarea rows={4} value={data.motivation} onChange={(e) => set("motivation", e.target.value)} placeholder="Share your motivation..." />
              </Field>
            </div>
          )}

          {step === 4 && (
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Profile Photo" required><FileDrop hint="JPG/PNG • max 2MB" file={photo} onFile={setPhoto} accept="image/*" /></Field>
              <Field label="Identity Document" required><FileDrop hint="PDF/JPG • max 5MB" file={idDoc} onFile={setIdDoc} accept="image/*,application/pdf" /></Field>
              <Field label="Supporting Document (optional)" className="sm:col-span-2"><FileDrop hint="PDF/JPG • max 5MB" file={suppDoc} onFile={setSuppDoc} accept="image/*,application/pdf" /></Field>
              <div className="sm:col-span-2 flex items-start gap-3 rounded-2xl bg-emerald/5 border border-emerald/20 p-4 text-xs text-muted-foreground">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald mt-0.5" />
                <p>Documents are uploaded to private encrypted storage. Only authorised reviewers can view them.</p>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5">
              <div className="rounded-2xl bg-secondary p-5 text-sm text-muted-foreground leading-relaxed">
                I hereby declare that all information provided in this application is true and correct to the best of my knowledge. I agree to abide by the constitution, rules and code of conduct of <strong className="text-navy">Bahuu Seva Foundation</strong>. I understand that any misrepresentation may result in cancellation of my membership.
              </div>
              <label className="flex items-start gap-3 cursor-pointer">
                <Checkbox checked={data.agree} onCheckedChange={(v) => set("agree", !!v)} />
                <span className="text-sm">I confirm the above declaration and agree to the Foundation's rules and policies.</span>
              </label>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-5">
              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  { v: "upi", l: "UPI", icon: Smartphone },
                  { v: "card", l: "Debit / Credit Card", icon: CreditCard },
                  { v: "netbanking", l: "Net Banking", icon: Building2 },
                ].map((m) => (
                  <button key={m.v} type="button" onClick={() => setPayMethod(m.v)}
                    className={cn("flex items-center gap-3 rounded-2xl border p-4 text-left transition",
                      payMethod === m.v ? "border-saffron bg-saffron/5 shadow-md" : "border-border hover:bg-secondary")}>
                    <m.icon className="h-5 w-5 text-navy" />
                    <span className="font-medium">{m.l}</span>
                  </button>
                ))}
              </div>
              <div className="rounded-2xl bg-secondary p-5">
                <div className="flex justify-between text-sm mb-2"><span className="text-muted-foreground">Application Fee</span><span className="font-medium">₹ 101</span></div>
                <div className="border-t border-border mt-3 pt-3 flex justify-between font-semibold"><span>Total</span><span className="text-navy">₹ 101</span></div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl bg-saffron/5 border border-saffron/20 p-4 text-xs text-muted-foreground">
                <ShieldCheck className="h-4 w-4 shrink-0 text-saffron-deep mt-0.5" />
                <p>Payment gateway integration will be enabled by admins. Your application will be saved with a pending payment status; admins will mark it verified after settlement.</p>
              </div>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
            <Button variant="ghost" onClick={prev} disabled={step === 0 || submitting}><ArrowLeft className="h-4 w-4" /> Back</Button>
            {step < STEPS.length - 1 ? (
              <Button variant="saffron" onClick={next}>Continue <ArrowRight className="h-4 w-4" /></Button>
            ) : (
              <Button variant="hero" onClick={submit} disabled={submitting}>
                {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Submit &amp; Pay ₹101 <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Field({ label, required, hint, className, children }: { label: string; required?: boolean; hint?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label className="text-sm font-medium">{label} {required && <span className="text-saffron-deep">*</span>}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function FileDrop({ hint, file, onFile, accept }: { hint: string; file: File | null; onFile: (f: File | null) => void; accept?: string }) {
  return (
    <label className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border p-6 cursor-pointer hover:border-saffron hover:bg-saffron/5 transition">
      <Upload className="h-5 w-5 text-muted-foreground" />
      <span className="text-sm text-muted-foreground">{file ? file.name : "Click or drag to upload"}</span>
      <span className="text-xs text-muted-foreground">{hint}</span>
      <input type="file" accept={accept} className="hidden" onChange={(e) => onFile(e.target.files?.[0] ?? null)} />
    </label>
  );
}
