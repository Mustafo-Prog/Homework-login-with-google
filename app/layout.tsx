import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";
import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
  title: "MyApp",
  description: "Sign in with Google",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class">
          <div className="flex min-h-screen flex-col bg-[#e9efff] text-[#14213d] dark:bg-[#0d1530] dark:text-[#eef2ff]">
            <Navbar />
            {children}
            <footer className="px-6 py-5 text-center text-sm opacity-60">
              © 2026 MyApp
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
