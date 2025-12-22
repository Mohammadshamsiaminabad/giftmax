import localFont from "next/font/local";


export const notoSansArabic = localFont({
  src: [
    {
      path: "./fonts/NotoSansArabic-Thin.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "./fonts/NotoSansArabic-ExtraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "./fonts/NotoSansArabic-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/NotoSansArabic-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/NotoSansArabic-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/NotoSansArabic-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/NotoSansArabic-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/NotoSansArabic-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "./fonts/NotoSansArabic-Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-noto-arabic",
  display: "swap",
});