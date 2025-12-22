"use client";
import { digitsEnToFa } from "@persian-tools/persian-tools";
import { useEffect, useState } from "react";
import { UseMainPageContext } from "./main-page-context";

interface ExpireTimeProps {
  seconds: number;
  minutes: number;
}

interface PaymentProps {
  steps?: boolean;
}

export default function Payment(props: PaymentProps) {
  const { steps } = props;
  const { Products, setProducts } = UseMainPageContext();
  const [afterTime, setAfterTime] = useState(Date.now() + 60 * 5 * 1000);
  const [expireTime, setExpireTime] = useState<ExpireTimeProps>({ minutes: 5, seconds: 0 });
  const [timeout, setTimeout] = useState(false);
  const [allPrice, setAllPrice] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleAddProductCount = (index: number) => {
    setProducts(prev => 
      prev.map((item, i) => 
        i === index ?
          { ...item, count: item.count + 1 } :
          item
    ));
  };

  const handleSubtractProductCount = (index: number) => {
    setProducts(prev =>
      prev.map((item, i) =>
        i === index && item.count > 0 ?
          { ...item, count: item.count - 1 } :
          item
      )
    );
  };

  const handleDelProduct = (index: number) => {
    setProducts(prev => prev.filter((_, i) => index !== i));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const delta_time = afterTime - now;
      if (delta_time <= 0) {
        setTimeout(true);
        return clearInterval(interval);
      }
      setExpireTime(() => ({
        seconds: Math.floor(delta_time / 1000) % 60,
        minutes: Math.floor(delta_time / 1000 / 60) % 60
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, [afterTime]);

  useEffect(() => {
    let res = 0;
    Products.forEach((item) => {
      res += item.price * item.count;
    });
    if (!Products.length || !res) return setAllPrice("");

    setAllPrice(res.toLocaleString() + " تومان");
  }, [Products]);

  return (
    <div>
      {steps && (
        <div className="flex gap-2 items-center mt-10">
          <div className="relative w-12 h-12 bg-app-red rounded-lg">
            <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white rounded-lg text-xl">{digitsEnToFa("3")}</p>
          </div>
          <div className="mr-3">
            <h3 className="text-lg lg:text-2xl font-bold">تسویه حساب و خرید</h3>
            <p className=" lg:text-xl font-normal">تسویه حساب و خرید</p>
          </div>
        </div>
      )}

      <div 
        id="payment-container"
        className="
          flex gap-3 flex-col mt-3 shadow-[0px_0px_10px_#00000045] p-3 rounded-2xl
          lg:gap-10 lg:flex-row lg:mt-5 lg:p-10">
        <div className="flex flex-col justify-center lg:basis-[calc(100%/3-(40px/3))]">
          <div>
            <div 
              className="
                relative inline-block align-middle mx-2 w-16 h-16 bg-app-skeleton rounded-full
                before:content-[''] before:absolute before:left-1/2 before:top-1/2 before:-translate-x-1/2 before:-translate-y-1/2
                before:bg-shopping-cart before:bg-contain before:w-[22px] before:h-[19px] before:bg-no-repeat">
              <p className="absolute flex justify-center items-center w-5 h-5 text-sm bg-app-red text-white rounded-full top-1 right-1">
                {digitsEnToFa(Products.length)}
              </p>
            </div>
            <p className="inline-block mx-2 text-2xl font-normal">سبد خرید شما</p>
          </div>
          <div>
            <div
              className="
                flex justify-between items-center mt-3 py-0
                lg:mt-5 lg:text-xl">
              <p className="basis-[calc(100%/3)]">محصول</p>
              <p className="basis-[calc(100%/3)]">قیمت</p>
              <p className="basis-[calc(100%/3)]">تعداد</p>
            </div>
            <div className="relative mt-1 h-32 overflow-y-auto border border-app-skeleton">
              {Products.length ? Products.map((product, index) => (
                <div
                  key={index}
                  className="
                    flex justify-between items-center mb-3 pt-2 border-t border-t-app-gray" >
                  <p className="basis-[calc(100%/3)]">{product.title}</p>
                  <p className="basis-[calc(100%/3)]">تومان {digitsEnToFa((product.price * product.count).toLocaleString())}</p>
                  <div className="flex justify-evenly items-center basis-[calc(100%/3)]">
                      <button onClick={() => handleAddProductCount(index)}>
                        <i className="block w-[18px] h-[18px] bg-add bg-contain bg-no-repeat"></i>
                      </button>
                      <p className="w-3 mr-1.5">{digitsEnToFa(product.count)}</p>
                      <button onClick={() => handleSubtractProductCount(index)}>
                        <i className="block w-[18px] h-[18px] bg-subtract bg-contain bg-no-repeat"></i>
                      </button>
                    <button className="mr-3" onClick={() => handleDelProduct(index)}>
                      <i className="block w-[13px] h-[16px] bg-trash bg-contain bg-no-repeat"></i>
                    </button>
                  </div>
                </div>
              )) : (
                <p className="absolute text-lg animate-pulse text-app-red top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">سبد خرید شما خالی است</p>
              )}
            </div>
          </div>
          <div className="mt-5">
            <div>
              <i className={`inline-block align-middle w-[18px] h-[18px] rounded-full bg-expire-time bg-center bg-no-repeat bg-cover ${!timeout && "animate-spin"}`}></i>
              {!timeout ? (
                <p className="inline-block mx-5 text-app-red">{`زمان باقی مانده: ${digitsEnToFa(expireTime?.minutes.toString().padStart(2, "0") || 0)}:${digitsEnToFa(expireTime?.seconds.toString().padStart(2, "0") || 0)}`}</p>
              )
              : (
                <button onClick={
                  () => {
                    setAfterTime(Date.now() + 60 * 5 * 1000);
                    setTimeout(false);
                  }
                } className="inline-block mx-5 text-app-red">تمدید مجدد</button>
              )}
            </div>
            <button className="mt-4" onClick={() => setProducts([])}>
              <i className="inline-block align-middle w-[23px] h-[29px] bg-trash bg-center bg-contain bg-no-repeat"></i>
              <p className="inline-block mx-3 text-app-red">خالی کردن سبد خرید</p>
            </button>
            <div className="mx-2">
              <p className="text-sm font-bold mt-2">نکات قبل از تکمیل سبد خرید</p>
              <div className="mt-4 flex gap-10">
                <p className="text-base font-bold align-top">1</p>
                <p className="text-sm ">در خرید گیفت کارت و کدشارژ دقت فرمایید به هیچ وجه کد خریداری شده بعد از ارسال مرجوع و تعویض نخواهد شد</p>
              </div>
              <div className="mt-4 flex gap-10">
                <p className="text-base font-bold align-top">2</p>
                <p className="text-sm ">مدت زمان تکمیل سبد خرید و اقدام به پرداخت خرید حداکثر 5 دقیقه است</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-center lg:gap-8 lg:basis-[calc(100%/3-(40px/3))] lg:flex-col lg:flex-nowrap">
          <div className="basis-[calc(50%-6px)] lg:w-full">
            <p className="lg:text-xl text-[12px]">
              <label>
                <input 
                  type="checkbox"
                  className="peer hidden" />
                <span 
                  className="
                    inline-block ml-1 align-middle w-5 h-5 rounded-md border border-app-blue
                    peer-checked:bg-app-blue"></span>
              </label>
              کد تخفیف
              </p>
            <div className="flex  mt-3 w-full shadow-[0px_0px_10px_#00000030] rounded-3xl">
              <input 
                className="
                  flex-1 w-full text-sm outline-none border border-[#70707064] border-l-transparent rounded-r-3xl px-2 py-1
                  lg:py-5 lg:px-3 lg:text-xl" type="text" />
              <button className="bg-app-blue text-white px-5 rounded-l-3xl">اعمال</button>
            </div>
            <div className="flex justify-between items-center text-[9px] lg:text-base text-app-blue mt-2">
              <p>تخفیف لحاظ شده</p>
              <p>میزان تخفیف</p>
            </div>
          </div>
          <div className="basis-[calc(50%-6px)]">
            <p className="lg:text-xl text-[12px]">آدرس آی پی</p>
            <input 
              disabled
              placeholder={digitsEnToFa("4.208.155.138")}
              type="text" 
              className="
                px-2 py-1 mt-3 w-full text-sm outline-none border border-[#70707064] shadow-[0px_0px_10px_#00000030] rounded-3xl
                lg:px-3 lg:py-5 lg:text-xl" />
          </div>
          <div className="basis-[calc(50%-6px)]">
            <p className="lg:text-xl text-[12px]">شماره همراه احراز هویت شده</p>
            <input
              placeholder={digitsEnToFa("09126589111")}
              type="text"
              value={digitsEnToFa(phoneNumber)}
              onChange={e => setPhoneNumber(e.target.value)}
              maxLength={11}
              className="
                px-2 py-1 mt-2 w-full text-sm outline-none border border-[#70707064] shadow-[0px_0px_10px_#00000030] rounded-3xl 
                lg:px-3 lg:py-5 lg:text-xl" />
          </div>
          <div className="w-full flex flex-col justify-between lg:flex-row lg:items-center basis-[calc(50%-6px)] lg:mt-3">
              <p className="lg:text-xl text-[12px]">نوع کاربر</p>
              <div className="flex gap-4">
                <p>
                  <label>
                    <input 
                      name="user-m" 
                      type="radio"
                      className="peer hidden" /> 
                    <span 
                      className="
                        inline-block align-middle mx-1 w-5 h-5 border border-app-blue rounded-md
                        peer-checked:bg-app-blue">
                    </span>
                  </label>
                  عادی
                </p>
                <p>
                  <label>
                    <input 
                      name="user-m"
                      type="radio"
                      className="peer hidden" />
                    <span
                      className="
                        inline-block align-middle mx-1 w-5 h-5 border border-app-blue rounded-md
                        peer-checked:bg-app-blue">
                    </span>
                  </label>
                  ویژه
                </p>
              </div>
          </div>
        </div>
        <div 
          className="
            mt-5 lg:gap-8 flex gap-3 flex-wrap
            lg:justify-center lg:mt-0 lg:flex-col lg:flex-nowrap lg:basis-[calc(100%/3-(40px/3))]">
          <div className="basis-[calc(50%-6px)]">
            <p className="lg:text-xl text-[12px]">هزینه نهایی</p>
            <div className="relative mt-2">
              <input 
                disabled
                value={digitsEnToFa(allPrice)}
                placeholder={"مبلغ به تومان"}
                type="text"
                className="
                  px-2 py-1 w-full text-sm outline-none border border-[#70707064] shadow-[0px_0px_10px_#00000030] rounded-3xl 
                  lg:px-3 lg:py-5 lg:text-xl" />
              <i
                className="
                  absolute left-2 top-1/2 -translate-y-1/2 block w-[22px] h-[19px] bg-wallet bg-no-repeat bg-center bg-contain
                  lg:left-5"></i>
            </div>
          </div>
          <div className="basis-[calc(50%-6px)]">
            <p className="lg:text-xl text-[12px]">درگاه پرداخت را انتخاب کنید</p>
            <div
              className="
                mt-3 px-2 py-2 flex justify-between rounded-2xl items-center w-full shadow-[0px_0px_8px_#4198EB] 
                lg:px-6 lg:rounded-3xl lg:h-20">
              <i className="w-[93px] aspect-[2.829787] bg-bank-saman bg-cover bg-center bg-no-repeat lg:w-[133px]"></i>
              <label>
                <input
                  type="radio"
                  name="wallet-type"
                  className="peer hidden" />
                <span 
                  className="
                    inline-block align-middle w-5 h-5 rounded-md border border-app-blue
                    peer-checked:bg-app-blue">
                </span>
              </label>
            </div>
            <div 
              className="
                py-2 px-2 flex justify-between items-center w-full rounded-2xl shadow-[0px_0px_8px_#4198EB] mt-3
                lg:px-6 lg:h-20 lg:rounded-3xl">
              <i className="w-[93px] aspect-[2.829787] bg-zarin-pal bg-cover bg-center bg-no-repeat lg:w-[133px]"></i>
              <label>
                <input
                  type="radio"
                  name="wallet-type"
                  className="peer hidden" />
                <span 
                  className="
                    inline-block align-middle w-5 h-5 rounded-md border border-app-blue
                    peer-checked:bg-app-blue">
                </span>

              </label>
            </div>
          </div>
          <button className="w-full bg-app-blue text-white text-center py-4 rounded-full mt-3 text-2xl cursor-pointer">ثبت سفارش</button>
        </div>
      </div>
    </div>

  )
}