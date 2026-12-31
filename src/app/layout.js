import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const description =
  "SEHATRA Hub is a community learning and cultural hub at the TASC public high school in Alasora, Madagascar.";

export const metadata = {
  metadataBase: new URL("https://sehatrahub.vercel.app/"),
  title: "SEHATRA Hub · Community Learning Hub in Madagascar",
  description,
  openGraph: {
    title: "SEHATRA Hub",
    description,
    siteName: "SEHATRA Hub",
    images: ["/hero.avif"],
    type: "website",
  },
  verification: { google: "sEPlB6RCb-CTCb00AxkTcJNzoF7AxDcoyj1ZFczMjNs" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${jakarta.className} bg-white text-[#3a2320]`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}