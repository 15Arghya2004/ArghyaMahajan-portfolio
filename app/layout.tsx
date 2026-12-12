import type { Metadata } from "next";
import type { Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Arghya Mahajan | Security Automation Engineer",
    template: "%s | Arghya Mahajan",
  },
  description:
    "Cybersecurity engineering, security automation, detection engineering and product development.",
  keywords: [
    "Arghya Mahajan",
    "Security Automation Engineer",
    "Cybersecurity Engineering",
    "Security Automation",
    "Detection Engineering",
    "Product Development",
  ],
  authors: [{ name: "Arghya Mahajan" }],
  creator: "Arghya Mahajan",
  openGraph: {
    title: "Arghya Mahajan | Security Automation Engineer",
    description:
      "Cybersecurity engineering, security automation, detection engineering and product development.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070b12",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
