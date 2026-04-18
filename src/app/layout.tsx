import type { Metadata } from "next";
import "./globals.css";
import { LearningProvider } from "@/context/LearningContext";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Smart Korean — 한국어 학습",
  description: "Master Korean grammar, vocabulary and pronunciation with spaced repetition, quizzes, and AI explanations. KIIP-aligned. English & Arabic support.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Noto+Sans+KR:wght@300;400;500;700&family=Noto+Sans+Arabic:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full" style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}>
        <LanguageProvider>
          <LearningProvider>
            <Navbar />
            <main className="pt-14">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                {children}
              </div>
            </main>
          </LearningProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
