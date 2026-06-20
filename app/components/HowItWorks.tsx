"use client";

import { UserPlus, Wallet, SendHorizonal, BarChart3 } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Your Account",
    description:
      "Download MHU, register with your phone number and BVN, then complete our fast KYC verification in under 3 minutes.",
    detail: "BVN verification · Selfie check · Instant approval",
  },
  {
    number: "02",
    icon: Wallet,
    title: "Fund Your Wallet",
    description:
      "Add money to your MHU wallet using your dedicated virtual account number, debit card, or bank transfer.",
    detail: "Bank transfer · Card funding · USSD",
  },
  {
    number: "03",
    icon: SendHorizonal,
    title: "Pay Bills or Transfer",
    description:
      "Buy airtime, data, pay electricity and cable TV bills, or send money to any Nigerian bank account.",
    detail: "Bills · Airtime · Data · Transfers",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Track Every Transaction",
    description:
      "View your complete transaction history, download statements, and get real-time notifications for every activity.",
    detail: "History · Statements · Notifications",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-[#EAF3FF] text-[#0F52BA] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Simple Process
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
            Up and running{" "}
            <span className="gradient-text">in minutes</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Getting started with MHU is as simple as four steps. No paperwork, no branch visits —
            everything happens on your phone.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0F52BA]/20 to-transparent mx-32" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative flex flex-col items-center text-center lg:items-start lg:text-left">
                {/* Step number + icon */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-[#0F52BA] rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 relative z-10">
                    <step.icon className="w-7 h-7 text-white" strokeWidth={1.75} />
                  </div>
                  <span className="absolute -top-3 -right-3 w-7 h-7 bg-white border-2 border-[#EAF3FF] rounded-full flex items-center justify-center text-[#0F52BA] text-[10px] font-black z-20 shadow-sm">
                    {index + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{step.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 justify-center lg:justify-start">
                  {step.detail.split(" · ").map((tag) => (
                    <span
                      key={tag}
                      className="bg-white border border-gray-200 text-gray-500 text-[10px] font-semibold px-2.5 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Arrow between steps (mobile) */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center w-full mt-6">
                    <div className="w-px h-8 bg-gradient-to-b from-[#0F52BA]/30 to-transparent" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-20 relative overflow-hidden bg-[#0F52BA] rounded-3xl p-10 lg:p-14 text-center">
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
            }}
          />
          <div className="relative z-10">
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Ready to take control of your money?
            </h3>
            <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
              Join over 500,000 Nigerians who trust MHU for their daily financial transactions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#download"
                className="bg-white text-[#0F52BA] font-bold px-8 py-4 rounded-2xl hover:bg-blue-50 transition-colors shadow-xl"
              >
                Download for iOS
              </a>
              <a
                href="#download"
                className="bg-white/15 border border-white/30 text-white font-bold px-8 py-4 rounded-2xl hover:bg-white/25 transition-colors"
              >
                Download for Android
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
