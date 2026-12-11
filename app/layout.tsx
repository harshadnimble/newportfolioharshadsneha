import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import KineticGrid from "@/components/ui/kinetic-grid";
import DisableContextMenu from "./components/DisableContextMenu";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Harshad Nimble — Visual Designer",
  description:
    "Portfolio of Harshad Nimble, Lead Visual Designer at Sharpsell.ai — brand identity, web and visual design.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full bg-black text-ink">
        <DisableContextMenu />
        <KineticGrid globalColor="monochrome">{children}</KineticGrid>
      </body>
    </html>
  );
}
