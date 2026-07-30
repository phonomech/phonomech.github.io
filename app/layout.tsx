import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://phonomech.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MechWave Lab · Non-Hermitian Physics",
    template: "%s · MechWave Lab",
  },
  description:
    "MechWave Lab explores non-Hermitian physics, topological mechanics, and programmable wave systems through theory and experiment.",
  keywords: [
    "non-Hermitian physics",
    "topological mechanics",
    "mechanical waves",
    "mechanical metamaterials",
    "programmable wave systems",
  ],
  authors: [{ name: "MechWave Laboratory for Non-Hermitian Dynamics" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "MechWave Lab",
    title: "MechWave Lab · Non-Hermitian Physics",
    description:
      "Exploring non-Hermitian physics, topological mechanics, and programmable wave systems.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "MechWave Lab — non-Hermitian physics, topological mechanics, and programmable waves",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MechWave Lab · Non-Hermitian Physics",
    description:
      "Exploring non-Hermitian physics, topological mechanics, and programmable wave systems.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
