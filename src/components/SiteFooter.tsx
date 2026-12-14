import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const solutionLinks = [
  { label: "Web applications", to: "/web-applications" },
  { label: "Mobile apps", to: "/mobile-apps" },
  { label: "Enterprise software", to: "/enterprise-software" },
  { label: "Book publishing", to: "/book-publishing" },
  { label: "IoT & hardware", to: "/iot-devices" },
];

const companyLinks = [
  { label: "Contact", to: "/contact" },
  { label: "Installation service", to: "/installation-service" },
  { label: "Warranty service", to: "/warranty-service" },
  { label: "Client sign in", to: "/auth" },
];

const policyLinks = [
  { label: "Privacy policy", to: "/privacy-policy" },
  { label: "Terms of use", to: "/terms-of-use" },
  { label: "Payment policy", to: "/payment-policy" },
  { label: "Refund policy", to: "/refund-policy" },
];

export const MobileMenuFooter = () => {
  const { userRole } = useAuth();

  return (
  <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
    <div className="grid grid-cols-2 gap-5">
      <nav aria-label="Company links">
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Company</h2>
        <ul className="space-y-2">
          {[...companyLinks, ...(userRole === "admin" ? [{ label: "Admin dashboard", to: "/admin" }] : [])].map((item) => (
            <li key={item.to}>
              <Link className="text-sm text-slate-700 dark:text-slate-200" to={item.to}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-label="Policy links">
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Policies</h2>
        <ul className="space-y-2">
          {policyLinks.map((item) => (
            <li key={item.to}>
              <Link className="text-sm text-slate-700 dark:text-slate-200" to={item.to}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
    <Link
      to="/contact"
      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 dark:text-blue-300"
    >
      Contact Fixmation
      <ArrowRight aria-hidden="true" className="h-4 w-4" />
    </Link>
    <address className="mt-3 flex flex-wrap gap-x-4 gap-y-2 not-italic text-xs text-slate-500 dark:text-slate-400">
      <a href="mailto:info@fixmation.online">info@fixmation.online</a>
      <a href="tel:+94715883884">+94 715 883 884</a>
      <span className="flex items-start gap-1">
        <MapPin aria-hidden="true" className="mt-0.5 h-3 w-3 shrink-0" />
        190 Mannar Road, Puttalam 61300, Northwestern Province, Sri Lanka
      </span>
    </address>
    <div className="mt-4 border-t border-slate-200 pt-3 text-center leading-5 dark:border-slate-800">
      <p className="text-xs text-slate-600 dark:text-slate-400">
        2025 - {new Date().getFullYear()} Fixmation (Pvt) Ltd. All rights reserved.
      </p>
      <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-500">Reg No: PV00380185</p>
      <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-500">D&amp;B D-U-N-S: 33-715-0934</p>
    </div>
  </div>
  );
};

const SiteFooter = () => {
  const { pathname } = useLocation();
  if (pathname.startsWith("/admin")) return null;

  return (
  <footer className="relative mt-auto hidden overflow-hidden border-t border-white/10 bg-slate-950/90 text-slate-300 backdrop-blur-2xl xl:block">
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-950/60 via-slate-950 to-slate-950" />
    <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="inline-flex items-center gap-3 text-white">
            <img
              src="/assets/brand/company-logo.png"
              alt=""
              aria-hidden="true"
              className="h-10 w-auto max-w-[9rem] object-contain"
            />
            <span>
              <span className="block font-semibold tracking-tight">Fixmation</span>
              <span className="block text-xs text-slate-400">Software &amp; connected systems</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
            Software, hardware, and technical services for teams turning ideas into practical solutions.
          </p>
          <address className="mt-5 space-y-3 not-italic text-sm text-slate-400">
            <a className="flex items-center gap-2 transition-colors hover:text-white" href="mailto:info@fixmation.online">
              <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
              info@fixmation.online
            </a>
            <a className="flex items-center gap-2 transition-colors hover:text-white" href="tel:+94715883884">
              <Phone aria-hidden="true" className="h-4 w-4 shrink-0" />
              +94 715 883 884
            </a>
            <span className="flex items-start gap-2">
              <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
              190 Mannar Road, Puttalam 61300, Northwestern Province, Sri Lanka
            </span>
          </address>
        </div>

        <nav aria-label="Solutions">
          <h2 className="mb-4 text-sm font-semibold text-white">Solutions</h2>
          <ul className="space-y-3">
            {solutionLinks.map((item) => (
              <li key={item.to}>
                <Link className="text-sm text-slate-400 transition-colors hover:text-white" to={item.to}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="mb-4 text-sm font-semibold text-white">Company</h2>
          <ul className="space-y-3">
            {companyLinks.map((item) => (
              <li key={item.to}>
                <Link className="text-sm text-slate-400 transition-colors hover:text-white" to={item.to}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Policies">
          <h2 className="mb-4 text-sm font-semibold text-white">Policies</h2>
          <ul className="space-y-3">
            {policyLinks.map((item) => (
              <li key={item.to}>
                <Link className="text-sm text-slate-400 transition-colors hover:text-white" to={item.to}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-blue-300 transition-colors hover:text-white"
          >
            Talk to our team
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </nav>
      </div>

      <div className="mt-10 border-t border-white/10 pt-5 text-center leading-6">
        <p className="text-xs text-slate-400">
          2025 - {new Date().getFullYear()} Fixmation (Pvt) Ltd. All rights reserved.
        </p>
        <p className="mt-1 text-[10px] text-slate-500">Reg No: PV00380185</p>
        <p className="mt-1 text-[10px] text-slate-500">D&amp;B D-U-N-S: 33-715-0934</p>
      </div>
    </div>
  </footer>
  );
};

export default SiteFooter;
