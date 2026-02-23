import { images } from "../config/images";
import { Mail, Phone, MapPin, Instagram, Linkedin, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Blogs", to: "/blogs" },
      { label: "Our Mission", to: "/mission" },
      { label: "Team", to: "/team" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Packages", to: "/packages" },
      { label: "Retreats", to: "/retreats" },
      { label: "MICE", to: "/mice" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", to: "/faq" },
      { label: "Contact", to: "/contact" },
      { label: "Travel Insurance", to: "/insurance" },
      { label: "Booking Terms", to: "/terms" },
    ],
  },
];

const contactInfo = [
  { icon: Mail, text: "info@traveon.in" },
  { icon: Phone, text: "+91 9540111307" },
  { icon: MapPin, text: "128, D-Mall, NSP, Delhi-110034, India" },
];

const socialIcons = [
  { icon: Youtube, label: "Youtube", link: "https://www.youtube.com/@traveonventures" },
  { icon: Instagram, label: "Instagram", link: "https://www.instagram.com/traveonventures/?hl=en" },
  { icon: Linkedin, label: "LinkedIn", link: "https://www.linkedin.com/company/traveon/?originalSubdomain=in" },
];

const policyLinks = [
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms of Service", to: "/terms" },
  { label: "Cancellation Policy", to: "/cancellation" },
  { label: "Refund Policy", to: "/refund" },
];

export default function Footer() {
  return (
    <footer className="relative w-full bg-white">
      {/* very subtle background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-28 left-[-120px] h-[420px] w-[420px] rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="absolute -bottom-28 right-[-140px] h-[460px] w-[460px] rounded-full bg-teal-400/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 py-12">
        {/* Professional layout (no big boxy card look) */}
        <div className="grid gap-10 border-t border-slate-200 pt-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-4">
              <img
                className="h-16 w-16 rounded-xl object-contain ring-1 ring-slate-200 bg-white p-2"
                alt="Retreats by Traveon Logo"
                src='/logo.png'
              />

              <div>
                <p className="text-base font-bold text-slate-900">Retreats by Traveon</p>
                <p className="text-sm text-slate-500">Wellness • Offsites • Journeys</p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-[15px] leading-6 text-slate-600">
              Creating transformative experiences through immersive wellness retreats, inspiring corporate
              offsites, and meaningful cultural journeys across India, Oman, and Seychelles.
            </p>

            <div className="mt-6">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-[#00C5C5] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-[#00C5C5]/35"
              >
                Plan your retreat
              </Link>
              <p className="mt-2 text-xs text-slate-500">We typically respond within 24 hours.</p>
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-5">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {footerColumns.map((column, index) => (
                <nav key={index} className="flex flex-col gap-4">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                    {column.title}
                  </h3>

                  <ul className="flex flex-col gap-2">
                    {column.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <Link
                          to={link.to}
                          className="text-[15px] text-slate-600 transition-colors hover:text-slate-900"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
              Stay Connected
            </h3>

            <div className="mt-4 space-y-4">
              <address className="not-italic space-y-3">
                {contactInfo.map((c, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    {/* Always green, no hover color change */}
                    <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <span className="text-[15px] leading-6 text-slate-600">{c.text}</span>
                  </div>
                ))}
              </address>

              {/* Social: clean, no green on hover (keep neutral) */}
              <div className="flex items-center gap-3 pt-1">
                {socialIcons.map((s, idx) => (
                  <a
                    key={idx}
                    href={s.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white ring-1 ring-slate-200 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <s.icon className="h-5 w-5 text-slate-600" />
                  </a>
                ))}
              </div>

              <p className="text-xs text-slate-500">
                Curated retreats with verified partners and dedicated support.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-4 border-t border-slate-200 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-slate-600">
            © {new Date().getFullYear()} Retreats by Traveon. All rights reserved.
          </p>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {policyLinks.map((p, idx) => (
              <Link
                key={idx}
                to={p.to}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:underline"
              >
                {p.label}
              </Link>
            ))}
          </nav>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Designed with care for wellness-first travel experiences.
        </p>
      </div>
    </footer>
  );
}