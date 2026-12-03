import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  GraduationCap,
  HeartPulse,
  Droplet,
  Users,
  Sprout,
  Tractor,
  UtensilsCrossed,
  Leaf,
  LifeBuoy,
  ShieldCheck,
  Sparkles,
  MapPin,
} from "lucide-react";
import heroImg from "@/assets/hero-seva.jpg";
import { PageShell } from "@/components/site/PageShell";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/brand/Logo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bahuu Seva Foundation — Empowering Communities across Gujarat & Bihar" },
      {
        name: "description",
        content:
          "Join a non-profit movement dedicated to education, health, and empowerment. Volunteer, donate, and support communities across Gujarat and Bihar.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <PageShell>
      <Hero />
      <ImpactCounters />
      <About />
      <MissionVision />
      <Initiatives />
      <ImpactMap />
      <DonateCTA />
    </PageShell>
  );
}

/* ---------------- Hero ---------------- */

function Hero() {
  return (
    <section className="relative -mt-24 min-h-[100svh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Volunteers of Bahuu Seva Foundation serving communities"
          className="w-full h-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/70 to-navy/95" />
        <div className="absolute inset-0 opacity-40" style={{
          backgroundImage:
            "radial-gradient(circle at 15% 25%, oklch(0.75 0.18 55 / 0.5), transparent 40%), radial-gradient(circle at 85% 75%, oklch(0.5 0.12 155 / 0.35), transparent 40%)",
        }} />
      </div>

      {/* Tricolor sweep at top */}
      <div className="absolute top-0 inset-x-0 h-1 gradient-tricolor" />

      {/* Floating particles */}
      <Particles />

      {/* Rotating ashoka mark */}
      <div className="absolute right-[-8rem] top-1/2 -translate-y-1/2 opacity-10 hidden lg:block">
        <LogoMark className="h-[36rem] w-[36rem] animate-rotate-slow" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-32 pb-20 w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 glass-dark rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-saffron mb-6 animate-fade-up">
            <Sparkles className="h-3.5 w-3.5" />
            Established Social Welfare Foundation
          </div>

          <div className="flex items-center gap-4 mb-6 animate-fade-up">
            <LogoMark className="h-16 w-16 sm:h-20 sm:w-20 drop-shadow-2xl" />
            <div>
              <div className="text-white/90 text-xs uppercase tracking-[0.3em]">
                Bahuu Seva Foundation
              </div>
              <div className="font-devanagari text-saffron text-lg sm:text-xl">
                सेवा • सहयोग • समाज कल्याण
              </div>
            </div>
          </div>

          <h1 className="font-display font-bold text-white text-4xl sm:text-6xl lg:text-7xl leading-[1.05] animate-fade-up">
            <span className="font-devanagari">सेवा से बदलाव,</span>
            <br />
            <span className="text-gradient-saffron font-devanagari">सहयोग से नया भारत</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-white/85 max-w-2xl animate-fade-up">
            Empowering Communities. Supporting Humanity. Building a Better Future — one village, one
            classroom, one act of seva at a time.
          </p>

          <div className="mt-6 inline-flex items-center gap-3 glass-dark rounded-full pl-2 pr-5 py-1.5 animate-fade-up">
            <div className="h-8 w-8 rounded-full gradient-saffron grid place-items-center text-white text-xs font-bold">
              AK
            </div>
            <div className="text-sm">
              <div className="text-white/60 text-xs uppercase tracking-widest">Founder</div>
              <div className="text-white font-medium">Amrendra Kumar</div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 animate-fade-up">
            <Button asChild variant="hero" size="xl">
              <Link to="/membership">
                Join Foundation <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="glass-dark" size="xl">
              <Link to="/donate">Donate Now</Link>
            </Button>
            <Button asChild variant="glass-dark" size="xl">
              <Link to="/membership">Become a Volunteer</Link>
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6 text-white/70 text-sm animate-fade-up">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald" />
              Transparent operations
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-saffron" />
              Gujarat &amp; Bihar
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-saffron" />
              Volunteer-led
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 text-xs uppercase tracking-widest animate-fade-up">
        Scroll to explore ↓
      </div>
    </section>
  );
}

function Particles() {
  const dots = Array.from({ length: 24 }).map((_, i) => ({
    key: i,
    left: `${(i * 37) % 100}%`,
    top: `${(i * 53) % 100}%`,
    delay: `${(i % 8) * 0.7}s`,
    size: 4 + (i % 4),
    color:
      i % 3 === 0
        ? "oklch(0.75 0.18 55 / 0.7)"
        : i % 3 === 1
        ? "oklch(0.985 0.008 85 / 0.5)"
        : "oklch(0.5 0.12 155 / 0.5)",
  }));
  return (
    <div className="absolute inset-0 pointer-events-none">
      {dots.map((d) => (
        <span
          key={d.key}
          className="absolute rounded-full animate-float-slow"
          style={{
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            background: d.color,
            animationDelay: d.delay,
            filter: "blur(1px)",
          }}
        />
      ))}
    </div>
  );
}

