"use client";

import { toPersianDigits } from "@/components/header";
import Image from "next/image";

export default function HomeClient() {
  return (
    <main className="font-medium mt-50">
      <div className="z-0 flex gap-10 mx-34 mt-14">
        <div className="flex flex-col items-center w-62 h-88 pt-10 px-5 rounded-3xl bg-neutral-900">
          <Image className="" width={158} height={158} alt="giftcard" src="/giftcard.webp" />
          <h3 className="text-neutral-100">گیفت کارت 10 دلار پلی استیشن🎮</h3>
          <div className="flex justify-between w-full mt-4">
            <div className="relative w-14 h-14 text-center rounded-full border-rose-400 bg-rose-500 shadow-lg shadow-rose-400">
              <p className="text-white blur-[0.5px] absolute top-1/2 left-1/2 -translate-1/2">تخفیف</p>
            </div>
            <div dir="ltr" className="text-amber-700">
              <del>{toPersianDigits("1،065،000")}</del>
              <p className="label">{toPersianDigits("1،065،000")}</p>
            </div>
          </div>
        </div>
        <div className="flex-1 relative rounded-3xl bg-gradient-to-t h-88 from-orange-400 to-orange-600">
          <p className="bg-[#55555597] text-white p-2 absolute top-1/4 -right-1/12  -translate-x-1/2 -rotate-12">گیفت مکس سایت تخصصی خرید گیفت کارت پلی استیشن</p>
          <button className="text-orange-500 font-bold absolute  top-1/2 -translate-y-1/2 border-none rounded-lg right-16 bg-white p-2 text-xl">
            خرید گیفت کارت پلی استیشن
          </button>
        </div>
      </div>
      <div className="flex items-center justify-evenly p-5 shadow-lg shadow-neutral-400 rounded-lg mx-34 mt-10 hover:-translate-y-1 duration-250 ease-out">
        <div>
          <span className="text-2xl inline-block">⭐</span>
          <h3 className="inline-block">چرا از <span className="text-green-800">گیفت مکس</span> خرید کنیم؟</h3>
        </div>
        
        <div className="flex items-center border p-2 border-white rounded-lg duration-250 ease-out hover:border-neutral-500 hover:shadow-md hover:bg-neutral-100 hover:-translate-y-1">
          <span className="text-5xl">💳</span>
          <div>
            <h4>پرداخت مطمئن</h4>
            <p className="text-sm font-light">پرداخت امن آنلاین</p>
          </div>
        </div>
        <div className="flex items-center border p-2 border-white rounded-lg duration-250 ease-out hover:border-neutral-500 hover:shadow-md hover:bg-neutral-100 hover:-translate-y-1">
          <span className="text-5xl">🎧</span>
          <div>
            <h4>پشتیبانی ۲۴ ساعته</h4>
            <p className="text-sm font-light">در تمام طول هفته</p>
          </div>
        </div>
        <div className="flex items-center border p-2 border-white rounded-lg duration-250 ease-out hover:border-neutral-500 hover:shadow-md hover:bg-neutral-100 hover:-translate-y-1">
          <span className="text-5xl">🚚</span>
          <div>
            <h4>تحویل آنی سفارشات</h4>
            <p className="text-sm font-light">تحویل سریع و خودکار</p>
          </div>
        </div>
        <div className="flex items-center border p-2 border-white rounded-lg duration-250 ease-out hover:border-neutral-500 hover:shadow-md hover:bg-neutral-100 hover:-translate-y-1">
          <span className="text-5xl">🏷️</span>
          <div>
            <h4>تضمین قیمت</h4>
            <p className="text-md font-light">ارزان‌تر از همه جا</p>
          </div>
        </div>
      </div>
    </main>
  )
}