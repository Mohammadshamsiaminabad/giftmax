"use client";
import Image from "next/image";
import Link from "next/link";
import { Dispatch } from "react";
import { UseMainPageContext } from "./main-page-context";
import { digitsEnToFa } from "@persian-tools/persian-tools";

export enum CategoriesType {
  PLAYSTATION = "PLAYSTATION",
  ITUNES = "ITUNES",
  XBOX = "XBOX",
  GOOGLE_PLAY = "GOOGLE_PLAY",
  STEAM = "STEAM",
  PLAYSTATION_PLUS = "PLAYSTATION_PLUS",
  SPOTIFY = "SPOTIFY",
  PLAYSTATION_UK = "PLAYSTATION_UK",
  PUBG = "PUBG",
  NINTENDO = "NINTENDO",
  RAZERGOLD = "RAZERGOLD",
}
export const CategoryImages: Record<CategoriesType, string> = {
  PLAYSTATION: "/playstation.png",
  ITUNES: "/itunes-100.webp",
  XBOX: "/xbox-10.avif",
  GOOGLE_PLAY: "/google-play-10.webp",
  STEAM: "/steam-10.png",
  PLAYSTATION_PLUS: "/ps-plus-1.png",
  SPOTIFY: "/spotify-10.webp",
  PLAYSTATION_UK: "/playstation-uk-50.png",
  PUBG: "/pubg-10.png",
  NINTENDO: "/nintendo-25.png",
  RAZERGOLD: "/razergold-10.png"
}

export const CategoriesData = [
  { title: "پلی استیشن", category: CategoriesType.PLAYSTATION, titleEn: "Playstation", img: "/playstation-logo.png" },
  { title: "آیتونز", category: CategoriesType.ITUNES, titleEn: "Itunes", img: "/itunes.png" },
  { title: "ایکس باکس", category: CategoriesType.XBOX, titleEn: "X Box", img: "/xbox.png" },
  { title: "گوگل پلی", category: CategoriesType.GOOGLE_PLAY, titleEn: "Google Play", img: "/google-play.png" },
  { title: "استیم", category: CategoriesType.STEAM, titleEn: "Steam", img: "/steam.png" },
  { title: "پلی استیشن پلاس", category: CategoriesType.PLAYSTATION_PLUS, titleEn: "Playstation Plus", img: "/playstation+.png" },
  { title: "اسپاتفای", category: CategoriesType.SPOTIFY, titleEn: "Spotify", img: "/spotify.png" },
  { title: "پلی استیشن انگلیس", category: CategoriesType.PLAYSTATION_UK, titleEn: "Playstation Uk", img: "/playstation-uk.png" },
  { title: "دلار پابجی موبایل", category: CategoriesType.PUBG, titleEn: "Uc PUBG", img: "/pubg.png" },
  { title: "نتیندو", category: CategoriesType.NINTENDO, titleEn: "Nintendo", img: "/nintendo.png" },
  { title: "ریزرگلد", category: CategoriesType.RAZERGOLD, titleEn: "RazerGold Rixty", img: "/razergold.png" },
]

interface CategoriesProps {
  steps?: boolean;
  gotoCategories?: boolean;
}

export default function Categories(props: CategoriesProps) {
  const { gotoCategories, steps } = props;
  const { setCategory } = UseMainPageContext();
  return (
    <div className="mt-3 lg:mt-10">
      {steps ? (
        <div className="flex items-center gap-2 mt-3">
          <div className="relative w-12 h-12 bg-app-red rounded-lg">
            <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white rounded-lg text-xl">{digitsEnToFa("1")}</p>
          </div>
          <div className="mr-3">
            <h3 className="text-lg lg:text-2xl font-bold">برند های مختلف گیفت کارت ها</h3>
            <p className="lg:text-xl font-normal leading-4">در این قسمت برند مورد نظر خودتونو انتخاب کنید</p>
          </div>
        </div>
      ) : (
        <p className="text-2xl font-bold">دسته بندی</p>
      )}
      <div 
        className="
          flex flex-col flex-wrap gap-3 mt-5
          lg:gap-5 lg:flex-row">
          {CategoriesData.map((item, index) => (
            <Link
              href={gotoCategories ? "/categories#giftcart-container" : "#giftcart-container"}
              onClick={() => setCategory(item.category)}
              key={index}
              className="
                group relative flex justify-between items-center shadow-[0px_0px_10px_#00000045] rounded-lg py-3 pr-28 pl-5
                lg:basis-[calc(25%-15px)]">
                <Image 
                  className="
                    absolute w-20 h-20 right-0 lg:-right-7 top-1/2 -translate-y-1/2 duration-300  rounded-full perspective-1000 bg-center
                    group-hover:rotate-3 group-hover:scale-95
                    lg:w-[97px] lg:h-[97px]" 
                  src={item.img}
                  alt={item.title}
                  width={97}
                  height={97} />
                <div>
                  <p className="text-lg font-bold">{item.titleEn}</p>
                  <p className="text-[10px] text-app-gray">{item.title}</p>
                  <p className="text-red-500 text-sm">ورود به دسته</p>
                </div>
                <Image className="duration-300 group-hover:rotate-[270deg]" src="/left-arrow.svg" alt="به راست" width={30} height={30} />
            </Link>
          ))}
      </div>
    </div>

  )
}