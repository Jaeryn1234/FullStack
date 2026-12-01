/*
 * Name: Jaeryn Franco
 * Date: November 28, 2026
 * Program: IMR Movies Root layout
 * Description: This is the root layout that wraps every page of the IMR Movies app.
 * Input: it receives the current page's content through the "children" prop from Next.js.
 * Processing: it loads the global Tailwind styles, sets the page metadata, and places the page content
 * between the shared Navbar and Footer.
 * Output: it renders the full HTML page with the navbar at the top, the page in the middle, and the footer at the bottom.
 */
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface RootLayoutProps {
  children: React.ReactNode;
}

export const metadata: Metadata = {
  title: "Assignment 3",
  description: "Full Stack",
};

const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    // suppressHydrationWarning: browser extensions (e.g. one adding class="mdl-js") edit <html> before React loads
    <html lang="en" suppressHydrationWarning>
      <body className="bg-[#12294F] min-h-screen flex flex-col">
        <Navbar />
        {/* Current page content */}
        <main className="flex-1 bg-[#F8FAFC]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
};
export default RootLayout;

