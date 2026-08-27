import type { Metadata } from "next";
import { PT_Sans, DM_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const ptSans = PT_Sans({
  variable: "--font-pt-sans",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Muhammad Manzar Noman — Full Stack Engineer",
  description:
    "Muhammad Manzar Noman — Full Stack Engineer with 7+ years building and scaling end-to-end web applications, from frontend interfaces to backend APIs and cloud infrastructure.",
  keywords: "full stack engineer, React, Next.js, Node.js, TypeScript, Python, portfolio",
  authors: [{ name: "Muhammad Manzar Noman" }],
  openGraph: {
    title: "Muhammad Manzar Noman — Full Stack Engineer",
    description: "I build and scale end-to-end web applications — frontend interfaces, backend APIs, and cloud infrastructure.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${ptSans.variable} ${dmSans.variable} bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
