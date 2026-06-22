import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "@/app/globals.css";
import Navbar from "@/components/Navbar";
import Preloader from "@/components/Preloader";
import { Locale } from "@/lib/dictionary";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Muhammad Rasya Fadilah | Larper Developer",
    template: "%s | Muhammad Rasya Fadilah",
  },
  description:
    "Website portofolio personal Larper Developer yang colorful dan interaktif.",
  openGraph: {
    title: "Muhammad Rasya Fadilah | Larper Developer",
    description: "Portofolio interaktif dan modern dari seorang Larper Developer.",
    url: "/",
    siteName: "Muhammad Rasya Fadilah",
    images: [
      {
        url: "/images/hero2.png",
        width: 1200,
        height: 630,
        alt: "Muhammad Rasya Fadilah Portfolio Thumbnail",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Rasya Fadilah | Larper Developer",
    description: "Portofolio interaktif dan modern dari seorang Larper Developer.",
    images: ["/images/hero2.png"],
  },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  // 1. PERUBAHAN DISINI: 'Locale' diganti jadi 'string' agar Next.js tidak marah
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <html lang={locale}>
      <body
        className={`${plusJakartaSans.className} bg-brand-bg text-brand-text antialiased selection:bg-brand-pink selection:text-white `}
      >
        <Preloader />

        {/* 2. PERUBAHAN DISINI: Tambahkan 'as Locale' agar komponen Navbar tetap aman */}
        <Navbar locale={locale as Locale} />

        <main className="pt-14 min-h-screen px-6 md:px-12 max-w-6xl mx-auto w-full overflow-x-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}
