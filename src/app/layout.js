import "./globals.css";
import { Amiri, Noto_Serif_Bengali, Hind_Siliguri } from "next/font/google";
import Providers from "@/components/common/providers";
import ServiceWorkerRegister from "@/components/common/ServiceWorkerRegister";
import siteConfig from "@/config/siteConfig";

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-noto-serif-bn",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

export const viewport = {
  themeColor: "#081B33",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata = {
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.description.en,
  icons: {
    icon: [
      {
        url: siteConfig.assets.favicon16 || siteConfig.assets.favicon,
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: siteConfig.assets.favicon32 || siteConfig.assets.favicon,
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: siteConfig.assets.appleTouchIcon,
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: siteConfig.name.en,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="bn"
      data-scroll-behavior="smooth"
      className={`h-full antialiased ${amiri.variable} ${notoSerifBengali.variable} ${hindSiliguri.variable}`}
    >
      <head>
        <link
          rel="preload"
          href={siteConfig.assets.fonts.bornomalaRegular}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href={siteConfig.assets.fonts.bornomalaBold}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href={siteConfig.assets.fonts.ubuntuSans}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 dark:bg-surface-dark text-text-body">
        <ServiceWorkerRegister />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
