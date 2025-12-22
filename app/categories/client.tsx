"use client";
import Image from "next/image";
import Categories from "@/components/categories";
import GiftCartContainer from "@/components/giftcart-container";
import Sidebar from "@/components/sidebar";

export default function CategoriesClient() {
  return (
    <main>
      <div className="mx-3 lg:mx-24">
        <div 
          className="
            mt-3 p-3 border-4 border-dashed rounded-xl
            lg:mt-10 lg:p-5 lg:rounded-2xl">
          <li className="mr-8 list-disc text-2xl font-bold text-app-red">آموزش های مرتبط با دسته</li>
          <p className="text-2xl">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد. کتابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد. کتابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی</p>
        </div>
        <div className="mt-3">
          <p className="text-app-red text-xl">ویدیو آموزشی</p>
          <p className="text-app-gray text-lg">در این قسمت گیفت کارت مورد نظر خودتونو انتخاب کنید</p>
          <div className="flex flex-col lg:justify-between lg:items-start gap-4 mt-3 lg:flex-row">
            <div className="group relative basis-[calc(60%-8px)] aspect-[1.776119] bg-video-img bg-contain bg-no-repeat">
              <Image className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 duration-300 group-hover:scale-90" src="/play-btn.svg" alt="" width={32} height={32} />
            </div>
            <div className="basis-[calc(40%-8px)] border-4 border-dashed rounded-xl lg:rounded-2xl p-4 *:select-none">
              <p className="text-app-red text-2xl">درباره ویدیو</p>
              <p className="text-2xl">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد. کتابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی</p>
            </div>
          </div>
        </div>
        <Categories />
        <GiftCartContainer />
        <Sidebar />
      </div>
    </main>
  )
}