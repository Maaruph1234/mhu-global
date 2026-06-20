"use client";

import { Zap, CheckCircle, BadgeDollarSign, MousePointerClick, Clock, Headphones } from "lucide-react";

const reasons = [
  {
    icon: Zap,
    title: "Lightning-Fast Transactions",
    description:
      "Send money and pay bills in under 5 seconds. No delays, no queues — MHU processes transactions in real time.",
    metric: "< 5 sec",
    metricLabel: "Transfer Speed",
  },
  {
    icon: CheckCircle,
    title: "Reliable Service You Can Trust",
    description:
      "With 99.9% uptime and automated failover systems, MHU is available whenever you need it — rain or shine.",
    metric: "99.9%",
    metricLabel: "Uptime",
  },
  {
    icon: BadgeDollarSign,
    title: "Industry's Lowest Fees",
    description:
      "We believe your money should work for you, not be eaten by fees. MHU-to-MHU transfers are completely free.",
    metric: "N0",
    metricLabel: "Transfer Fee",
  },
  {
    icon: MousePointerClick,
    title: "Designed to Be Simple",
    description:
      "MHU was designed for every Nigerian — from tech-savvy urban professionals to first-time smartphone users.",
    metric: "4.8 / 5",
    metricLabel: "App Rating",
  },
  {
    icon: Clock,
    title: "Available 24 Hours a Day",
    description:
      "Your financial life doesn't stop at 5pm, and neither do we. MHU is fully operational around the clock, every day of the year.",
    metric: "24/7",
    metricLabel: "Availability",
  },
  {
    icon: Headphones,
    title: "Customer Support That Cares",
    description:
      "Our Nigerian-based support team is available via chat, email, and phone. Real humans who understand your needs.",
    metric: "< 2 min",
    metricLabel: "Response Time",
  },
];

export default function WhyMHU() {
  return (
    <section className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-[#EAF3FF] text-[#0F52BA] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Why MHU
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
            Built differently.{" "}
            <span className="gradient-text">Built for you.</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Hundreds of thousands of Nigerians choose MHU because we deliver what others promise.
            Here is exactly why.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="bg-white rounded-2xl p-8 card-hover border border-gray-100 group"
              style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}
            >
              {/* Icon + Metric */}
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 bg-[#EAF3FF] rounded-2xl flex items-center justify-center group-hover:bg-[#0F52BA] transition-colors duration-300">
                  <reason.icon
                    className="w-6 h-6 text-[#0F52BA] group-hover:text-white transition-colors duration-300"
                    strokeWidth={1.75}
                  />
                </div>
                <div className="text-right">
                  <p className="text-2xl font-extrabold text-[#0F52BA] leading-none">{reason.metric}</p>
                  <p className="text-gray-400 text-[11px] font-medium mt-0.5">{reason.metricLabel}</p>
                </div>
              </div>

              <h3 className="text-gray-900 font-bold text-lg mb-3">{reason.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>

        {/* Testimonials row */}
        <div className="mt-20">
          <p className="text-center text-gray-400 text-sm font-semibold uppercase tracking-wider mb-8">
            What our users say
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                quote:
                  "I've tried Kuda, OPay, and PalmPay. MHU has the fastest transfers I have ever used. My rent payment went through in 3 seconds.",
                name: "Adaeze O.",
                role: "Business owner, Lagos",
              },
              {
                quote:
                  "As a small trader, every naira matters to me. MHU's zero-fee transfers between users have saved me thousands every month.",
                name: "Ibrahim M.",
                role: "Trader, Kano",
              },
              {
                quote:
                  "The app is clean and simple. I got my virtual account number in 2 minutes and started receiving payments immediately.",
                name: "Chukwuemeka A.",
                role: "Freelancer, Abuja",
              },
            ].map((t) => (
              <div
                key={t.name}
                className="bg-white border border-gray-100 rounded-2xl p-6"
                style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-5 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-gradient-to-br from-[#0F52BA] to-[#4a9eff] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{t.name[0]}</span>
                  </div>
                  <div>
                    <p className="text-gray-900 text-sm font-bold">{t.name}</p>
                    <p className="text-gray-400 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
