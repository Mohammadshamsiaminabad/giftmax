"use client";
import Image from "next/image";

interface Props {
  desc: string;
  img: string;
  width: number;
  height: number;
  gradientFirst: string;
  gradientSecond: string;
}

export default function HeaderDescription(props: Props) {
  const {
    desc,
    img,
    width,
    height,
    gradientFirst,
    gradientSecond
  } = props;

  return (
    <div
      style={{
        background: `linear-gradient(to right, ${gradientFirst}, ${gradientSecond})`,
      }}
      className="group flex gap-4 h-44 p-3 items-center rounded-3xl md:basis-[calc(100%/3-(40px/3))] md:h-auto">
      <div className={`${img} translate-x-0 md:translate-x-6 duration-300 group-hover:rotate-3 group-hover:scale-110`}></div>
      <p className="w-full text-white translate-x-0 text-lg font-bold break-words md:translate-x-6">{desc}</p>
    </div>
  )
}