import { digitsEnToFa } from "@persian-tools/persian-tools";
import { CategoriesData, CategoriesType, CategoryImages } from "./categories";
import GiftCart from "./giftcart";
import { UseMainPageContext } from "./main-page-context";

interface GiftCartContainerProps {
  steps?: boolean;
}

export default function GiftCartContainer(props: GiftCartContainerProps) {
  const { steps } = props;
  const { category } = UseMainPageContext();
  const cart_list = [5, 10, 20, 50, 100, 200];
  const tether = 132100;

  return (
    <div className="mt3 lg:mt-10">
      {steps && (
        <div className="flex items-center gap-2 mt-10">
          <div className="relative w-12 h-12 bg-app-red rounded-lg">
            <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white rounded-lg text-xl">{digitsEnToFa("2")}</p>
          </div>
          <div className="">
            <h3 className="text-lg lg:text-2xl font-bold">گیفت کارت ها</h3>
            <p className="lg:text-xl font-normal leading-4">در این قسمت گیفت کارت مورد نظر خودتونو انتخاب کنید</p>
          </div>
        </div>
      )}
      {category && (<div 
        id="giftcart-container"
        className="
          flex flex-wrap gap-3 mt-10 *:select-none
          lg:gap-5">
        {cart_list.map((i, index) => (
          <div
            key={index}
            className="shrink-0 basis-[calc(50%-6px)] lg:basis-[calc(20%-(80px/5))]" >
            <GiftCart
              img={CategoryImages[category]}
              title={`${CategoriesData.find((i) => i.category === category)?.title} ${i} دلاری`}
              titleEn={`PlayStation  ${i}$`}
              price={i*tether}
              tether={i}
              href="#" />
          </div>

        ))}
      </div>)}
    </div>

  )
}