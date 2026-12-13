import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Nisha Rani — MERN Full-Stack Developer",
  description:
    "Interactive portfolio of Nisha Rani, MERN Full-Stack Developer specializing in React.js, Next.js, TypeScript, Node.js, MongoDB, Python, FastAPI, and GenAI.",
  keywords: [
    "Nisha Rani",
    "MERN Full-Stack Developer",
    "Next.js Developer",
    "React.js",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "Python",
    "FastAPI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col selection:bg-[#FF5A4E] selection:text-[#F4F1EA]">
        {children}
      </body>
    </html>
  );
}
