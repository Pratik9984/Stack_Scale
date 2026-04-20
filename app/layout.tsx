import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stack&Scale | Web Development & Digital Marketing",
  description:
    "We partner with ambitious brands to build blazing-fast websites and digital marketing strategies that turn visitors into loyal customers.",
  keywords: [
    "Freelance Web Developer",
    "Next.js Developer",
    "Digital Marketing",
    "Brand Identity",
    "SEO",
    "Web Design",
    "Stack and Scale",
  ],
  openGraph: {
    title: "Stack&Scale | Web Development & Digital Marketing",
    description:
      "We partner with ambitious brands to build blazing-fast websites and digital marketing strategies that turn visitors into loyal customers.",
    url: "https://yourwebsite.com",
    siteName: "Stack&Scale",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      {/* Syne and Space Mono are loaded inside each page component via @import.
          If you prefer to load them globally, add a <link> tag here instead. */}
      <body style={{ margin: 0, padding: 0, background: "#0C0B09" }}>
        {children}
      </body>
    </html>
  );
}