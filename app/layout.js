import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Hind_Siliguri, Noto_Serif_Bengali } from "next/font/google";
const body = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "600"], variable: "--body" });
const head = Noto_Serif_Bengali({ subsets: ["bengali", "latin"], variable: "--head" });
export const metadata = { title: "The Scholars", description: "Class 5 ও 8 বৃত্তি প্রস্তুতি" };
export default function Layout({ children }) {
  return (
    <html lang="bn" className={`${body.variable} ${head.variable}`}>
      <body>
        <Header />
        <main className="mx-auto max-w-6xl px-5 py-12">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
