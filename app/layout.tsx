import "./globals.css";
import { Bricolage_Grotesque } from "next/font/google";
import NavBar from "@/components/NavBar";
import TrackerProvider from "@/components/TrackerProvider";

const font = Bricolage_Grotesque({ subsets: ["latin"] });

export const metadata = { title: "Road to HUMAN", description: "32-day habit tracker" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${font.className} antialiased`}>
        <main className="mx-auto max-w-4xl px-4 pb-28 pt-8">
          <TrackerProvider>{children}</TrackerProvider>
        </main>
        <NavBar />
      </body>
    </html>
  );
}