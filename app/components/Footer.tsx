import { Shield, Globe, AtSign, Hash, Rss } from "lucide-react";

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Security", href: "#security" },
    { label: "Download App", href: "#download" },
  ],
  Company: [
    { label: "About MHU", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Press Kit", href: "#" },
  ],
  Support: [
    { label: "FAQ", href: "#faq" },
    { label: "Contact Us", href: "#contact" },
    { label: "Status Page", href: "#" },
    { label: "support@mhuapp.com", href: "mailto:support@mhuapp.com" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "CBN Licence", href: "#" },
  ],
};

const socialIcons = [
  { Icon: XIcon, label: "X / Twitter" },
  { Icon: AtSign, label: "Instagram" },
  { Icon: Hash, label: "Facebook" },
  { Icon: Globe, label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a1628] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        {/* Top row */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-[#0F52BA] rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-bold tracking-tight">MHU</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Your Money, Your Control. Nigeria&apos;s most trusted mobile financial platform.
            </p>
            <div className="flex gap-3">
              {socialIcons.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 bg-white/10 hover:bg-[#0F52BA] rounded-lg flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4 text-white/70" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <p className="text-white/30 text-[11px] font-bold uppercase tracking-widest mb-4">
                {title}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/60 text-sm hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Download row */}
        <div className="border-t border-white/10 pt-8 pb-4 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="#" className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/15 rounded-xl px-5 py-3 transition-colors">
              <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
              </div>
              <div>
                <p className="text-white/50 text-[10px] leading-none">Download on</p>
                <p className="text-white text-sm font-bold leading-tight">App Store</p>
              </div>
            </a>
            <a href="#" className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/15 rounded-xl px-5 py-3 transition-colors">
              <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                  <path d="M3.18 23.76c.3.17.64.22.98.14l12.76-7.37-2.72-2.72-11.02 9.95zm-1.7-20.3a1.54 1.54 0 0 0-.48 1.14v17.8c0 .44.17.84.48 1.14l.06.06 9.96-9.96v-.23L1.54 3.4l-.06.06zm18.54 8.23-2.68-1.55-3.04 3.04 3.04 3.04 2.7-1.56a1.56 1.56 0 0 0 0-2.97zM4.16.24l12.76 7.37-2.72 2.72L2.18.38A1.15 1.15 0 0 1 4.16.24z" />
                </svg>
              </div>
              <div>
                <p className="text-white/50 text-[10px] leading-none">Get it on</p>
                <p className="text-white text-sm font-bold leading-tight">Google Play</p>
              </div>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 text-white/40 text-xs">
            <span>CBN Licensed &amp; Regulated</span>
            <span className="hidden sm:block">·</span>
            <span>NDPR Compliant</span>
            <span className="hidden sm:block">·</span>
            <span>ISO 27001 Certified</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 mt-4 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} MHU Technologies Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">Terms of Service</a>
            <a href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">Contact Us</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
