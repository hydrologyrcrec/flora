"use client";

import LogoHeader from "../logo-header";

export default function ProductButton(props: {
  productName: string;
  src: string;
  height: number;
  width: number;
}) {
  return (
    <button className="flex justify-between items-center gap-4 cursor-pointer rounded-2xl h-[60px] w-[270px] border-[#596362] border-1 hover:border-blue-600 hover:border-2 px-2">
      <LogoHeader
        src={props.src}
        height={props.height}
        width={props.width}
        label={props.productName}
        rootDivDefaultStyle={false}
        rootDivStyle="flex justify-end items-center gap-4"
        titleStyle="text-sm text-left text-white font-medium"
        titleHeadingVariant="h3"
      ></LogoHeader>
      <p className="text-[#7B8783] text-[16px] font-semibold">{"›"}</p>
    </button>
  );
}
