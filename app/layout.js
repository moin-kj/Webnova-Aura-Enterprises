import { Poppins } from "next/font/google";
import "./globals.css";
import SiteChrome from "./components/siteChrome";
import { buildMetadata } from "../lib/buildMetadata";
import StructuredData from "./components/structuredData";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = await buildMetadata("home");

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#20B15A" },
    { media: "(prefers-color-scheme: dark)", color: "#20B15A" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full">
        <StructuredData />
        <SiteChrome>{children}</SiteChrome>
        </body>
    </html>
  );
}
