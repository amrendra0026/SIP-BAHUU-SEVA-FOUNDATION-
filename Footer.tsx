import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube, MessageCircle, Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

export function Footer() {
  return (
    <footer className="relative mt-24 bg-navy text-white overflow-hidden">
      <div className="absolute inset-0 gradient-hero opacity-90" />
      <div className="absolute inset-x-0 top-0 h-px gradient-tricolor" />
      <div className="relative mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <Logo variant="light" />
            <p className="mt-4 font-devanagari text-lg text-white/90">
              सेवा • सहयोग • समाज कल्याण
            </p>
            <p className="mt-3 text-sm text-white/70 leading-relaxed">
              A non-profit initiative dedicated to education, health, and empowerment across
              Gujarat and Bihar.
            </p>
            <p className="mt-4 text-xs uppercase tracking-widest text-saffron">
              Founder — Amrendra Kumar
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-saffron mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link to="/membership" className="hover:text-saffron transition-colors">Membership</Link></li>
              <li><Link to="/membership" className="hover:text-saffron transition-colors">Volunteer</Link></li>
              <li><Link to="/donate" className="hover:text-saffron transition-colors">Donate</Link></li>
              <li><Link to="/track" className="hover:text-saffron transition-colors">Track Application</Link></li>
              <li><Link to="/verify" className="hover:text-saffron transition-colors">Verify Member</Link></li>
              <li><Link to="/transparency" className="hover:text-saffron transition-colors">Transparency</Link></li>
              <li><Link to="/contact" className="hover:text-saffron transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-saffron mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex gap-3">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-saffron" />
                <span>Head Office — Gujarat<br /><span className="text-white/60">Address to be updated</span></span>
              </li>
              <li className="flex gap-3">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-saffron" />
                <span>State Unit — Bihar<br /><span className="text-white/60">Address to be updated</span></span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="h-4 w-4 shrink-0 text-saffron" />
                <span>info@bahuuseva.org</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="h-4 w-4 shrink-0 text-saffron" />
                <span>+91 — to be updated</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-saffron mb-4">
              Follow
            </h4>
            <div className="flex gap-3">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Facebook, label: "Facebook" },
                { icon: Youtube, label: "YouTube" },
                { icon: MessageCircle, label: "WhatsApp" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="h-10 w-10 grid place-items-center rounded-full glass-dark hover:bg-saffron/20 hover:text-saffron transition-all"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-white/50">
              Social handles will appear once configured by the administrator.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Bahuu Seva Foundation. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 justify-center">
            <Link to="/policies/privacy" className="hover:text-saffron">Privacy Policy</Link>
            <Link to="/policies/terms" className="hover:text-saffron">Terms &amp; Conditions</Link>
            <Link to="/policies/refund" className="hover:text-saffron">Refund Policy</Link>
            <Link to="/policies/donation" className="hover:text-saffron">Donation Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
