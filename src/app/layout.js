import "./globals.css";
import TopAdBanner from "@/components/TopAdBanner";
import TopBar from "@/components/TopBar";
import MainMenu from "@/components/MainMenu";

export const metadata = {
  title: "XGenTradeWorld",
  description: "Markets, news, analysis, and education.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0a] text-blue-100">
        <TopAdBanner />
        <TopBar />
        <MainMenu />
        {children}
      </body>
    </html>
  );
}
