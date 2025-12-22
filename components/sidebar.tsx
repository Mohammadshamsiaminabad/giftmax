import { digitsEnToFa } from "@persian-tools/persian-tools";
import Payment from "./payment";
import Link from "next/link";
import { CategoriesData } from "./categories";
import Image from "next/image";

export const articles = [
  { id: 1, title: "آشنایی با طراحان", excerpt: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد", image: "/article-4.png", slug: "/blugs/#" },
  { id: 2, title: "آشنایی با طراحان", excerpt: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد", image: "/article-1.png", slug: "/blugs/#" },
  { id: 3, title: "آشنایی با طراحان", excerpt: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد", image: "/article-2.png", slug: "/blugs/#" },
  { id: 4, title: "آشنایی با طراحان", excerpt: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد", image: "/article-3.png", slug: "/blugs/#" },
]

interface SidebarProps {
  steps?: boolean;
}

export default function Sidebar(props: SidebarProps) {
  const { steps } = props;

  return (
    <aside>
      <div className="flex gap-2 items-center mt-5">
        <div className="w-3 h-3  bg-app-red"></div>
        <h3 className="text-2xl font-bold -translate-y-1">سبد خرید</h3>
        <div className="h-0.5 bg-app-red flex-1"></div>
      </div>
      <div className="mt-3 border-2 border-dashed p-8 border-app-gray rounded-xl">
        <h3 className="text-2xl font-bold text-app-red"><span className="inline-block ml-2 w-3 h-3 rounded-full bg-app-red"></span> نکات قبل از خرید</h3>
        <p className="text-base font-normal mt-3 lg:text-xl">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد. کتابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی</p>
      </div>
      <Payment steps={steps} />
      <div className="mt-3 py-4 px-10 shadow-[0px_0px_10px_#00000030] rounded-2xl">
        <p>کاربر گرامی <span className="text-app-red font-bold">توحید وردینلو</span> کد شارژ، به شماره همراه احراز هویت شده <span className="text-app-red font-bold">{digitsEnToFa("09372821372")}</span> بلافاصله پس از ثبت سفارش ارسال خواهد شددر خرید خود دقت فرمایید</p>
      </div>
      <div 
        className="
          relative mt-3 aspect-[6.317991] bg-advertisment-1 bg-contain bg-no-repeat">
        <div className="w-full h-full bg-gradient-to-b from-transparent to-[#00000098] rounded-3xl"></div>
        <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-bold text-xl">تبلیغات شما در این قسمت</p>
      </div>
      <div 
        className="
          mt-3 flex gap-2 flex-col justify-between 
          lg:mt-10 lg:flex-row lg:items-center">
        <div>
          <p className="text-2xl text-app-red">آخرین مطالب بلاگ</p>
          <p className="text-xl text-app-gray">در این قسمت گیفت کارت مورد نظر خودتونو انتخاب کنید</p>
        </div>
        <Link className="text-xl text-app-gray" href="/blogs">مشاهده همه مطالب</Link>
      </div>
      <div className="flex gap-2 mt-3 overflow-x-auto overflow-y-hidden">
        {CategoriesData.map((category, index) => (
          <button key={index} className="shrink-0 text-white bg-app-red px-3 py-1 rounded-full">
            {category.title}
          </button>
        ))}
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
      <div 
        id="faq"
        className="mt-3">
        <p className="text-app-red text-xl">ویدیو آموزشی</p>
        <p className="text-app-gray text-lg">در این قسمت گیفت کارت مورد نظر خودتونو انتخاب کنید</p>
        <div className="flex flex-col lg:justify-between lg:items-start gap-4 mt-3 lg:flex-row">
          <div className="group relative basis-[calc(60%-8px)] aspect-[1.776119] bg-video-img bg-contain bg-no-repeat">
            <Image className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 duration-300 group-hover:scale-90" src="/play-btn.svg" alt="" width={32} height={32} />
          </div>
          <div className="basis-[calc(40%-8px)] min-h-[560px] border border-dashed lg:border-none *:select-none">
            {new Array(6).fill(0).map((_, index) => (
              <div className="group" key={index}>
                <div 
                  className="relative flex gap-4 justify-between shadow-[0px_0px_10px_#00000045] my-0.5 p-3 rounded-2xl">
                  <Image src="/question-mark.svg" alt="" width={8} height={8} />
                  <p className="flex-1 text-app-red">سوالات متداول بخش محصولات؟</p>
                  <Image className="duration-200 group-hover:rotate-180" src="/arrow-bottom.svg" alt="" width={8} height={8} />
                </div>
                <div className="max-h-0 h-full rounded-2xl shadow-[0px_0px_10px_#00000045] overflow-hidden duration-500 group-hover:max-h-60">
                  <p className="p-3">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div
        className="
          flex flex-col justify-between items-center p-3 shadow-[0px_0px_10px_#00000045] rounded-2xl 
          lg:flex-row lg:px-16 lg:py-10">
        <div className="flex gap-3">
          <Image src="/question-mark-2.svg" alt="" width={41} height={60} />
          <div>
            <p className="text-2xl font-bold">سوالی دارید؟</p>
            <p className="text-app-gray">همین الان با مشاوران ما تماس بگیرید و سوالات خود را بپرسید</p>
          </div>
        </div>
        <div className="flex justify-between w-full items-center gap-5 mt-2">
          <div className="">
            <p className="inline-block text-app-red text-xl">{digitsEnToFa("021-371707")}</p>
            <Image className="inline-block" src="/telephone.svg" alt="" width={21} height={21} />
          </div>
          <button className="lg:mx-3 lg:py-4 lg:px-8 lg:rounded-2xl p-1 rounded-lg bg-app-red text-white text-xl">درخواست مشاوره</button>
        </div>
      </div>
      <div className="mt-5 mb-10">
        <p className="text-app-red text-2xl text-center font-bold">چرا گیفت ماکس؟</p>
        <div 
          className="
            mt-8 flex gap-3 flex-col flex-wrap
            lg:flex-row lg:justify-between">
          {new Array(6).fill(0).map((_, index) => (
            <div key={index} className="flex gap-4 basis-[calc(43%)] p-4 rounded-2xl shadow-[0px_0px_10px_#00000045]">
              <Image src="/tick.svg" alt="" width={26} height={19} />
              <p className="text-xl text-app-gray ">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت</p>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}