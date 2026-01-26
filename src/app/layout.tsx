import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Internet Memorial | A Digital Cemetery for Lost Websites",
  description: "A beautiful memorial for websites, apps, and links that no longer exist. Remember what the web has lost.",
  keywords: ["web memorial", "dead websites", "internet history", "link rot", "digital cemetery"],
  openGraph: {
    title: "Internet Memorial",
    description: "A digital cemetery for lost websites. Remember the web we've lost.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased min-h-screen">
        <div className="fog-overlay"></div>
        {children}
      </body>
    </html>
  );
}
