import type { Metadata } from "next";
import { Host_Grotesk } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";

const hostGrotesk = Host_Grotesk({
  variable: "--font-host-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "hatami karsa - Full-Stack Developer Portfolio",
  description: "Passionate full-stack developer with 5+ years of experience building scalable web applications. Explore my projects, skills, and blog posts.",
  keywords: ["full-stack developer", "React", "Next.js", "TypeScript", "web development", "portfolio"],
  authors: [{ name: "hatami karsa" }],
  creator: "hatami karsa",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://alexjohnson.dev",
    title: "hatami karsa - Full-Stack Developer Portfolio",
    description: "Passionate full-stack developer with 5+ years of experience building scalable web applications.",
    siteName: "hatami karsa Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "hatami karsa - Full-Stack Developer Portfolio",
    description: "Passionate full-stack developer with 5+ years of experience building scalable web applications.",
    creator: "@alexjohnson",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${hostGrotesk.variable} font-sans antialiased`}
      >
        <Navigation />
        <main className="min-h-screen pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
