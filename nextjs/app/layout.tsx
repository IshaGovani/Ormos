import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster"
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QueryProvider from "@/utils/queryProvider"

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(defaultUrl),
  title: "ORMOS",
  description:
    "A dynamic, inclusive marketplace connecting businesses and consumers globally, fostering innovation, transparency, and growth through seamless transactions and diverse offerings.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={GeistSans.className}>
      <body>
        <QueryProvider>
          <TooltipProvider>
            <Header />
            <main className="min-h-screen flex flex-col p-16">{children}</main>
            <Footer />
            <Toaster/>
          </TooltipProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
