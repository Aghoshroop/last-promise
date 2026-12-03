import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Newsreader,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { AtmosphericAudioProvider } from "@/components/novel/AtmosphericAudioContext";
import { AtmosphericAudioPlayer } from "@/components/novel/AtmosphericAudioPlayer";
import { ReaderPreferencesProvider } from "@/components/novel/ReaderPreferences";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#10131D",
};

export const metadata: Metadata = {
  title: {
    default: "The Last Promise of Two Warriors — An Interactive Digital Novel",
    template: "%s | The Last Promise of Two Warriors",
  },
  description:
    "An immersive historical romantic tragedy presented as an illustrated, mobile-first digital novel.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${newsreader.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-dvh bg-ink text-ivory ink-atmosphere selection:bg-crimson/60 selection:text-ivory">
        <a
          href="#main-reading-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-parchment focus:px-4 focus:py-3 focus:font-ui focus:text-sm focus:font-medium focus:text-parchment-ink focus:shadow-lg"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <ReaderPreferencesProvider>
            <AtmosphericAudioProvider>
              {children}
              <AtmosphericAudioPlayer />
            </AtmosphericAudioProvider>
          </ReaderPreferencesProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
