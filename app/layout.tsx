import type { Metadata } from "next";
import { Fredoka, Poppins, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fredoka",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "PetPal Connect — Find your pet's best friends and yours too.",
  description:
    "The community platform for pet parents. Discover playdates, pet-friendly spots, local groups, events, and a fast-moving lost & found network.",
  metadataBase: new URL("https://petpalconnect.app"),
  openGraph: {
    title: "PetPal Connect",
    description: "Find your pet's best friends and yours too.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${fredoka.variable} ${poppins.variable} ${inter.variable} font-body antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
