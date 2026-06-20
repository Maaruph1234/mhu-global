"use client";

import { useState } from "react";
import { Mail, MessageSquare, Send, Globe, AtSign, Hash, Rss } from "lucide-react";

const socialLinks = [
  { icon: X, label: "Twitter / X", href: "#" },
  { icon: AtSign, label: "Instagram", href: "#" },
  { icon: Hash, label: "Facebook", href: "#" },
  { icon: Globe, label: "LinkedIn", href: "#" },
];

// Inline X icon since lucide doesn't export Twitter
function X({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-[#EAF3FF] text-[#0F52BA] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Get In Touch
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
            We are here{" "}
            <span className="gradient-text">to help</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Have a question, a partnership enquiry, or feedback? Reach out — our team responds within 2 minutes.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 flex items-start gap-4"
              style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}>
              <div className="w-12 h-12 bg-[#EAF3FF] rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-[#0F52BA]" />
              </div>
              <div>
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-1">Email Support</p>
                <a href="mailto:support@mhuapp.com" className="text-gray-900 font-bold text-lg hover:text-[#0F52BA] transition-colors">
                  support@mhuapp.com
                </a>
                <p className="text-gray-400 text-sm mt-1">Available 24/7 — average reply under 2 minutes</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100 flex items-start gap-4"
              style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}>
              <div className="w-12 h-12 bg-[#EAF3FF] rounded-xl flex items-center justify-center flex-shrink-0">
                <MessageSquare className="w-6 h-6 text-[#0F52BA]" />
              </div>
              <div>
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-1">Live Chat</p>
                <p className="text-gray-900 font-bold text-lg">In-App Support Chat</p>
                <p className="text-gray-400 text-sm mt-1">Open the MHU app and tap the chat icon in the top right</p>
              </div>
            </div>

            {/* Social */}
            <div>
              <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-4">Follow MHU</p>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-11 h-11 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-gray-500 hover:text-[#0F52BA] hover:border-[#0F52BA]/30 hover:shadow-md transition-all"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white rounded-2xl p-8 border border-gray-100"
            style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}>
            {sent ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent</h3>
                <p className="text-gray-500">We will get back to you at {form.email} within 2 minutes.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Adaeze Okafor"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:border-[#0F52BA] focus:ring-2 focus:ring-[#0F52BA]/10 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="adaeze@example.com"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:border-[#0F52BA] focus:ring-2 focus:ring-[#0F52BA]/10 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-semibold mb-2">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="How can we help you?"
                    value={form.subject}
                    onChange={e => setForm({ ...form, subject: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:border-[#0F52BA] focus:ring-2 focus:ring-[#0F52BA]/10 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-semibold mb-2">Message</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell us what you need..."
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:border-[#0F52BA] focus:ring-2 focus:ring-[#0F52BA]/10 transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#0F52BA] text-white font-bold py-4 rounded-xl hover:bg-[#0a3d8a] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
