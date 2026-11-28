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
    <html lang="en">
      <body className="bg-[#12294F] min-h-screen flex flex-col">
        <Navbar />
        <main className = "flex-1 bg-[#F8FAFC]">
         {children}
        </main>
        <Footer />
      </body>
    </html>
    );
};
export default RootLayout

