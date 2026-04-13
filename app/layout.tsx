import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "الجمعية العربية للذكاء الاصطناعي | A³I",
  description:
    "الموقع الرسمي للجمعية العربية للذكاء الاصطناعي - Arab Association for Artificial Intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