/* ---------------- Counters ---------------- */

const STATS = [
  { value: 10000, suffix: "+", label: "Lives Supported" },
  { value: 500, suffix: "+", label: "Volunteers" },
  { value: 100, suffix: "+", label: "Social Campaigns" },
  { value: 2, suffix: "", label: "Active State Units" },
];

function ImpactCounters() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.35em] text-saffron-deep mb-3">
            Foundation Impact
          </p>
          <h2 className="text-3xl sm:text-5xl font-display font-bold">
            Every number is a life touched
          </h2>
          <div className="mx-auto mt-4 h-px w-32 gold-divider" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((s, i) => (
            <Counter key={s.label} {...s} index={i} />
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground max-w-2xl mx-auto">
          <ShieldCheck className="inline h-3.5 w-3.5 mr-1 -mt-0.5 text-emerald" />
          These figures are administrative placeholders and will be updated by authorised admins as
          verified reporting becomes available.
        </p>
      </div>
    </section>
  );
}

function Counter({ value, suffix, label, index }: { value: number; suffix: string; label: string; index: number }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            const duration = 1800;
            const start = performance.now();
            const tick = (t: number) => {
              const p = Math.min(1, (t - start) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              setN(Math.floor(eased * value));
              if (p < 1) requestAnimationFrame(tick);
              else setN(value);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.3 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [value]);

  return (
    <div
      ref={ref}
      className="glass rounded-3xl p-6 sm:p-8 text-center relative overflow-hidden group hover:-translate-y-1 transition-transform duration-500"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full gradient-saffron opacity-20 blur-2xl group-hover:opacity-40 transition-opacity" />
      <div className="relative">
        <div className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-navy tabular-nums">
          {n.toLocaleString("en-IN")}
          <span className="text-saffron-deep">{suffix}</span>
        </div>
        <div className="mt-2 text-sm sm:text-base text-muted-foreground font-medium">{label}</div>
      </div>
    </div>
  );
}

/* ---------------- About ---------------- */

function About() {
  return (
    <section className="relative py-20 sm:py-28 bg-white/40">
      <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-saffron-deep mb-3">About Us</p>
          <h2 className="text-3xl sm:text-5xl font-display font-bold mb-6">
            A movement built on <span className="text-gradient-saffron">seva</span>, dignity and
            action.
          </h2>
          <div className="h-px w-32 gold-divider mb-6" />
          <p className="text-muted-foreground text-lg leading-relaxed">
            Bahuu Seva Foundation is a non-profit social welfare initiative committed to uplifting
            underserved communities through action, not promises. We work across{" "}
            <strong className="text-navy">education, healthcare awareness, poverty relief, youth
            development, women empowerment, rural development, environmental protection</strong>{" "}
            and emergency response.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            With active state units in <strong className="text-navy">Gujarat</strong> and{" "}
            <strong className="text-navy">Bihar</strong>, our volunteers, coordinators and district
            teams work shoulder-to-shoulder with communities to design programs that create lasting
            change.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="default">
              <Link to="/about">Read our story <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/transparency">Transparency</Link>
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-elegant relative">
            <img
              src={heroImg}
              alt="Community outreach"
              className="w-full h-full object-cover"
              width={1200}
              height={1500}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-4">
              <p className="font-devanagari text-lg text-navy">"निःस्वार्थ सेवा ही सच्ची पूजा है।"</p>
              <p className="text-xs text-muted-foreground mt-1">— Guiding principle of the Foundation</p>
            </div>
          </div>
          <div className="absolute -top-6 -left-6 h-24 w-24 rounded-full gradient-saffron opacity-30 blur-2xl" />
          <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-full gradient-emerald opacity-30 blur-2xl" />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Mission / Vision ---------------- */

function MissionVision() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.35em] text-saffron-deep mb-3">
            Our North Star
          </p>
          <h2 className="text-3xl sm:text-5xl font-display font-bold">Mission &amp; Vision</h2>
          <div className="mx-auto mt-4 h-px w-32 gold-divider" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass rounded-3xl p-8 sm:p-10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 h-40 w-40 gradient-saffron opacity-20 blur-3xl group-hover:opacity-40 transition-opacity" />
            <p className="text-xs uppercase tracking-[0.3em] text-saffron-deep mb-4">Mission</p>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-navy leading-snug">
              "To serve humanity with transparency, dignity and action."
            </h3>
            <p className="font-devanagari text-muted-foreground mt-4">
              पारदर्शिता, सम्मान और कार्य के साथ मानवता की सेवा।
            </p>
          </div>

          <div className="glass rounded-3xl p-8 sm:p-10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 h-40 w-40 gradient-emerald opacity-20 blur-3xl group-hover:opacity-40 transition-opacity" />
            <p className="text-xs uppercase tracking-[0.3em] text-emerald mb-4">Vision</p>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-navy leading-snug">
              "To build empowered, educated and self-reliant communities."
            </h3>
            <p className="font-devanagari text-muted-foreground mt-4">
              सशक्त, शिक्षित और आत्मनिर्भर समाज का निर्माण।
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Initiatives ---------------- */

const INITIATIVES = [
  { icon: GraduationCap, title: "Education Support", desc: "Scholarships, learning kits, tuition drives.", color: "gradient-saffron" },
  { icon: HeartPulse, title: "Healthcare & Health Camps", desc: "Free camps, awareness drives, mother & child care.", color: "gradient-emerald" },
  { icon: Droplet, title: "Blood Donation", desc: "Regular donation drives across state units.", color: "gradient-saffron" },
  { icon: Sprout, title: "Women Empowerment", desc: "Skill training, self-help groups, livelihood.", color: "gradient-emerald" },
  { icon: Users, title: "Youth Development", desc: "Mentorship, sports, career guidance.", color: "gradient-saffron" },
  { icon: Tractor, title: "Rural Development", desc: "Water, sanitation, digital literacy.", color: "gradient-emerald" },
  { icon: UtensilsCrossed, title: "Food & Essential Support", desc: "Ration drives for families in need.", color: "gradient-saffron" },
  { icon: Leaf, title: "Environmental Protection", desc: "Plantations, clean drives, awareness.", color: "gradient-emerald" },
  { icon: LifeBuoy, title: "Disaster & Emergency Relief", desc: "Rapid response during crises.", color: "gradient-saffron" },
];

function Initiatives() {
  return (
    <section className="py-20 sm:py-28 bg-white/40">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.35em] text-saffron-deep mb-3">
            What we do
          </p>
          <h2 className="text-3xl sm:text-5xl font-display font-bold">Our Initiatives</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Nine focused programs designed and delivered by trained volunteers and district teams.
          </p>
          <div className="mx-auto mt-4 h-px w-32 gold-divider" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {INITIATIVES.map((it) => (
            <div
              key={it.title}
              className="group relative rounded-3xl p-6 bg-card border border-border shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all duration-500 overflow-hidden"
            >
              <div className={`absolute -top-16 -right-16 h-40 w-40 rounded-full ${it.color} opacity-10 group-hover:opacity-30 blur-2xl transition-opacity`} />
              <div className={`inline-flex h-14 w-14 rounded-2xl ${it.color} items-center justify-center text-white shadow-md`}>
                <it.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-display font-bold text-navy">{it.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
              <div className="mt-4 flex items-center text-sm text-saffron-deep font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Impact Map ---------------- */

function ImpactMap() {
  const [active, setActive] = useState<"gujarat" | "bihar">("gujarat");

  const data = {
    gujarat: { volunteers: 280, campaigns: 55, districts: 33 },
    bihar: { volunteers: 220, campaigns: 45, districts: 38 },
  };

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.35em] text-saffron-deep mb-3">
            Seva Bharat Impact Map
          </p>
          <h2 className="text-3xl sm:text-5xl font-display font-bold">
            <span className="font-devanagari text-navy">दो राज्य</span>
            <span className="text-muted-foreground mx-3">•</span>
            <span className="font-devanagari text-gradient-saffron">एक सेवा संकल्प</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Two states, one commitment. Explore where our work is happening.
          </p>
          <div className="mx-auto mt-4 h-px w-32 gold-divider" />
        </div>

        <div className="grid lg:grid-cols-5 gap-6 items-center">
          {/* Map SVG */}
          <div className="lg:col-span-3 relative aspect-[4/3] rounded-3xl glass p-6 overflow-hidden">
            <svg viewBox="0 0 400 300" className="w-full h-full">
              <defs>
                <linearGradient id="gj" x1="0" x2="1">
                  <stop offset="0%" stopColor="oklch(0.75 0.18 55)" />
                  <stop offset="100%" stopColor="oklch(0.62 0.2 40)" />
                </linearGradient>
                <linearGradient id="br" x1="0" x2="1">
                  <stop offset="0%" stopColor="oklch(0.6 0.13 160)" />
                  <stop offset="100%" stopColor="oklch(0.4 0.11 155)" />
                </linearGradient>
                <linearGradient id="link" x1="0" x2="1">
                  <stop offset="0%" stopColor="oklch(0.75 0.18 55)" />
                  <stop offset="50%" stopColor="oklch(0.985 0.008 85)" />
                  <stop offset="100%" stopColor="oklch(0.5 0.12 155)" />
                </linearGradient>
              </defs>

              {/* Dotted India outline hint */}
              <path
                d="M60 120 Q 90 60, 160 60 T 340 110 Q 360 180, 300 240 T 120 250 Q 40 200, 60 120 Z"
                fill="none"
                stroke="oklch(0.28 0.09 265 / 0.15)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />

              {/* Glowing connection */}
              <path
                d="M 120 170 Q 220 60, 310 140"
                stroke="url(#link)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="6 6"
                className="animate-pulse"
              />

              {/* Gujarat blob */}
              <g
                onClick={() => setActive("gujarat")}
                className="cursor-pointer"
                opacity={active === "gujarat" ? 1 : 0.6}
              >
                <circle cx="120" cy="170" r="42" fill="url(#gj)" opacity="0.25" />
                <circle cx="120" cy="170" r="22" fill="url(#gj)" />
                <text x="120" y="220" textAnchor="middle" className="fill-navy font-semibold" fontSize="14">
                  Gujarat
                </text>
              </g>

              {/* Bihar blob */}
              <g
                onClick={() => setActive("bihar")}
                className="cursor-pointer"
                opacity={active === "bihar" ? 1 : 0.6}
              >
                <circle cx="310" cy="140" r="42" fill="url(#br)" opacity="0.25" />
                <circle cx="310" cy="140" r="22" fill="url(#br)" />
                <text x="310" y="190" textAnchor="middle" className="fill-navy font-semibold" fontSize="14">
                  Bihar
                </text>
              </g>
            </svg>
            <p className="absolute bottom-3 right-4 text-xs text-muted-foreground">
              Illustrative — click a state to view stats
            </p>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="flex gap-2">
              <button
                onClick={() => setActive("gujarat")}
                className={`flex-1 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  active === "gujarat" ? "gradient-saffron text-white shadow-md" : "bg-secondary"
                }`}
              >
                Gujarat
              </button>
              <button
                onClick={() => setActive("bihar")}
                className={`flex-1 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  active === "bihar" ? "gradient-emerald text-white shadow-md" : "bg-secondary"
                }`}
              >
                Bihar
              </button>
            </div>

            <div className="glass rounded-3xl p-6 space-y-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Volunteers</div>
                <div className="text-3xl font-display font-bold text-navy">{data[active].volunteers}+</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Campaigns</div>
                <div className="text-3xl font-display font-bold text-navy">{data[active].campaigns}+</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Districts Covered</div>
                <div className="text-3xl font-display font-bold text-navy">{data[active].districts}</div>
              </div>
              <Button asChild variant="saffron" className="w-full">
                <Link to={active === "gujarat" ? "/state-units/gujarat" : "/state-units/bihar"}>
                  Explore {active === "gujarat" ? "Gujarat" : "Bihar"} Unit
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Donate CTA ---------------- */

function DonateCTA() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="relative overflow-hidden rounded-[2.5rem] p-10 sm:p-16 shadow-elegant">
          <div className="absolute inset-0 gradient-hero" />
          <div className="absolute inset-0 opacity-40" style={{
            backgroundImage:
              "radial-gradient(circle at 10% 20%, oklch(0.75 0.18 55 / 0.5), transparent 45%), radial-gradient(circle at 90% 80%, oklch(0.5 0.12 155 / 0.35), transparent 45%)",
          }} />

          <div className="relative text-center text-white">
            <p className="font-devanagari text-saffron text-lg mb-3">आपका छोटा योगदान, किसी की बड़ी उम्मीद</p>
            <h2 className="text-3xl sm:text-5xl font-display font-bold">
              Your contribution powers change.
            </h2>
            <p className="mt-4 text-white/80 max-w-2xl mx-auto">
              Every rupee supports education, healthcare, food relief and emergency response across
              Gujarat and Bihar. Donations are securely processed and receipted.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <Button asChild variant="hero" size="xl">
                <Link to="/donate">Donate Now <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="glass-dark" size="xl">
                <Link to="/membership">Become a Volunteer</Link>
              </Button>
            </div>
            <p className="mt-6 text-xs text-white/50">
              80G tax-deduction status is not claimed until the Foundation has valid approval on record.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
