import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "IELTS SaaS - Master Your IELTS Exam",
    description: "AI-powered IELTS preparation platform with personalized learning paths, mock tests, and instant feedback.",
    keywords: ["IELTS", "exam preparation", "English test", "AI learning", "mock tests"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={inter.className}>{children}</body>
        </html>
    );
}
