import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const outfit = localFont({
  src: [
    { path: "../../public/fonts/Outfit-Thin.ttf", weight: "100", style: "normal" },
    { path: "../../public/fonts/Outfit-ExtraLight.ttf", weight: "200", style: "normal" },
    { path: "../../public/fonts/Outfit-Light.ttf", weight: "300", style: "normal" },
    { path: "../../public/fonts/Outfit-Regular.ttf", weight: "400", style: "normal" },
    { path: "../../public/fonts/Outfit-Medium.ttf", weight: "500", style: "normal" },
    { path: "../../public/fonts/Outfit-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../../public/fonts/Outfit-Bold.ttf", weight: "700", style: "normal" },
    { path: "../../public/fonts/Outfit-ExtraBold.ttf", weight: "800", style: "normal" },
    { path: "../../public/fonts/Outfit-Black.ttf", weight: "900", style: "normal" },
  ],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CoTranslator - AI-Powered Translation",
  description: "Translate text between languages with advanced AI technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
