import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Raleway } from "next/font/google";



export const metadata: Metadata = {
  title: 'Stabilimento Tivoli | Lusso, Relax e IA in Spiaggia',
  description: 'Scopri Stabilimento Tivoli, il tuo paradiso balneare con servizi AI personalizzati, automazioni intelligenti e un\'atmosfera di lusso. Vivi un\'estate indimenticabile.',
  keywords: ["stabilimento balneare, spiaggia, lusso, relax, intelligenza artificiale, AI, automazioni, animazioni, prenotazioni online, consulenza, vacanze, mare, Tivoli"],
  openGraph: {
    "title": "Stabilimento Tivoli | Lusso, Relax e IA in Spiaggia",
    "description": "Scopri Stabilimento Tivoli, il tuo paradiso balneare con servizi AI personalizzati, automazioni intelligenti e un'atmosfera di lusso. Vivi un'estate indimenticabile.",
    "url": "https://www.stabilimentotivoli.com/",
    "siteName": "Stabilimento Tivoli",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/clear-water-surface_1203-1716.jpg",
        "alt": "Stabilimento Tivoli: Spiaggia di lusso al tramonto"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Stabilimento Tivoli | Lusso, Relax e IA in Spiaggia",
    "description": "Scopri Stabilimento Tivoli, il tuo paradiso balneare con servizi AI personalizzati, automazioni intelligenti e un'atmosfera di lusso. Vivi un'estate indimenticabile.",
    "images": [
      "http://img.b2bpic.net/free-photo/clear-water-surface_1203-1716.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${raleway.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
