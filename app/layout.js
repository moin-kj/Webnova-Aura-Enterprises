import { Poppins } from "next/font/google";
import "./globals.css";
import SiteChrome from "./components/siteChrome";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Design Agency",
  description: "Grow customer loyalty and satisfaction.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full">
        <SiteChrome>{children}</SiteChrome>
        </body>
    </html>
  );
}
