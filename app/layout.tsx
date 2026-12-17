import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import {ThemeProvider} from './provider'

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Raj Prajapati | Flutter Developer",
  description: "Flutter developer and Mid-Level Engineer building financial, public-service, and health applications. Explore Raj Prajapati’s experience and selected mobile projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
      <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
        {children}
        </ThemeProvider>
        </body>
    </html>
  );
}
