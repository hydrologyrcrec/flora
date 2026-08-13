"use client";

import { useActiveProductStore } from "@/stores/active-product-store";
import LogoHeader from "../logo-header";

export type ProductButtonProps = {
  productId: string;
  productName: string;
  src: string;
  height: number;
  width: number;
  initialProductId?: string;
};

export default function ProductButton({
  productId,
  productName,
  src,
  height,
  width,
  initialProductId,
}: ProductButtonProps) {
  const activeProductId = useActiveProductStore(
    (state) => state.activeProductId,
  );

  const setActiveProductId = useActiveProductStore(
    (state) => state.setActiveProductId,
  );

  const currentProductId = activeProductId ?? initialProductId;

  const isActive = currentProductId === productId;

  return (
    <button
      type="button"
      aria-pressed={isActive}
      aria-label={`Select ${productName}`}
      onClick={() => setActiveProductId(productId)}
      className={`flex h-[60px] w-[270px] cursor-pointer items-center justify-between gap-4 rounded-2xl px-2 transition-colors duration-150 ${
        isActive
          ? "border-2 border-blue-500"
          : "border border-[#596362] hover:border-blue-500"
      }`}
    >
      <LogoHeader
        src={src}
        height={height}
        width={width}
        label={productName}
        rootDivDefaultStyle={false}
        rootDivStyle="flex items-center justify-end gap-4"
        titleStyle={`text-left text-sm font-medium transition-colors duration-150 ${
          isActive ? "text-blue-500" : "text-white"
        }`}
        titleHeadingVariant="h3"
      />

      <span
        className={`text-[16px] font-semibold transition-colors duration-150 ${
          isActive ? "text-blue-500" : "text-[#7B8783]"
        }`}
        aria-hidden="true"
      >
        ›
      </span>
    </button>
  );
}
