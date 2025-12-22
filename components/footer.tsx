import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer 
      className="
          relative mt-32 pb-10 bg-black z-0 rounded-t-3xl
          lg:rounded-t-[80px]">
      <i className="absolute bottom-4 right-4 bg-awesome-circle bg-contain aspect-square w-[250px] z-10"></i>
      <i className="absolute top-1/3 -translate-y-1/4 left-1/2 w-[357px] aspect-[1.074519] bg-awesome-triangle bg-contain bg-no-repeat"></i>
      <i className="absolute top-0 left-0 w-[345px] aspect-square bg-contain bg-awesome-plus bg-no-repeat"></i>
      <div
        className="
          relative flex flex-col gap-3 justify-between items-center mx-6 shadow-[0px_0px_10px_#00000045] rounded-2xl bg-white -translate-y-1/2 z-20 p-3
          lg:py-5 lg:px-10 lg:flex-row lg:w-3/4 lg:mx-auto lg:gap-10">
        <Image className="absolute right-6 top-6 w-[32px] h-[34px] lg:w-[102px] lg:h-[112px] lg:relative lg:top-0 lg:right-0" src="/rocket-f.svg" alt="" width={102} height={112} />
        <p className="font-bold mr-16 lg:mr-0">به جمع <span className="text-app-red">صدها هزار نفری</span> همراهان گیفت ماکس بپیوندید</p>
        <div className="relative flex shadow-[0px_0px_5px_#00000045] rounded-xl">
          <input
            dir="rtl"
            className="px-2 w-full outline-none border-none py-4 rounded-xl text-sm"
            type="email"
            placeholder="✉️  ایمیل خود را وارد کنید"
             />
          <button className="absolute left-2 top-1/2 -translate-y-1/2 px-5 py-2 rounded-xl bg-app-red text-white">ارسال</button>
        </div>
      </div>
      <div 
        className="
          relative flex flex-col gap-10 mt-3 text-white mx-3
          lg:mx-24 lg:flex-row lg:items-end lg:gap-20">
          <div className="max-w-96">
            <p className="text-app-red text-4xl">گیفت <span className="text-app-blue">مکس</span></p>
            <p className="text-lg">فروشگاه رسمی فروش گیفت کارت</p>
            <p className="text-[#CBCBCB] mr-5 text-sm font-bold mt-2">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم</p>
            <p className="text-[#CBCBCB] text-xl mt-2 font-light">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با </p>
          </div>
          <div>
            <p className="text-xl"><span className="inline-block ml-2 align-middle w-[21px] h-[20px] bg-check-square bg-contain"></span> درباره گیفت کارت</p>
            <ul className="mx-8 mt-3 list-disc marker:text-app-red marker:text-2xl">
              <li className="">کاربرد گیفت کارت</li>
              <li className="">آموزش جامع رفع خطاهای گوگل پلی</li>
              <li className="">استفاده از گیفت کارت</li>
              <li className="">تهیه گیفت کارت</li>
              <li className="">خرید Gift Card</li>
            </ul>
          </div>
          <div className="flex gap-3 absolute left-1/4 top-2/3 -translate-y-1/2">
            <div className="flex-1 h-[182px] aspect-[1/1.5] rounded-xl bg-white opacity-5"></div>
            <div className="flex-1 h-[182px] aspect-[1/1.5] rounded-xl bg-white opacity-5"></div>
          </div>
      </div>
      <div
        className="
          flex flex-col gap-5 items-center mt-10 mx-3
          lg:mx-24 lg:justify-between lg:mt-20 lg:flex-row">
        <p className="text-white text-lg font-light">تمامی حقوق محفوظ و متعلق به گیفت کارت می باشد</p>
        <div className="flex items-center gap-4">
          <Link href="#">
            <Image src="/youtube.svg" alt="" width={33} height={25} />
          </Link>
          <Link href="#">
            <Image src="/facebook.svg" alt="" width={16} height={30} />
          </Link>
          <Link href="#">
            <Image src="/telegram.svg" alt="" width={28} height={24} />
          </Link>
          <Link href="#">
            <Image src="/instagram.svg" alt="" width={28} height={29} />
          </Link>
        </div>

      </div>
    </footer>
  )
}