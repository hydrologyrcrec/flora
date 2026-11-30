"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import type { Product } from "@/types/main";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import FeatureTitle from "./updated-ui/active-product/feature-title";
import FeatureContainer from "./updated-ui/feature-container";
import ProductInfo from "./updated-ui/active-product/product-info";
import MetadataList from "./updated-ui/active-product/metadata-list";
import Explorer from "./updated-ui/active-product/explorer";

type AppActiveProductProps = {
  rootDivStyle?: string;
  product: Product;
  mobileFlow?: boolean;
};

export default function AppActiveProduct({
  rootDivStyle,
  product,
  mobileFlow = false,
}: AppActiveProductProps) {
  const [infoOpen, setInfoOpen] = useState(false);

  const descriptionWords = product.pdDescription
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const infoText = descriptionWords.length
    ? `${descriptionWords.slice(0, 50).join(" ")}${descriptionWords.length > 50 ? "…" : ""}`
    : "No Description Available";

  const infoId = `active-product-info-${product.pdId}`;
  return (
    <FeatureContainer className={rootDivStyle}>
      <div className="relative flex w-full items-center justify-between pr-4">
        <FeatureTitle name="Active Product" />

        <button
          type="button"
          aria-label={`About ${product.pdLabel}`}
          aria-describedby={infoOpen ? infoId : undefined}
          onMouseEnter={() => setInfoOpen(true)}
          onMouseLeave={() => setInfoOpen(false)}
          onFocus={() => setInfoOpen(true)}
          onBlur={() => setInfoOpen(false)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setInfoOpen(false);
          }}
          className="shrink-0 rounded-full text-[#B8C1BE] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#83E5B5]"
        >
          <Info aria-hidden="true" className="size-5" />
        </button>

        {infoOpen && (
          <div
            id={infoId}
            role="tooltip"
            className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 w-72 max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-none border border-[#B9C2BE] bg-[#E6EAE8]/95 px-3 py-2 text-left text-xs leading-4 text-[#1B2221] shadow-lg"
          >
            {infoText}
          </div>
        )}
      </div>

      <div
        className={
          mobileFlow
            ? "flex w-full flex-col pt-3"
            : "flex min-h-0 w-full flex-1 flex-col pt-3"
        }
      >
        <ProductInfo
          src={product.pdlogoUrl}
          height={20}
          width={40}
          label={product.pdLabel}
          titleHeadingVariant="h2"
          rootDivDefaultStyle={false}
          rootDivStyle="grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-4 overflow-hidden"
          titleStyle="text-left text-xl font-semibold text-white"
        />

        <hr className="mx-4 my-[clamp(0.5rem,1.5dvh,1rem)] shrink-0 border-0 border-t border-[#303938]" />

        <MetadataList
          metadataList={product.pdMetadata}
          product={product}
          mobileFlow={mobileFlow}
        />

        <hr className="mx-4 my-[clamp(0.5rem,1.5dvh,1rem)] shrink-0 border-0 border-t border-[#303938]" />

        <Explorer mapList={product.pdDisplaySources} mobileFlow={mobileFlow} />
      </div>
    </FeatureContainer>
  );
}
