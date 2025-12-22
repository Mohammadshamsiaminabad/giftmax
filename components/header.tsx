"use client";
import Image from "next/image";
import Link from "next/link";
import GiftCart from "./giftcart";
import HeaderDescription from "./header-description";
import CurrentPrice from "./current-price";
import { useEffect, useRef } from "react";
import { UseMainPageContext } from "./main-page-context";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { BiSearch, BiShoppingBag, BiUser } from "react-icons/bi";

interface HeaderProps {
  specialOffer?: boolean;
  description?: boolean;
}

export default function Header(props: HeaderProps) {
  const { specialOffer, description } = props;
  const { 
    openMenu, setOpenMenu,
    menuAnimation,
    menuRef, handleOpenMenu, handleCloseMenu } = UseMainPageContext();
  const handleAnimationEnd = () => { if (!menuAnimation) setOpenMenu(false); };

  return (
    <header>
      {openMenu && (
        <div 
          ref={menuRef}
          onAnimationEnd={handleAnimationEnd}
          className={`
            ${menuAnimation ? "open-menu" : "close-menu"} fixed top-0 h-[100dvh] w-[70%] rounded-l-xl bg-white shadow-[0px_0px_10px_#00000045] z-50
            lg:hidden`}>
          <div className="flex justify-between items-center p-4">
            <div className="flex gap-4 text-app-red">
              <Link onClick={handleCloseMenu} href="/shopcart">
                <BiShoppingBag size={28} />
              </Link>
              <Link href="/profile">
                <BiUser size={28} />
              </Link>
              <button>
                <BiSearch size={28} />
              </button>
            </div>
            <button
              className="w-10 h-10 bg-close bg-contain" 
              onClick={handleCloseMenu}>
            </button>
          </div>

          <nav className="mt-16">
            <ul>
              <li className="my-2">
                <button className="w-full text-right" onClick={handleCloseMenu}><Link className="block w-full border-b py-1 px-2" href="/">خانه</Link></button>
              </li>
              <li className="my-2">
                <button className="w-full text-right" onClick={handleCloseMenu}><Link className="block w-full border-b py-1 px-2" href="/categories">دسته بندی</Link></button>
              </li>
              <li className="my-2">
                <button className="w-full text-right" onClick={handleCloseMenu}><Link className="block w-full border-b py-1 px-2" href="/rules-and-regulations">قوانین و مقررات</Link></button>
              </li>
              <li className="my-2">
                <button className="w-full text-right" onClick={handleCloseMenu}><Link className="block w-full border-b py-1 px-2" href="/#faq">سوالات متداول</Link></button>
              </li>
              <li className="my-2">
                <button className="w-full text-right" onClick={handleCloseMenu}><Link className="block w-full border-b py-1 px-2" href="/contact-us">تماس باما</Link></button>
              </li>
              <li className="my-2">
                <button className="w-full text-right" onClick={handleCloseMenu}><Link className="block w-full border-b py-1 px-2" href="/#special-offer">پیشنهاد شگفت انگیز</Link></button>
              </li>
              <li className="my-2">
                <button className="w-full text-right" onClick={handleCloseMenu}><Link className="block w-full border-b py-1 px-2" href="/blugs">بلاگ ها</Link></button>
              </li>
            </ul>
          </nav>
          <div className="mt-20 mx-auto w-1/2 flex items-center gap-4">
            <Link href="#">
              <Image className="invert" src="/youtube.svg" alt="" width={33} height={25} />
            </Link>
            <Link href="#">
              <Image className="invert" src="/facebook.svg" alt="" width={16} height={30} />
            </Link>
            <Link href="#">
              <Image className="invert" src="/telegram.svg" alt="" width={28} height={24} />
            </Link>
            <Link href="#">
              <Image className="invert" src="/instagram.svg" alt="" width={28} height={29} />
            </Link>
          </div>
        </div>
      )}
      <div 
        className="
          fixed top-0 inset-x-0 z-40 bg-white rounded-b-xl
          flex items-center justify-between shadow-md py-1 px-3
          lg:py-10 lg:px-20 lg:rounded-b-none">
        <div>
          <Image className="inline-block w-16 h-16 md:w-[76px] md:h-[76px]" src="/giftmax-logo.svg" alt="گیفت مکس" width={74} height={74} />
          <div className="mr-2 align-middle hidden md:inline-block">
            <p className="text-app-red text-2xl font-bold">گیفت مکس</p>
            <p className="text-app-gray text-lg">فروشگاه رسمی فروش گیفت کارت</p>
          </div>
        </div>
        <nav 
          className="
            hidden
            lg:block lg:max-w-[360px] xl:max-w-full">
          <ul>
            <li className="inline-block mx-2">
              <Link 
                className="
                  relative block text-center
                  before:absolute before:bottom-0 before:inline-block before:w-0 before:h-0.5 before:bg-black before:duration-500
                  hover:before:w-full" href="/">خانه</Link>
            </li>
            <li className="inline-block mx-2">
              <Link 
                className="
                  relative block text-center
                  before:absolute before:bottom-0 before:inline-block before:w-0 before:h-0.5 before:bg-black before:duration-500
                  hover:before:w-full" href="/categories">دسته بندی</Link>
            </li>
            <li className="inline-block mx-2">
              <Link 
                className="
                  relative block text-center
                  before:absolute before:bottom-0 before:inline-block before:w-0 before:h-0.5 before:bg-black before:duration-500
                  hover:before:w-full" href="/rules-and-regulations">قوانین و مقررات</Link>
            </li>
            <li className="inline-block mx-2">
              <Link 
                className="
                  relative block text-center
                  before:absolute before:bottom-0 before:inline-block before:w-0 before:h-0.5 before:bg-black before:duration-500
                  hover:before:w-full" href="/#faq">سوالات متداول</Link>
            </li>
            <li className="inline-block mx-2">
              <Link 
                className="
                  relative block text-center
                  before:absolute before:bottom-0 before:inline-block before:w-0 before:h-0.5 before:bg-black before:duration-500
                  hover:before:w-full" href="/contact-us">تماس باما</Link>
            </li>
            <li className="inline-block mx-2">
              <Link 
                className="
                  relative block text-center
                  before:absolute before:bottom-0 before:inline-block before:w-0 before:h-0.5 before:bg-black before:duration-500
                  hover:before:w-full" href="/#special-offer">پیشنهاد شگفت انگیز</Link>
            </li>
            <li className="inline-block mx-2">
              <Link 
                className="
                  relative block text-center
                  before:absolute before:bottom-0 before:inline-block before:w-0 before:h-0.5 before:bg-black before:duration-500
                  hover:before:w-full" href="/blugs">بلاگ ها</Link>
            </li>
          </ul>
        </nav>
        <div className="hidden lg:block">
          <Image className="inline-block mx-1" src="/search.svg" alt="جستوجو" width={27} height={27} />
          <Link className="inline-block mx-3 shadow-lg p-2 shadow-app-red bg-app-red text-white rounded-full" href="/sign-in">ورود/عضویت</Link>
        </div>
        <button 
          onClick={handleOpenMenu}
          className="block lg:hidden p-1 border border-black rounded-md">
          <Image className="invert" src="/menu.svg" alt="" width={38} height={38} />
        </button>
      </div>
      <div 
        className="
          mt-20 mx-3 p-2 rounded-xl bg-[#F6F6F6]
          lg:mx-24 lg:p-4 lg:mt-44">
        <p className="inline-block text-app-red mx-2 text-lg">آخرین اعلانات</p>
        <p className="inline-block text-app-gray mx-2">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است </p>
      </div>
      <div 
        className="
          mt-3 mx-2 flex flex-col gap-2 
          lg:mt-5 lg:mx-24 lg:flex-row lg:gap-5">
        <div 
          className="
            relative w-full lg:basis-[calc(80%)] aspect-[3.711711] z-0 overflow-hidden
            before:absolute before:inset-0 before:content-[''] before:bg-slider-1 before:bg-cover before:bg-no-repeat before:-z-10
            lg:before:bg-contain">

          <div dir="ltr" className="absolute left-[10%] bottom-[20%]">
            <div className="inline-block mx-0.5 w-4 h-2 rounded-full bg-white"></div>
            <div className="inline-block mx-0.5 w-2 h-2 rounded-full bg-white"></div>
            <div className="inline-block mx-0.5 w-2 h-2 rounded-full bg-white"></div>
            <div className="inline-block mx-0.5 w-2 h-2 rounded-full bg-white"></div>
          </div>
        </div>
        <div className="lg:basis-[calc(20%-20px)] animate-pulse">
          <GiftCart 
            title="پلی استیشن 10 دلاری"
            price={288000}
            img="/itunes-100.webp"
            specialOffer
            tether={10}
            mt />
        </div>

      </div>
      {description && (
        <div 
          className="
            mx-3 flex flex-col gap-2 mt-2
            lg:gap-5 lg:mx-24 lg:mt-5 lg:flex-row">
            <HeaderDescription
              desc="کد محصول بلافاصله پس از خرید تحویل داده می شود.از قسمت گزارش خرید تمامی کدهای خریداری شده را مشاهده نمایید"
              img="rocket"
              width={110}
              height={180}
              gradientFirst="#00B9FF"
              gradientSecond="#2C75D5"
              />
            <HeaderDescription
              desc="خواهشمند است در انتخاب کالا دقت فرمایید؛ کد تحویل داده شده تعویض و یا مرجوع نمی گردد"
              img="message"
              width={194}
              height={154}
              gradientFirst="#FF00BB"
              gradientSecond="#8218E0" />
            <HeaderDescription
              desc="جهت تماس با ما از طریق تلگرام پشتیبانی کلیک کنید جهت عضویت در کانال تلگرام کلیک کنید"
              img="lighting"
              width={230}
              height={230}
              gradientFirst="#EEB735"
              gradientSecond="#DC6008" />
          </div>
      )}
      {specialOffer && (
        <div 
          id="special-offer"
          className="
            flex justify-between gap-10 flex-col mt-5 mx-3 overflow-x-hidden
            lg:mx-24 lg:mt-5 lg:flex-row lg:items-center">
          <div>
            <div>
              <Image className="inline-block w-16 h-16 md:w-[76px] md:h-[76px]" src="/giftmax-logo.svg" alt="گیفت مکس" width={74} height={74} />
              <div className="mr-2 align-middle inline-block">
                <p className="text-app-red text-2xl font-bold">گیفت مکس</p>
                <p className="text-app-gray text-lg">فروشگاه رسمی فروش گیفت کارت</p>
              </div>
            </div>
            <p 
              className="
                relative w-[285px] h-[127px] text-center p-2 text-[51px] text-app-red mt-5
                before:absolute before:inset-0 before:bg-special-offer2 before:bg-center before:translate-y-5 before:bg-contain before:bg-no-repeat before:z-0">پیشنهادات شگفت‌انگیز</p>
          </div>
          <div 
            style={{ scrollbarWidth: "none" }}
            className="
              flex gap-2 overflow-x-auto snap-x snap-mandatory
              lg:gap-5 lg:flex-1">
            {new Array(4).fill(0).map((_, index) => (
              <div
                className="
                  basis-[calc(50%-8px)] shrink-0 snap-start
                  lg:basis-[calc(25%-(60px/4))]"
                key={index}>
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
              </div>
            ))}
          </div>
        </div>
      )}
      <CurrentPrice />
    </header>
  )
}