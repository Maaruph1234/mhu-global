"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What is MHU and how does it work?",
    a: "MHU is a CBN-regulated mobile financial platform that gives every Nigerian a digital wallet and virtual bank account number. You fund your wallet, then use it to pay bills, buy airtime and data, send money to any bank, and track all your transactions — all from one app.",
  },
  {
    q: "Is MHU safe to use? How is my money protected?",
    a: "Yes. MHU uses 256-bit AES encryption on all transactions, biometric and PIN authentication, and real-time AI fraud detection. We are licensed and regulated by the Central Bank of Nigeria (CBN), and your funds are held in insured accounts with our partner banks.",
  },
  {
    q: "How do I fund my MHU wallet?",
    a: "You can fund your MHU wallet in three ways: (1) bank transfer to your unique MHU virtual account number, (2) direct debit from your linked debit card, or (3) USSD transfer from any Nigerian bank. Funds reflect instantly.",
  },
  {
    q: "How long do transfers take?",
    a: "MHU-to-MHU transfers are instant and free. Transfers to other Nigerian banks typically complete within 5 seconds under normal network conditions. In rare cases of bank-side delays, transfers can take up to 5 minutes.",
  },
  {
    q: "What are the transaction fees on MHU?",
    a: "Transfers between MHU users are completely free. Bank transfers to other Nigerian banks attract a flat fee of N10 per transaction, which is among the lowest in the industry. Bill payments, airtime, and data purchases carry no additional charges beyond the face value.",
  },
  {
    q: "What documents do I need to complete KYC verification?",
    a: "For basic account access, you need only your phone number and BVN. For full account access with higher transaction limits, you will need a valid government-issued ID (National ID, Driver's Licence, Voter's Card, or International Passport) and a selfie for identity verification.",
  },
  {
    q: "Which banks and networks does MHU support?",
    a: "MHU supports transfers to all CBN-licensed commercial banks in Nigeria via the NIP (NIBSS Instant Payment) network. For airtime and data, we support MTN, Airtel, Glo, and 9mobile. For electricity, we support all 11 Distribution Companies (DisCos) nationwide.",
  },
  {
    q: "What happens if I send money to the wrong account?",
    a: "Contact MHU support immediately via the in-app chat or at support@mhuapp.com. If the recipient has not withdrawn the funds, we can initiate a recall. We always confirm account name before you authorise any transfer, which helps prevent errors.",
  },
  {
    q: "Can I use MHU without a BVN?",
    a: "A BVN is required by CBN regulations for wallet funding and outward transfers. You can browse the app without one, but to transact you must link your BVN. This protects both you and the financial system from fraud.",
  },
  {
    q: "How do I contact MHU customer support?",
    a: "You can reach us via the in-app live chat (fastest), email at support@mhuapp.com, or by filling the contact form on our website. Our support team is available 24 hours a day, 7 days a week, with an average response time of under 2 minutes.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 lg:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-[#EAF3FF] text-[#0F52BA] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            FAQ
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
            Questions we{" "}
            <span className="gradient-text">get asked</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Everything you need to know before you get started with MHU.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`border rounded-2xl overflow-hidden transition-all duration-200 ${
                open === i
                  ? "border-[#0F52BA]/30 shadow-md shadow-blue-500/5"
                  : "border-gray-100"
              }`}
            >
              <button
                className="w-full flex items-center justify-between gap-4 p-6 text-left bg-white hover:bg-gray-50 transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="text-gray-900 font-semibold text-base leading-snug">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#0F52BA] flex-shrink-0 transition-transform duration-200 ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {open === i && (
                <div className="px-6 pb-6 bg-white">
                  <p className="text-gray-500 text-sm leading-relaxed border-t border-gray-100 pt-4">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
