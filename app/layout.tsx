import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MHU — Your Money, Your Control",
  description:
    "MHU is Nigeria's most trusted mobile financial platform. Send money, pay bills, buy airtime and data, and manage your finances — all from one app.",
  keywords: [
    "fintech Nigeria",
    "mobile wallet Nigeria",
    "send money Nigeria",
    "pay bills Nigeria",
    "airtime purchase",
    "data bundle",
    "electricity bill payment",
    "MHU app",
  ],
  openGraph: {
    title: "MHU — Your Money, Your Control",
    description:
      "Nigeria's most trusted mobile financial platform. Send money, pay bills, and manage your finances — all from one secure app.",
    type: "website",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "MHU — Your Money, Your Control",
    description:
      "Nigeria's most trusted mobile financial platform. Send money, pay bills, and manage your finances — all from one secure app.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
