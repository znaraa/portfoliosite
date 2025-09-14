import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ProjectProvider } from "@/contexts/ProjectContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Nara - Full Stack Developer",
  description: "ull Stack Developer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased`}
      >
        {/* Төслийн контекст провайдер - бүх хуудсанд хүрэх боломжтой / Project context provider - accessible across all pages */}
        <ProjectProvider>
          {children}
        </ProjectProvider>
      </body>
    </html>
  );
}