import { Cairo, Aref_Ruqaa } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

const arefRuqaa = Aref_Ruqaa({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-aref-ruqaa",
  display: "swap",
});

export const metadata = {
  title: "العيد الصغير 🎈 | عيد الفطر المبارك",
  description: "أجمل التهاني بمناسبة عيد الفطر المبارك، فرحة العيد والعيدية والكحك",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${arefRuqaa.variable}`}>
      <body className="font-cairo antialiased">{children}</body>
    </html>
  );
}
