import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, UserCircle } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/initiatives", label: "Initiatives" },
  { to: "/state-units/gujarat", label: "Gujarat" },
  { to: "/state-units/bihar", label: "Bihar" },
  { to: "/gallery", label: "Gallery" },
  { to: "/transparency", label: "Transparency" },
  { to: "/track", label: "Track" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    supabase.auth.getSession().then(({ data }) => setSignedIn(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSignedIn(!!s));
    return () => { window.removeEventListener("scroll", onScroll); sub.subscription.unsubscribe(); };
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled ? "py-2" : "py-4",
      )}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div
          className={cn(
            "flex items-center justify-between rounded-full px-4 sm:px-6 py-2 transition-all",
            scrolled ? "glass shadow-card" : "bg-transparent",
          )}
        >
          <Link to="/" className="flex items-center min-w-0">
            <Logo />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-navy transition-colors rounded-full hover:bg-accent"
                activeProps={{ className: "text-navy bg-accent" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            {signedIn ? (
              <Button asChild variant="outline" size="sm">
                <Link to="/dashboard"><UserCircle className="h-4 w-4 mr-1" />Portal</Link>
              </Button>
            ) : (
              <Button asChild variant="ghost" size="sm">
                <Link to="/auth">Sign in</Link>
              </Button>
            )}
            <Button asChild variant="outline" size="sm">
              <Link to="/membership">Join</Link>
            </Button>
            <Button asChild variant="saffron" size="sm">
              <Link to="/donate">Donate</Link>
            </Button>
          </div>

          <button
            className="lg:hidden p-2 rounded-full hover:bg-accent"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden mt-2 glass rounded-3xl p-4 shadow-elegant animate-fade-up">
            <nav className="flex flex-col gap-1">
              {nav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="px-4 py-2.5 text-sm font-medium rounded-xl hover:bg-accent"
                  activeProps={{ className: "bg-accent text-navy" }}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex gap-2 pt-2 mt-2 border-t border-border">
                <Button asChild variant="outline" size="sm" className="flex-1">
                  <Link to="/membership" onClick={() => setOpen(false)}>Join</Link>
                </Button>
                <Button asChild variant="saffron" size="sm" className="flex-1">
                  <Link to="/donate" onClick={() => setOpen(false)}>Donate</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
