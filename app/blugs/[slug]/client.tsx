"use client";

import GiftCart from "@/components/giftcart";
import { articles } from "@/components/sidebar";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function BlugPageClient() {
  const [count, setCount] = useState(0);

  return (
    <main>
      <div 
        className="
          mx-3 mt-10
          lg:mx-24">
        <div 
          className="
            flex flex-col gap-5
            lg:grid lg:grid-rows-3 lg:grid-cols-5">
            <div className="w-full overflow-hidden rounded-3xl shadow-[0px_0px_10px_#00000045]">
              <p className="px-10 py-3 w-full text-center bg-app-red text-white">دسته بندی بلاگ</p>
              <ul className="w-full py-4">
                {new Array(11).fill(0).map((_, index) => 
                  <li
                    className={`
                      relative list-disc my-2 text-center duration-300 hover:-translate-x-1
                    `}
                    key={index}>
                    <button 
                      onClick={() => setCount(index)}
                      className={`
                        inline-block align-middle ml-2 w-3 h-3 rounded-sm border border-app-red cursor-pointer
                        ${index === count ? "bg-app-red" : ""}`}>
                    </button>
                    دسته بندی بلاگ
                  </li>
                )}
              </ul>
            </div>
            <div className="p-4 shadow-[0px_0px_10px_#00000045] rounded-3xl lg:row-span-3 lg:col-span-3">
              <Image
                src="/blug-bg.png"
                className="float-left object-cover rounded-2xl mr-4 mb-2"
                alt=""
                width={434}
                height={324}
              />
              <p className="text-xl leading-10">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد. کتابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی و فرهنگ پیشرو در زبان فارسی ایجاد کرد. لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد. کتابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی و فرهنگ پیشرو در زبان فارسی ایجاد کرد. </p>
              <div className="flex gap-20 mt-2">
                <div className="flex gap-2 items-center">
                  <Image className="object-contain grayscale" src="/expire-time.png" alt="" width={18} height={18} />
                  <p>شنبه، 18 اردیبهشت</p>
                </div>
                <div className="flex gap-2 items-center">
                  <Image src="/tag.svg" alt="" width={24} height={24} />
                  <p>دسته بندی</p>
                </div>
              </div>
              <div 
                className="group relative mt-10 aspect-[1.776119] bg-video-img bg-contain bg-no-repeat lg:mx-10">
                <Image className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 duration-300 group-hover:scale-90" src="/play-btn.svg" alt="" width={32} height={32} />
              </div>
            </div>
            <div className="w-full relative flex justify-center items-center overflow-hidden rounded-3xl aspect-video lg:aspect-[1/1.80]">
              <Image className="absolute object-cover w-full lg:aspect-[1/1.80]" src="/advertisment-2.png" alt="" width={338} height={732} />
              <p className="text-white text-lg z-30">تبلیغات شما</p>
            </div>
            <GiftCart
              titleEn="Playstation Card 10$"
              title="پلی استیشن 10 دلاری"
              price={288000}
              priceWithoutOff={298000}
              img="/razergold-10.png"
              tether={10}
              specialOffer
              countdownEn
              countdownTime={
                (24 * 7 * 60 * 60 * 1000) +
                (12 * 60 * 60 * 1000) +
                (10 * 60 * 1000) +
                (5 * 1000)
              } />
            <div className="w-full relative flex justify-center items-center overflow-hidden rounded-3xl aspect-video lg:aspect-[1/1.80]">
              <Image className="absolute object-cover w-full aspect-[1/1.80]" src="/advertisment-2.png" alt="" width={338} height={732} />
              <p className="text-white text-lg z-30">تبلیغات شما</p>
            </div>
            <div className="flex flex-wrap gap-x-2 gap-y-4 items-start self-start">
              {new Array(12).fill(0).map((_, index) => (
                <p 
                  className={`
                    text-white bg-app-gray h-fit text-center px-1 py-2 rounded-md
                    ${Math.floor(index / 2) % 2 === 0 ? (
                      index % 2 === 0 ? 
                      "basis-[calc(35%-4px)]" :
                      "basis-[calc(65%-4px)]"
                    ) : (
                      index % 2 === 0 ? 
                        "basis-[calc(65%-4px)]" : 
                        "basis-[calc(35%-4px)]"
                    )
                    }
                  `}
                  key={index}>
                  # برچسب
                </p>
              ))}
            </div>
            <div className="w-full relative flex justify-center items-center overflow-hidden rounded-3xl aspect-video lg:aspect-[1/1.80]">
              <Image className="absolute object-cover w-full aspect-[1/1.80]" src="/advertisment-2.png" alt="" width={338} height={732} />
              <p className="text-white text-lg z-30">تبلیغات شما</p>
            </div>
        </div>

        <div 
          className="
            flex flex-col justify-between gap-3 lg:gap-28 mt-3 lg:flex-row">
          <div>
            <p className="lg:text-2xl font-bold text-app-red">آخرین مطلب بلاگ</p>
            <article
              className="
                group flex gap-1 shadow-[0px_0px_10px_#00000045] rounded-lg overflow-hidden mt-3
                lg:gap-4
              ">
              <Image
                src={"/article-1.png"}
                alt=""
                width={850}
                height={478}
                className="
                  w-32 lg:w-52
                  duration-300 group-hover:blur-[1px] group-hover:brightness-75 group-hover:scale-105
                  "
                />
              <div className="flex flex-col justify-between p-4">
                <p className="text-2xl"></p>
                <p className="text-app-gray text-xs">
                  {"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط ...".split(/\s+/).slice(0, 35).join(" ")} ...
                </p>
                <Link className="text-app-red text-left text-sm lg:text-base" href={"#"}>مشاهده مطلب</Link>
              </div>
            </article>
          </div>
          <div>
            <p className="lg:text-2xl font-bold text-app-red">ممکن است مطلب زیر را بپسندید</p>
            <article
              className="
                group flex gap-1 mt-3 shadow-[0px_0px_10px_#00000045] rounded-lg overflow-hidden
                lg:gap-4
              ">
              <Image
                src={"/article-1.png"}
                alt=""
                width={850}
                height={478}
                className="
                  w-32 lg:w-52
                  duration-300 group-hover:blur-[1px] group-hover:brightness-75 group-hover:scale-105
                  "
                />
              <div className="flex flex-col justify-between p-4">
                <p className="text-2xl"></p>
                <p className="text-app-gray text-xs">
                  {"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط ...".split(/\s+/).slice(0, 35).join(" ")} ...
                </p>
                <Link className="text-app-red text-left text-sm lg:text-base" href={"#"}>مشاهده مطلب</Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </main>
  )
}