import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="pt-24">{children}</main>
      <Footer />
    </>
  );
}

export function PageHeader({
  eyebrow,
  title,
  hindi,
  description,
}: {
  eyebrow?: string;
  title: string;
  hindi?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 gradient-hero opacity-95" />
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: "radial-gradient(circle at 20% 30%, oklch(0.75 0.18 55 / 0.4), transparent 40%), radial-gradient(circle at 80% 60%, oklch(0.5 0.12 155 / 0.3), transparent 40%)"
      }} />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28 text-center text-white">
        {eyebrow && (
          <div className="inline-block text-xs uppercase tracking-[0.35em] text-saffron mb-4 animate-fade-up">
            {eyebrow}
          </div>
        )}
        {hindi && (
          <p className="font-devanagari text-2xl sm:text-3xl text-saffron/90 mb-3 animate-fade-up">
            {hindi}
          </p>
        )}
        <h1 className="text-4xl sm:text-6xl font-display font-bold tracking-tight animate-fade-up">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl mx-auto text-white/80 text-lg animate-fade-up">
            {description}
          </p>
        )}
        <div className="mx-auto mt-8 h-px w-40 gold-divider" />
      </div>
    </section>
  );
}
