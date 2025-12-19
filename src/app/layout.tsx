import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "./providers";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Wan 2.6 - Next-Generation Multimodal AI Video Engine | Topview",
  description: "Experience Wan 2.6, the multimodal AI video generation engine for professional creators. Create studio-quality 1080p videos with native audio-visual synchronization, lip-sync, and commercial rights. Built for structured production workflows.",
  keywords: "Wan 2.6, Topview, AI video generator, multimodal AI, professional video creation, lip sync video, text to video, audio visual sync, 1080p video, commercial license, video production, cinematic AI",
  openGraph: {
    title: "Wan 2.6 - Professional Multimodal AI Video Engine | Topview",
    description: "Transform text, audio, and images into studio-quality video with Wan 2.6. Multimodal AI engine for filmmakers, marketers, and creators.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wan 2.6 - Professional AI Video Engine | Topview",
    description: "Create production-grade 1080p videos with native audio-visual sync using Wan 2.6 by Topview.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Wan 2.6 by Topview",
  "applicationCategory": "MultimediaApplication",
  "operatingSystem": "Web",
  "description": "Next-generation multimodal AI video engine designed for professional creators, agencies, and brands. Transform text prompts, audio tracks, and reference materials into studio-quality 1080p video with native audio-visual synchronization and commercial rights.",
  "featureList": [
    "Multimodal Architecture (Text + Image + Video + Audio)",
    "Native Audio-Visual Synchronization",
    "Accurate Lip-Sync Technology",
    "Full 1080p HD Resolution",
    "24fps Cinematic Frame Rate",
    "Flexible Aspect Ratios (16:9, 9:16, 1:1)",
    "Audio-Driven Video Generation",
    "Commercial Usage Rights Included",
    "MP4, MOV, WebM Export Formats",
    "Professional Production Workflows"
  ],
  "provider": {
    "@type": "Organization",
    "name": "Topview",
    "url": "https://www.topview.ai"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          strategy="beforeInteractive"
        />
      </head>
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
