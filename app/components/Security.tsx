"use client";

import { Lock, ShieldCheck, Eye, AlertTriangle, Key, Server, Fingerprint, CheckCircle } from "lucide-react";

const securityFeatures = [
  {
    icon: ShieldCheck,
    title: "Bank-Grade Security",
    description:
      "MHU operates under the same security standards as traditional Nigerian banks, ensuring your funds are always protected.",
  },
  {
    icon: Lock,
    title: "End-to-End Encryption",
    description:
      "Every transaction and piece of personal data is protected with 256-bit AES encryption — the same standard used by global banks.",
  },
  {
    icon: Fingerprint,
    title: "Biometric Authentication",
    description:
      "Use your fingerprint or Face ID to log in and authorize transactions. Your identity, your access.",
  },
  {
    icon: AlertTriangle,
    title: "Real-Time Fraud Detection",
    description:
      "Our AI-powered system monitors every transaction 24/7, flagging and blocking suspicious activity before it affects you.",
  },
  {
    icon: Key,
    title: "Multi-Factor Authentication",
    description:
      "Multiple layers of identity verification including PIN, OTP, and biometrics ensure only you can access your account.",
  },
  {
    icon: Server,
    title: "Secure Infrastructure",
    description:
      "MHU runs on ISO 27001-certified cloud infrastructure with automatic failover and data redundancy.",
  },
];

const certifications = [
  "CBN Licensed & Regulated",
  "ISO 27001 Certified",
  "PCI DSS Compliant",
  "NDPR Compliant",
];

export default function Security() {
  return (
    <section id="security" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visual */}
          <div className="relative">
            {/* Central shield */}
            <div className="relative w-80 h-80 mx-auto lg:mx-0">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#0F52BA]/15 animate-[spin_30s_linear_infinite]" />
              {/* Middle ring */}
              <div className="absolute inset-8 rounded-full border-2 border-dashed border-[#0F52BA]/10 animate-[spin_20s_linear_infinite_reverse]" />
              {/* Core */}
              <div className="absolute inset-16 bg-gradient-to-br from-[#0F52BA] to-[#1a6fd4] rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/30">
                <ShieldCheck className="w-20 h-20 text-white" strokeWidth={1.5} />
              </div>
              {/* Orbiting dots */}
              {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-3 bg-[#0F52BA] rounded-full shadow-md"
                  style={{
                    top: `calc(50% + ${Math.sin((deg * Math.PI) / 180) * 130}px - 6px)`,
                    left: `calc(50% + ${Math.cos((deg * Math.PI) / 180) * 130}px - 6px)`,
                    opacity: 0.4 + (i % 3) * 0.2,
                  }}
                />
              ))}
            </div>

            {/* Certifications */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {certifications.map((cert) => (
                <div
                  key={cert}
                  className="flex items-center gap-2.5 bg-[#EAF3FF] rounded-xl px-4 py-3"
                >
                  <CheckCircle className="w-4 h-4 text-[#0F52BA] flex-shrink-0" />
                  <span className="text-gray-700 text-xs font-semibold">{cert}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Features */}
          <div>
            <span className="inline-block bg-[#EAF3FF] text-[#0F52BA] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Security First
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
              Your money is{" "}
              <span className="gradient-text">always safe</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-10">
              We built MHU with security at the core. Every naira you deposit is protected by
              multiple layers of technology and compliance.
            </p>

            <div className="space-y-6">
              {securityFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="flex gap-4 group"
                >
                  <div className="w-11 h-11 bg-[#EAF3FF] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#0F52BA] transition-colors duration-300">
                    <feature.icon className="w-5 h-5 text-[#0F52BA] group-hover:text-white transition-colors duration-300" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="text-gray-900 font-bold text-base mb-1">{feature.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
