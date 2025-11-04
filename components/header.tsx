"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BiPhone, BiLayer } from "react-icons/bi";
import { GrUp } from "react-icons/gr";
import { MdAlarmOff } from "react-icons/md";

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[parseInt(d)]);
}

const data = [
  {
    title: "دسته بندی گیفت کارت",
    url: "#",
    data: [
      {
        title: "⚡گیفت کارت  پلی استیشن us",
        url: "#",
        data: [
          {
            title: "گیفت کارت ۱ دلار پلی استیشن آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت 2 دلار پلی استیشن آمریکا 🇺🇸",
            url: "#"
          },
          {
            title: "گیفت کارت 3 دلار پلی استیشن آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت 5 دلار پلی استیشن 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت 10 دلار پلی استیشن 🇺🇸🎮",
            url: "#",
          },
          {
            title: "گیفت کارت 20 دلار پلی استیشن 🇺🇸🎮",
            url: "#",
          },
          {
            title: "گیفت کارت 25 دلار پلی استیشن 🇺🇸🎮",
            url: "#",
          },
          {
            title: "گیفت کارت 50 دلار پلی استیشن 🇺🇸🎮",
            url: "#",
          },
          {
            title: "گیفت کارت 60 دلار پلی استیشن 🇺🇸 🎮",
            url: "#",
          },
          {
            title: "گیفت کارت 75 دلار پلی استیشن 🇺🇸🎮",
            url: "#",
          },
          {
            title: "گیفت کارت 100 دلار پلی استیشن 🇺🇸🎮",
            url: "#",
          },
          {
            title: "اشتراک پلی استیشن پلاس اسنشیال 1 ماه",
            url: "#",
          },
          {
            title: "اشتراک پلی استیشن پلاس اسنشیال 3 ماه",
            url: "#",
          },
          {
            title: "اشتراک پلی استیشن پلاس اسنشیال 12 ماه",
            url: "#",
          },
        ]
      },
      {
        title: "⚡گیفت کارت ایکس باکس",
        url: "#",
        data: [
          {
            title: "ایکس باکس لایو گلد1 ماه",
            url: "#",
          },
          {
            title: "ایکس باکس گلد 14 روزه",
            url: "#",
          },
          {
            title: "گیفت کارت ایکس باکس 1 دلار 🇺🇸",
            url: "#",
          },
          {
            title: "ایکس باکس لایو گلد 3ماه",
            url: "#",
          },
          {
            title: "گیفت کارت ایکس باکس 100 دلار 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت ایکس باکس 60 دلار 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت ایکس باکس 50دلار 🇺🇸",
            url: "#",
          },
          {
            title: "Ea Aaccess یک ماه ایکس باکس وان",
            url: "#",
          },
          {
            title: "Ea Aaccess دوازده ماه ایکس باکس",
            url: "#",
          },
          {
            title: "ایکس باکس لایو گلد 12 ماه",
            url: "#",
          },
          {
            title: "گیفت کارت ایکس باکس 10 دلار 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت ایکس باکس 25 دلار 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت ایکس باکس 20 دلار 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت ایکس باکس 15دلار 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت ایکس باکس 100 دلار 🇺🇸",
            url: "#",
          },
        ]
      },
      {
        title: "⚡گیفت کارت اپل-آیتونز 🇺🇸",
        url: "#",
        data: [
          {
            title: "گیفت کارت اپل آیتونز 2 دلار",
            url: "#",
          },
          {
            title: "گیفت کارت اپل آیتونز 3 دلار 📱",
            url: "#",
          },
          {
            title: "گیفت کارت اپل آیتونز 4 دلار 🇺🇸📱",
            url: "#",
          },
          {
            title: "گیفت کارت اپل آیتونز 5 دلار 🇺🇸📱",
            url: "#",
          },
          {
            title: "گیفت کارت اپل آیتونز 10 دلار 📱",
            url: "#",
          },
          {
            title: "گیفت کارت اپل آیتونز 20 دلار 🇺🇸📱",
            url: "#",
          },
          {
            title: "گیفت کارت اپل آیتونز 25 دلار 🇺🇸📱",
            url: "#",
          },
          {
            title: "گیفت کارت اپل آیتونز 30 دلار 🇺🇸📱",
            url: "#",
          },
          {
            title: "گیفت کارت اپل آیتونز 50 دلار 📱",
            url: "#",
          },
          {
            title: "گیفت کارت اپل آیتونز 100دلار 📱",
            url: "#",
          },
        ]
      },
      {
        title: "⚡ گیفت کارت استیم",
        url: "#",
        data: [
          {
            title: "گیفت کارت 3 دلاری استیم گلوبال",
            url: "#",
          },
          {
            title: "گیفت کارت 5 دلاری استیم گلوبال",
            url: "#",
          },
          {
            title: "گیفت کارت 6 دلاری استیم گلوبال",
            url: "#",
          },
          {
            title: "گیفت کارت 9دلار استیم گلوبال",
            url: "#",
          },
          {
            title: "گیفت کارت 10 دلار استیم گلوبال",
            url: "#",
          },
          {
            title: "گیفت کارت 15 دلار استیم گلوبال",
            url: "#",
          },
          {
            title: "گیفت کارت 20 دلار استیم گلوبال",
            url: "#",
          },
          {
            title: "گیفت کارت 25 دلار استیم گلوبال",
            url: "#",
          },
          {
            title: "گیفت کارت 30 دلاری استیم گلوبال",
            url: "#",
          },
          {
            title: "گیفت کارت 50 دلار استیم گلوبال",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 10 دلار آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 20 دلار آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 30 دلار آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 50 دلار آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 60 دلار آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 100 دلار آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 10 دلار ترکیه",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 25 دلار ترکیه",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 50 دلار ترکیه",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 100 دلار",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 100 پزو – آرژانتین 🇦🇷",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 200 پزو – آرژانتین 🇦🇷",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 300 پزو – آرژانتین 🇦🇷",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 500 پزو – آرژانتین 🇦🇷",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 1000 پزو – آرژانتین 🇦🇷",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 40hk هنگ کنگ",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 80hk هنگ کنگ",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 300hk هنگ کنگ",
            url: "#",
          },
          {
            title: "گیفت کارت استیم 100hk",
            url: "#",
          },

        ]
      },
      {
        title: "⚡گیفت کارت ریزرگلد",
        url: "#",
        data: [
          {
            title: "گیفت کارت 5 دلار ریزرگلد آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت 10 دلار ریزرگلد آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت 20 دلار ریزرگلد آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت 50 دلار ریزرگلد آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت 100 دلار ریزرگلد آمریکا 🇺🇸",
            url: "#",
          },
        ]
      },
      {
        title: "⚡گیفت کارت گوگل پلی",
        url: "#",
        data: [
          {
            title: "گیفت کارت گوگل پلی 5 دلار",
            url: "#",
          },
          {
            title: "گیفت کارت گوگل پلی 10 دلار",
            url: "#",
          },
          {
            title: "گیفت کارت گوگل پلی 15 دلار",
            url: "#",
          },
          {
            title: "گیفت کارت گوگل پلی 20 دلار",
            url: "#",
          },
          {
            title: "گیفت کارت گوگل پلی 25 دلار",
            url: "#",
          },
          {
            title: "گیفت کارت گوگل پلی 30 دلار",
            url: "#",
          },
          {
            title: "گیفت کارت گوگل پلی 50 دلار",
            url: "#",
          },
          {
            title: "گیفت کارت گوگل پلی 60 دلار",
            url: "#",
          },
          {
            title: "گیفت کارت گوگل پلی 100 دلار",
            url: "#",
          },
        ]
      },
      {
        title: "⚡دلار پابجی موبایل",
        url: "#",
        data: [
          {
            title: "۶۰ یوسی پابجی موبایل",
            url: "#",
          },
          {
            title: "190 یوسی پابجی موبایل",
            url: "#",
          },
          {
            title: "325 یوسی پابجی موبایل",
            url: "#",
          },
          {
            title: "650 یوسی پابجی موبایل",
            url: "#",
          },
          {
            title: "1800 یوسی پابجی موبایل",
            url: "#",
          },
          {
            title: "3850 یوسی پابجی موبایل",
            url: "#",
          },
          {
            title: "8100 یوسی پابجی موبایل",
            url: "#",
          },
          {
            title: "16200 یوسی پابجی موبایل",
            url: "#",
          },
        ]
      },
      {
        title: "⚡ گیفت کارت وانیلا",
        url: "#",
        data: [
          {
            title: "گیفت کارت ۲۰ دلار ویزا وانیلا آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت 25 دلار ویزا وانیلا آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت 50 دلار ویزا وانیلا آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت 100 دلار ویزا وانیلا آمریکا 🇺🇸",
            url: "#",
          },
        ]
      },
      {
        title: "⚡گیفت کارت نینتندو",
        url: "#",
        data: [
          





          {
            title: "گیفت کارت 10 دلار نینتندو آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت 20 دلار نینتندو آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت 45 دلار نینتندو آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "گیفت کارت 50دلار نینتندو آمریکا 🇺🇸",
            url: "#",
          },
          {
            title: "نینتندو آنلاین 3 ماه",
            url: "#",
          },
          {
            title: "نینتندو آنلاین 12 ماه",
            url: "#",
          },
        ]
      },
      {
        title: "⚡جم فری فایر + الماس",
        url: "#",
        data: [
          




          {
            title: "جم فری فایر بسته 100 تایی+ 10 الماس💎",
            url: "#",
          },
          {
            title: "جم فری فایر بسته 210 تایی+ 21 الماس 💎",
            url: "#",
          },
          {
            title: "جم فری فایر بسته 530تایی+53 الماس 💎",
            url: "#",
          },
          {
            title: "جم فری فایر بسته 1080 تایی+108 الماس💎",
            url: "#",
          },
          {
            title: "جم فری فایر بسته 2200 تایی+ 220",
            url: "#",
          },
        ],
      },
      {
        title: "⚡یوسی پابجی موبایل",
        url: "#",
        data: [
          {
            title: "۶۰ یوسی پابجی موبایل",
            url: "#",
          },
          {
            title: "190 یوسی پابجی موبایل",
            url: "#",
          },
          {
            title: "325 یوسی پابجی موبایل",
            url: "#",
          },
          {
            title: "650 یوسی پابجی موبایل",
            url: "#",
          },
          {
            title: "1800 یوسی پابجی موبایل",
            url: "#",
          },
          {
            title: "3850 یوسی پابجی موبایل",
            url: "#",
          },
          {
            title: "8100 یوسی پابجی موبایل",
            url: "#",
          },
          {
            title: "16200 یوسی پابجی موبایل",
            url: "#",
          },
        ],
      },
      {
        title: "⚡اسپاتیفای ( Spotify )",
        url: "#",
        data: [
          {
            title: "گیفت کارت اسپاتیفای 10 دلار 🎧",
            url: "#",
          },
          {
            title: "گیفت کارت اسپاتیفای 30 دلار 🎧",
            url: "#",
          },
        ],
      }
    ]
  },
  {
    title: "محتوا و وبلاگ",
    data: [
      {
        title: "آموزش استفاده از ...",
        url: "#",
        data: [
          {
            title: "آموزش استفاده از گیفت کارت اپل آیتونز",
            url: "#",
          },
          {
            title: "آموزش استفاده از گیفت کارت گوگل پلی و ریدیم",
            url: "#",
          },
          {
            title: "آموزش استفاده از گیفت کارت پلی استیشن",
            url: "#",
          },
          {
            title: "آموزش استفاده از گیفت کارت روبولوکس",
            url: "#",
          },
          {
            title: "آموزش استفاده از گیفت کارت اورجین Orjin",
            url: "#",
          },
          {
            title: "آموزش استفاده از گیفت کارت فورتینایت",
            url: "#",
          },
          {
            title: "آموزش استفاده از گیفت کارت مینت",
            url: "#",
          },
          {
            title: "آموزش استفاده از گیفت کارت آمازون",
            url: "#",
          },
          {
            title: "آموزش استفاده از گیفت کارت اسپاتیفای",
            url: "#",
          },
          {
            title: "آموزش استفاده از گیفت کارت مایکروسافت",
            url: "#",
          },
          {
            title: "آموزش استفاده از گیفت کارت نینتندو",
            url: "#",
          },
          {
            title: "آموزش استفاده از گیفت کارت اسکایپ",
            url: "#",
          },
          {
            title: "آموزش استفاده از گیفت کارت Leage Of the Legend",
            url: "#",
          },
          {
            title: "آموزش نحوه استفاده از گیفت کارت روبولوکس (Robolox)",
            url: "#",
          },
          {
            title: "آموزش استفاده و خرید گیفت کارت APEX Legend",
            url: "#",
          },
          {
            title: "آموزش استفاده گیفت کارت اچ ار کی گیم (HRK Game)",
            url: "#",
          },
          {
            title: "آموزش استفاده از گیفت کارتهای facebook",
            url: "#",
          },
          {
            title: "آموزش استفاده از گیفت کارت های مایکروسافت",
            url: "#",
          },
          {
            title: "آموزش استفاده از گيفت كارت بتل نت | Battle.net",
            url: "#",
          },
          {
            title: "⚡رفع مشکل ارورر گیفت کارت گوگل ⚡",
            url: "#",
          },
          {
            title: "آموزش ساخت اپل آیدی رایگان از طریق iPhone",
            url: "#",
          },
          {
            title: "آموزش نحوه رزرو هتل از سایت Hotels.com🏨",
            url: "#",
          },
          {
            title: "آموزش رفع مشکلات گیم پس آلتیمیت بعد از خرید Gamepass",
            url: "#",
          },
          {
            title: "آموزش شارژ اپل آیدی با گیفت کارت آی تیونز",
            url: "#",
          },
          {
            title: "مشکلات و سوالات مربوط به استفاده از گیفت کارت آیتونز",
            url: "#",
          },
          {
            title: "سئوالات متداول و حل مشکلات پابجی موبایل",
            url: "#",
          },
          {
            title: "لیست ارورها و مشکلات رایج و راه حل های ممکن در گیفت کارت ایکس باکس واستفاده درکنسول xbox one",
            url: "#",
          },
        ]
      },
      {
        title: "اخبار",
        url: "#",
        data: []
      },
      {
        title: "دسته بندی وبلاگ",
        url: "#",
        data: [
          {
            title: "پلی استیشن (Playstation)",
            url: "#",
          },
          {
            title: "اپل (Itunes)",
            url: "#",
          },
          {
            title: "استیم (Steam)",
            url: "#",
          },
          {
            title: "ارزدیجیتال و ویزاکارت",
            url: "#",
          },
          {
            title: "گیفت کارتهای متفرقه",
            url: "#",
          },
          {
            title: "گوگل پلی (Google Play)",
            url: "#",
          },
          {
            title: "ایکس باکس ( Xbox )",
            url: "#",
          },
          {
            title: "پایجی موبایل (پرایم ، پرایم پلاس ..)",
            url: "#",
          },
          {
            title: "اسپاتیفای (Spotify)",
            url: "#",
          },
          {
            title: "گیفت کارتهای متفرقه",
            url: "#",
          },
          {
            title: "نینتندوسوئیچ (Nintendo Switch)",
            url: "#",
          },
        ],
      }
    ]
  },
  {
    title: "گیفت کارت متفرقه",
    data: [
      {
        title: "گیفت کارت پلی استیشن 🇬🇧/🇦🇪",
        url: "#",
       

        data: [
          {
            title: "گیفت کارت پلی استیشن امارات 10 دلار",
            url: "#",
          },
          {
            title: "گیفت کارت پلی استیشن امارات 50 دلار",
            url: "#",
          },
        ],
      },
      {
        title: "گیفت کارت روبلاکس",
        url: "#",
        data: [
          {
            title: "گیفت کارت روبلاکس 10 دلار آمریکا ⚔️",
            url: "#",
          },
          {
            title: "گیفت کارت روبلاکس 20 دلار آمریکا ⚔️",
            url: "#",
          },
          {
            title: "گیفت کارت روبلاکس 50 دلار آمریکا ",
            url: "#",
          },
        ],
      },
      {
        title: "گیفت کارت hotels.com",
        url: "#",
        data: [
          {
            title: "گیفت کارت 50 دلار Hotels.com 🏨",
            url: "#",
          },
          {
            title: "گیفت کارت 100 دلار Hotels.com 🏨",
            url: "#",
          },
        ],
      },
      {
        title: "گیفت کارت گیم استاپ",
        url: "#",
        data: [
          {
            title: "گیفت کارت 5 دلار GameStop 🎮",
            url: "#",
          },
          {
            title: "گیفت کارت 10 دلار GameStop 🎮",
            url: "#",
          },
        ],
      },
      {
        title: "گیفت کارت بلیزارد",
        url: "#",
        data: [
          {
            title: "گیفت کارت 5 دلار بلیزارد بتل نت 🎯",
            url: "#",
          },
          {
            title: "گیفت کارت 10 دلار بلیزارد بتل نت 🎯",
            url: "#",
          },
          {
            title: "گیفت کارت 50 دلار بلیزارد بتل نت 🎯",
            url: "#",
          },
        ],
      },
      {
        title: "گیفت کارت نت فلیکس",
        url: "#",
        data: [
          {
            title: "گیفت کارت نتفلیکس 20 دلار🎥",
            url: "#",
          },
          {
            title: "گیفت کارت نتفلیکس 50 دلار 🎥",
            url: "#",
          },
        ],
      }
    ]
  },
  {
    title: "مطالب برگزیده گیفت مکس",
    url: "#",
    data: [
      {
        title: "جرایم سایبری",
        url: "#",
        data: [
          {
            title: "فیشینگ چیست ؟ معضل سایتهای خرید",
            url: "#",
          },

        ]
      }
    ]
  }
];


