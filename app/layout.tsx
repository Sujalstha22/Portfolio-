import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

export const metadata: Metadata = {
  title: "Sujal Stha | Frontend Developer",
  description:
    "Frontend developer portfolio of Sujal Stha focusing on motion, clarity, and smooth user experiences.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#f3f3f1] text-[#191b1c]">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
