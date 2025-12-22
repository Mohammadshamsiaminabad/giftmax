"use client";
import { articles  } from "@/components/sidebar";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function BlugsClient() {
  const [count, setCount] = useState(0);

  return (
    <main>
      <div className="
        mx-3
        lg:mx-24">
        <div
          className="
            flex flex-col gap-3 justify-between mt-10
            lg:items-center lg:flex-row">
          <div>
            <p className="text-xl text-app-red font-bold">آخرین مطالب بلاگ</p>
            <p className="text-lg">در این قسمت گیفت کارت مورد نظر خودتونو انتخاب کنید</p>
          </div>
          <div className="relative">
            <i className="absolute left-8 top-1/2 -translate-y-1/2 w-6 h-6 bg-search bg-contain grayscale z-20"></i>
            <input
              className="
                w-full h-full py-3 px-6 rounded-3xl bg-transparent outline-none border-none shadow-[0px_0px_10px_#00000045]
                lg:min-w-[580px]"
              placeholder="جستوجو مطالب بلاگ"
              type="search" />
          </div>
        </div>
        <div 
          className="
            flex flex-col justify-between gap-10 mt-10
            lg:flex-row lg:items-center">
          <div className="overflow-hidden basis-[40%] rounded-3xl shadow-[0px_0px_10px_#00000045]">
            <p className="px-10 py-3 w-full text-center bg-app-red text-white">دسته بندی بلاگ</p>
            <ul className="py-4">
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
          <div 
            className="
              mt-10 grid grid-cols-1 gap-x-10 gap-y-4
              lg:grid-rows-3 lg:grid-cols-2
              ">
            {articles.map((article, index) => (
              <article
                key={article.id}
                className={`
                  group flex gap-1 shadow-[0px_0px_10px_#00000045] rounded-lg overflow-hidden
                  ${index === 0 ?
                    "flex-col lg:row-span-3" : 
                    "flex-row"
                  }
                  lg:gap-4
                `}>
                <Image
                  src={article.image}
                  alt={article.title}
                  width={850}
                  height={478}
                  className={`
                    ${index === 0 ? 
                      "w-full" :
                      "w-32 lg:w-52"
                    }
                    duration-300 group-hover:blur-[1px] group-hover:brightness-75 group-hover:scale-105
                    `}
                  />
                <div className="flex flex-col justify-between p-4">
                  <p className="text-2xl">{article.title}</p>
                  <p className={`
                    text-app-gray
                    ${index === 0 ? "text-xl" : "text-xs"}
                  `}>
                    {article.excerpt.split(/\s+/).slice(0, 35).join(" ")} ...
                  </p>
                  <Link className="text-app-red text-left text-sm lg:text-base" href={article.slug}>مشاهده مطلب</Link>

                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-5 mt-10">
          {new Array(12).fill(0).map((_, index) => 
            <article
              style={{ animationDelay: `${index * 150}ms` }}
              className="
                *:select-none group scale-opacity opacity-0 basis-[calc(100%)] overflow-hidden rounded-xl shadow-[0px_0px_10px_#00000045]
                lg:basis-[calc(25%-(60px/4))]"
              key={index}>
              <Image 
                className="
                  aspect-video duration-300
                  group-active:scale-105 group-active:brightness-75 group-active:blur-[1px]
                  lg:group-hover:scale-105 lg:group-hover:brightness-75 lg:group-hover:blur-[1px]
                  "
                src={`/article-${index % 4 + 1}.png`}
                alt=""
                width={1007}
                height={250} />
              <div className="p-4 mt-2">
                <p 
                  className="
                    font-bold duration-300 group-active:text-app-red [.group:active_&]:text-shadow
                    lg:group-hover:text-app-red">آشنایی با طراحان</p>
                <p className="duration-300">{articles[0].excerpt.split(/\s+/).slice(0, 20).join(" ")} ...</p>
                <div className="mt-4 flex justify-between">
                  <p className="duration-300 text-xs text-app-gray">سه‌شنبه 13 مرداد</p>
                  <Link className="text-app-red text-xs" href="/">مشاهده مطلب</Link>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </main>
  )
}