"use client";
import Categories from "@/components/categories";
import Product from "@/components/Product";
import Sidebar from "@/components/sidebar";

export default function ProductClient() {
  return (
    <main>
      <div
        className="
          mx-3
          lg:mx-24">
        <Categories gotoCategories />
        <Product
          main_title="توضیحات محصول"
          description="لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ"
          video_path=""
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
        <Sidebar />
      </div>


    </main>
  )
}