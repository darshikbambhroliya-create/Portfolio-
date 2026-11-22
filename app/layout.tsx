import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import HeaderBar from "./components/layout/Headerbar";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Darshik Bambhroliya",
  description: "Full Stack Developer",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("dark", "h-full", "antialiased", inter.variable)}
      suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange>
          <HeaderBar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
