"use client";

import {
  CreditCard,
  Smartphone,
  Wifi,
  Zap,
  Tv,
  ArrowRightLeft,
  Users,
  History,
  Shield,
  Building2,
} from "lucide-react";

const features = [
  {
    icon: Building2,
    title: "Virtual Account Number",
    description:
      "Get a dedicated Nigerian bank account number instantly. Receive payments from anyone across all banks.",
    color: "bg-blue-50",
    iconColor: "text-[#0F52BA]",
    accent: "border-blue-100",
  },
  {
    icon: CreditCard,
    title: "Wallet Funding",
    description:
      "Fund your MHU wallet via bank transfer, card, or USSD. Your money is always ready when you need it.",
    color: "bg-green-50",
    iconColor: "text-green-600",
    accent: "border-green-100",
  },
  {
    icon: Smartphone,
    title: "Airtime Purchase",
    description:
      "Buy airtime for MTN, Airtel, Glo, and 9mobile instantly at the best rates. Never run out of credit.",
    color: "bg-orange-50",
    iconColor: "text-orange-600",
    accent: "border-orange-100",
  },
  {
    icon: Wifi,
    title: "Data Bundles",
    description:
      "Subscribe to affordable data plans for all Nigerian networks. Fast, reliable, and affordable internet access.",
    color: "bg-purple-50",
    iconColor: "text-purple-600",
    accent: "border-purple-100",
  },
  {
    icon: Zap,
    title: "Electricity Bills",
    description:
      "Pay EKEDC, IKEDC, AEDC, and all DisCo electricity bills directly from your wallet. Never lose power.",
    color: "bg-yellow-50",
    iconColor: "text-yellow-600",
    accent: "border-yellow-100",
  },
  {
    icon: Tv,
    title: "TV Subscriptions",
    description:
      "Renew your DSTV, GOtv, and Startimes subscription in seconds. Keep your favourite channels on.",
    color: "bg-red-50",
    iconColor: "text-red-600",
    accent: "border-red-100",
  },
  {
    icon: ArrowRightLeft,
    title: "Bank Transfers",
    description:
      "Send money to any Nigerian bank account instantly. Secure, fast, and with the lowest fees in the market.",
    color: "bg-indigo-50",
    iconColor: "text-indigo-600",
    accent: "border-indigo-100",
  },
  {
    icon: Users,
    title: "User-to-User Transfers",
    description:
      "Send money to other MHU users with zero fees. Just enter their phone number or MHU ID.",
    color: "bg-teal-50",
    iconColor: "text-teal-600",
    accent: "border-teal-100",
  },
  {
    icon: History,
    title: "Transaction History",
    description:
      "Full visibility into every transaction. Download statements, filter by date, and track your spending patterns.",
    color: "bg-slate-50",
    iconColor: "text-slate-600",
    accent: "border-slate-100",
  },
  {
    icon: Shield,
    title: "Secure Authentication & KYC",
    description:
      "Bank-grade biometric login, PIN protection, and a fast KYC process that complies with CBN regulations.",
    color: "bg-blue-50",
    iconColor: "text-[#0F52BA]",
    accent: "border-blue-100",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-[#EAF3FF] text-[#0F52BA] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Everything You Need
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
            All your financial needs,{" "}
            <span className="gradient-text">one platform</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            MHU brings together every financial service you need as a Nigerian — no more switching
            between multiple apps.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group bg-white rounded-2xl p-6 border ${feature.accent} card-hover cursor-default ${
                index < 2 ? "xl:col-span-2" : index === 2 ? "xl:col-span-1" : ""
              }`}
              style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}
            >
              <div
                className={`w-12 h-12 ${feature.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className={`w-6 h-6 ${feature.iconColor}`} strokeWidth={1.75} />
              </div>
              <h3 className="text-gray-900 font-bold text-base mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { number: "500K+", label: "Active Users" },
            { number: "N 2B+", label: "Processed Monthly" },
            { number: "99.9%", label: "Uptime Guarantee" },
            { number: "5 Sec", label: "Average Transfer Time" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-8 bg-[#EAF3FF] rounded-2xl"
            >
              <p className="text-4xl font-extrabold text-[#0F52BA] mb-1">{stat.number}</p>
              <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
