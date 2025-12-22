"use client";
import { digitsEnToFa } from "@persian-tools/persian-tools";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { UseMainPageContext } from "./main-page-context";

export interface CountdownProps {
  seconds: number;
  minutes: number;
  hours: number;
  days: number;
}

export interface GiftCartProps {
  titleEn?: string;
  title: string;
  price: number;
  priceWithoutOff?: number;
  img: string;
  tether: number;
  href?: string;  
  specialOffer?: boolean;
  countdownTime?: number;
  countdownEn?: boolean;
  mt?: boolean;
  onTimeChange?: (time: CountdownProps) => void;
}

export default function GiftCart(props: GiftCartProps) {
  const { Products, setProducts } = UseMainPageContext();
  const {
    titleEn,
    title,
    price,
    priceWithoutOff,
    img,
    tether,
    href,
    specialOffer,
    countdownTime,
    countdownEn,
    mt,
    onTimeChange
  } = props;

  const after = new Date(Date.now() + (countdownTime || 0));
  const [countdown, setCountdown] = useState<CountdownProps | null>(null)
  useEffect(() => {
      const interval = setInterval(() => {
        const delta_time = after.getTime() - Date.now();
        if (delta_time <= 0) {
          return clearInterval(interval);
        }
        const new_time = {
          seconds: Math.floor((delta_time / 1000) % 60),
          minutes: Math.floor((delta_time / 1000 / 60) % 60),
          hours: Math.floor((delta_time / 1000 / 60 / 60) % 24),
          days: Math.floor(delta_time / 1000 / 60 / 60 / 24)
        };
        setCountdown(new_time);
        if (onTimeChange) {
          onTimeChange(new_time);
        }
      }, 1000);
      return () => clearInterval(interval);
  }, [countdownEn]);

  const handleAddProduct = (title: string, price: number) => {
    const _product = Products.find((i) => i.title === title);
    if (!_product)
      setProducts(prev => [...prev, { title, price, count: 1 }]);
  }

  return (
    <div className="w-full flex flex-col h-full">
      <div
        className="
          group w-full h-full relative flex flex-col justify-between items-center px-3 bg-gradient-to-tl from-gradient-first to-gradient-second pt-10 pb-3 rounded-xl text-center align-middle snap-start">
        {specialOffer && (
          <Image className="absolute left-0 top-0 w-[83px] aspect-[1.194174] lg:w-[113px]" src="/specialOffer.svg" alt="specialOffer" width={123} height={105} />
        )}
        {titleEn && (
          <p className="mt-7 text-white z-10">{titleEn}</p>
        )}
        <div className="absolute top-8 left-1/2 -translate-x-1/2">
          <div 
            className="
              relative w-20 h-4 rounded-lg bg-white
              before:absolute before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/3 before:w-4 before:h-6 before:rounded-full  before:bg-white"></div>
        </div>
        <div className="relative">
          <div className="absolute w-14 h-14 left-1/2 translate-x-1/2 top-1/3 -translate-y-2/3 p-1 aspect-square rounded-lg overflow-hidden text-black bg-app-skeleton z-20">
            <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">card {tether}$</p>
          </div>
          <Image 
            className={`duration-300 group-hover:scale-105 z-0 ${mt ? "mt-5" : ""}`}
            src={img}
            alt={img}
            width={90}
            height={90} />
        </div>
        <p className="flex-1 flex items-end text-white font-bold duration-300 group-hover:text-app-pink">{digitsEnToFa(title)}</p>
        <p className="text-white duration-300 group-hover:text-app-pink">تومان {new Intl.NumberFormat('fa-IR').format(price)}</p>
        {priceWithoutOff && (
          <s className="text-app-pink text-sm">تومان {new Intl.NumberFormat('fa-IR').format(priceWithoutOff)}</s>
        )}
        {countdown && (
          <div dir="ltr" className="w-full mx-auto my-1 flex justify-center gap-1 text-white text-lg">
            <div className="relative w-8 h-8 rounded-lg bg-white">
              <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-black align-middle">{digitsEnToFa(countdown.days)}</p>
            </div>
            <p>:</p>
            <div className="relative w-8 h-8 rounded-lg bg-white">
              <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-black align-middle">{digitsEnToFa(countdown.hours)}</p>
            </div>
            <p>:</p>
            <div className="relative w-8 h-8 rounded-lg bg-white">
              <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-black align-middle">{digitsEnToFa(countdown.minutes)}</p>
            </div>
            <p>:</p>
            <div className="relative w-8 h-8 rounded-lg bg-white">
              <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-black align-middle">{digitsEnToFa(countdown.seconds)}</p>
            </div>
          </div>
        )}
        {href ? (
          <Link href={href} className="w-full text-[14px] mt-1 p-2 text-white bg-[#ffffff00] backdrop-brightness-75 rounded-lg overflow-hidden">ورود به صفحه محصول</Link>
        ) : (
          <button className="w-full mt-1 p-2 text-white bg-[#ffffff00] backdrop-brightness-110 rounded-lg overflow-hidden">افزودن به سبد خرید</button>
        )}
      </div>
      {href && (
        <Link 
          href="#payment-container"
          onClick={() => handleAddProduct(title, price)}
          className="
            w-full bg-app-red text-white text-center mt-2 rounded-md p-2
            ">
          افزودن به سبد خرید
        </Link>
      )}
    </div>

  )
}

