"use client";
import Image from "next/image";

export default function CurrentPrice() {
  return (
    <div
      className="
        relative shadow-[0px_0px_10px_#00000060] text-center rounded-lg mt-5 mx-3 pt-0.5 lg:pr-52 lg:pt-0
        lg:mx-24">
      <p 
        className="
          right-5 top-1/2 mx-2 my-3 text-app-green text-xl font-bold 
          lg:absolute lg:-translate-y-1/2 lg:my-0">آخرین تغیرات قیمت</p>
      <div style={{ scrollbarWidth: "none" }} className="flex gap-3 overflow-auto h-full p-3">
        {new Array(15).fill(0).map((_, index) => (
          <div 
            key={index}
            className="
              flex gap-3 justify-between items-center shrink-0 rounded-full py-1.5 px-3 shadow-[0px_0px_10px_#00000030]">
              <p className="text-sm font-bold text-app-green">12$</p>
              <p className="text-sm">Google Play</p>
              <Image src="/google-play.png" alt="گوگل پلی" width={17} height={19} />
          </div>
        ))}
      </div>
    </div>
  )
}