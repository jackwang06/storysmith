import { Manrope, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-ui"
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-story",
  weight: ["400", "600", "700"]
});

export const metadata = {
  title: "StorySmith",
  description: "AI short story generation workspace"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${sourceSerif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