export default function Header() {
  const [categoryIndex, setCategoryIndex] = useState<number | null>(null);
  const [category2Index, setCategory2Index] = useState<number | null>(null);

  return (
    <header className="fixed top-0 left-0 right-0 shadow-md z-50">
      <div className="flex justify-between items-center px-10">
        <Image width={150} height={75} alt="main_logo" src="/main_logo.png" />
        <div className="flex items-center pl-5 gap-10 bg-blue-500 rounded-2xl">
          <div className="flex justify-between gap-5 items-center bg-white rounded-2xl p-5">
            <nav>
              <ul className="text-gray-600">
                <li className="inline-block mx-2 px-2 border-l hover:text-blue-500 hover:scale-105 duration-150"><Link href="#">خانه</Link></li>
                <li className="inline-block mx-2 px-2 border-l hover:text-blue-500 hover:scale-105 duration-150"><Link href="#">فروشگاه</Link></li>
                <li className="inline-block mx-2 px-2 border-l hover:text-blue-500 hover:scale-105 duration-150"><Link href="#">قوانین و مقررات</Link></li>
                <li className="inline-block mx-2 px-2 border-l hover:text-blue-500 hover:scale-105 duration-150"><Link href="#">تماس با ما</Link></li>
                <li className="inline-block mx-2 px-2 border-l hover:text-blue-500 hover:scale-105 duration-150"><Link href="#">وبلاگ</Link></li>
                <li className="inline-block mx-2 hover:text-blue-500 hover:scale-105 duration-150"><Link href="#">ویدیو اموزشی</Link></li>
              </ul>
            </nav>
            <div className="shadow-md rounded-lg p-2 border border-white hover:border-blue-500 hover:-translate-y-1 duration-250">
              <div className="inline-block border-l px-2">
                <BiPhone className="inline-block mx-2 text-blue-500" size={24} />
                <h3 className="inline-block">پشتیبانی</h3>
              </div>
              <p className="inline-block px-2 text-blue-500">{toPersianDigits("09372821372")}</p>
            </div>
          </div>
          <div>
            <Image className="inline-block mx-2 cursor-pointer" width={24} height={24} alt="searching" src="/searching.png" />
            <div className="bg-white p-1 mx-2 rounded-sm inline-block hover:scale-105 duration-250 cursor-pointer">
              <h3 className="text-gray-600">وارد شوید/عضویت</h3>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-evenly gap-5 pt-5 px-28">
        <div className="z-50 group/categories relative pb-4 hover:text-blue-500 duration-200">
          <BiLayer className="inline-block" size={24} />
          <p className="inline-block mx-3">دسته بندی</p>
          <GrUp className="inline-block group-hover/categories:rotate-180 duration-200" />
          <div className="bg-blue-500 absolute left-1/2 -translate-x-1/2 bottom-0 w-0 h-1 duration-200 group-hover/categories:w-4 rounded-t-full"></div>
          <div className="flex absolute top-[102%] right-0 w-[60vw] overflow-hidden max-h-0 bg-white rounded-2xl shadow-lg transition-[max-height] group-hover/categories:max-h-52 duration-500 px-4">
            <div className="text-[12px] min-w-40 max-w-40 border-l border-neutral-500 my-2 px-4">
              {data.map((item, index) => (
                <Link href={item.url || "#"} style={categoryIndex === index ? { backgroundColor: "#3b82f6", color: "#fff" }: {}} onMouseMove={() => setCategoryIndex(index)} key={index} className="block text-neutral-500 p-1 my-2 rounded-sm hover:bg-blue-500 hover:text-white duration-300">{item.title}</Link>
              ))}
            </div>
            <div className="text-[12px] min-w-40 max-w-40 border-l overflow-auto border-neutral-500 my-2 px-4">
              {data[categoryIndex!]?.data?.map((item, index) => (
                <Link href={item.url || "#"} style={category2Index === index ? { backgroundColor: "#3b82f6", color: "#fff" }: {}} onMouseMove={() => setCategory2Index(index)} key={index} className="block text-neutral-500 p-1 my-2 rounded-sm hover:bg-blue-500 hover:text-white duration-300">{item.title}</Link>
              ))}
            </div>
            <div className="flex-1 flex flex-wrap overflow-auto text-[10px] my-2 px-4">
              {data[categoryIndex!]?.data[category2Index!]?.data.map((item, index) => (
                <Link href={item.url || "#"} key={index} className="block text-neutral-500 max-h-12 min-w-26 basis-1/3 p-1 my-2 rounded-sm hover:bg-blue-500 hover:text-white duration-300">{item.title}</Link>
              ))}
            </div>
          </div>
        </div>
        <Link className="group hover:text-blue-500 duration-250 relative pb-4" href="#">
          <p>دی ان اس گیمینگ ( آپدیت روزانه )</p>
          <div className="bg-blue-500 absolute left-1/2 -translate-1/2 bottom-0 w-0 h-1 duration-250 group-hover:w-4 rounded-t-full"></div>
        </Link>
        <Link className="group hover:text-blue-500 duration-250 relative pb-4" href="#">
          <p>آموزش ساخت اپل آیدی ( Apple Id )</p>
          <div className="bg-blue-500 absolute left-1/2 -translate-1/2 bottom-0 w-0 h-1 duration-250 group-hover:w-4 rounded-t-full"></div>
        </Link>
        <Link className="group hover:text-blue-500 duration-250 relative pb-4" href="#">
          <p>آدرس فیک (Fake Adress) برای حل مشکلات هویتی</p>
          <div className="bg-blue-500 absolute left-1/2 -translate-1/2 bottom-0 w-0 h-1 duration-250 group-hover:w-4 rounded-t-full"></div>
        </Link>
        <Link className="hover:text-red-600 duration-250" href="#">
          <p className="inline-block">تخفیف های زمان دار</p>
          <MdAlarmOff size={24} className="inline-block text-red-600 mx-2" />
        </Link>
      </div>
    </header>
  );
}