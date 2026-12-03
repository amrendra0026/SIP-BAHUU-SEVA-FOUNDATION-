import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, HeartHandshake, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Bahuu Seva Foundation" },
      { name: "description", content: "Learn about Bahuu Seva Foundation's mission, values and work across Gujarat and Bihar." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="About the Foundation"
        hindi="हमारी कहानी"
        title="Serving humanity with dignity."
        description="Bahuu Seva Foundation is a non-profit social welfare initiative dedicated to community upliftment across Gujarat and Bihar."
      />

      <section className="mx-auto max-w-4xl px-4 py-16 sm:py-24">
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-muted-foreground leading-relaxed">
            Founded by <strong className="text-navy">Amrendra Kumar</strong>, Bahuu Seva Foundation
            was born from a simple belief: that lasting change comes from working alongside
            communities, not for them. Our teams operate with transparency, humility and a bias for
            action.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            We focus on nine core initiatives — education support, healthcare and health camps,
            blood donation, women empowerment, youth development, rural development, food and
            essential support, environmental protection, and disaster relief — chosen because they
            create compounding, generational impact.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Our work is powered by a network of volunteers, district coordinators and state teams in{" "}
            <strong className="text-navy">Gujarat</strong> and{" "}
            <strong className="text-navy">Bihar</strong>, with plans to expand as our capacity grows.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mt-16">
          {[
            { icon: ShieldCheck, title: "Transparency", body: "All operations documented and reviewable." },
            { icon: HeartHandshake, title: "Dignity", body: "Every person we serve is treated as a partner." },
            { icon: Sparkles, title: "Action", body: "We measure ourselves by outcomes, not intentions." },
          ].map((v) => (
            <div key={v.title} className="glass rounded-2xl p-6">
              <v.icon className="h-6 w-6 text-saffron-deep" />
              <h3 className="mt-3 font-display font-bold text-navy">{v.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{v.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button asChild variant="saffron" size="lg">
            <Link to="/membership">Join our mission <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </PageShell>
  );
}
