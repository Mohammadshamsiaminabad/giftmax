"use client";
import { useState } from "react";
import GiftCart, { GiftCartProps, CountdownProps } from "./giftcart";
import { digitsEnToFa } from "@persian-tools/persian-tools";
import Image from "next/image";

interface ProductProps extends GiftCartProps {
  main_title: string;
  description: string;
  video_path: string;
}

export default function Product(props: ProductProps) {
  const { main_title, description, video_path } = props;
  const [countdown, setCountdown] = useState<CountdownProps | null>(null);

  return (
    <div 
      className="
        mt-10 p-5 shadow-[0px_0px_10px_#00000045] rounded-2xl
        lg:mx-24 lg:p-10">
      <div 
        dir="ltr"
        className="
          flex flex-col gap-4 justify-between items-center
          lg:flex-row">
        {countdown && (
          <div dir="ltr" className="flex gap-2 items-center text-xl">
            <div className="flex justify-center items-center w-10 h-10 rounded-lg bg-app-gray text-white">{digitsEnToFa(countdown.days)}</div>
            <p>:</p>
            <div className="flex justify-center items-center w-10 h-10 rounded-lg bg-app-gray text-white">{digitsEnToFa(countdown.hours)}</div>
            <p>:</p>
            <div className="flex justify-center items-center w-10 h-10 rounded-lg bg-app-gray text-white">{digitsEnToFa(countdown.minutes)}</div>
            <p>:</p>
            <div className="flex justify-center items-center w-10 h-10 rounded-lg bg-app-gray text-white">{digitsEnToFa(countdown.seconds)}</div>
          </div>
        )}
        <div dir="rtl" className="text-xl">
          <p className="font-bold">{main_title}</p>
          <p className="">{description}</p>
        </div>
      </div>
      <div 
        className="
          mt-5 flex flex-col justify-between items-center gap-5
          lg:flex-row lg:items-stretch">
        <div className="w-full lg:basis-[25%]">
          <GiftCart {...props} onTimeChange={time => setCountdown(time)} />
        </div>
        <div className="group relative w-full lg:basis-[calc(75%-20px)] aspect-[1.776119] bg-video-img bg-contain bg-no-repeat">
          <Image className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 duration-300 group-hover:scale-90" src="/play-btn.svg" alt="" width={32} height={32} />
        </div>
      </div>
    </div>
  )
}