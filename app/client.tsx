"use client";
import Categories from "@/components/categories";
import GiftCartContainer from "@/components/giftcart-container";
import Sidebar from "@/components/sidebar";

export default function HomeClient() {
  return (
    <main>
      <div
        className="
          mt-10 mx-3
          lg:mx-24 lg:mt-16">
        <Categories steps />
        <GiftCartContainer steps />
        <Sidebar steps />
      </div>
    </main>
  )
}