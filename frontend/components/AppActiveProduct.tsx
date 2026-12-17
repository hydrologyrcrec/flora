"use client";

import type { ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Info, X } from "lucide-react";
import type { Product } from "@/types/main";

import FeatureTitle from "./updated-ui/active-product/feature-title";
import FeatureContainer from "./updated-ui/feature-container";
import ProductInfo from "./updated-ui/active-product/product-info";
import MetadataList from "./updated-ui/active-product/metadata-list";
import Explorer from "./updated-ui/active-product/explorer";

type AppActiveProductProps = {
  rootDivStyle?: string;
  product: Product;
  mobileFlow?: boolean;
  analysis?: ReactNode;
};

export default function AppActiveProduct({
  rootDivStyle,
  product,
  mobileFlow = false,
  analysis,
}: AppActiveProductProps) {
  return (
    <FeatureContainer className={rootDivStyle}>
      <div className="relative flex w-full items-center justify-between pr-4">
        <FeatureTitle name="Active Product" />

        <Dialog.Root>
          <Dialog.Trigger asChild>
            <button
              type="button"
              aria-label={`Information about ${product.pdLabel}`}
              className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#596362] bg-[#1B2221] text-[#B8C1BE] transition-colors hover:border-[#83E5B5] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#83E5B5]"
            >
              <Info aria-hidden="true" className="size-5" />
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-[5000] bg-black/65" />
            <Dialog.Content className="fixed left-1/2 top-1/2 z-[5001] flex max-h-[min(80dvh,42rem)] w-[min(32rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 flex-col rounded-2xl border-2 border-[#596362] bg-[#0e1212] p-5 text-white shadow-2xl">
              <div className="flex items-start justify-between gap-3">
                <Dialog.Title className="text-lg font-semibold">
                  {product.pdLabel}
                </Dialog.Title>
                <Dialog.Close aria-label="Close product information" className="rounded-lg p-1 text-[#B8C1BE] hover:bg-white/10 hover:text-white">
                  <X className="size-5" />
                </Dialog.Close>
              </div>
              <div className="hide-scrollbar mt-4 min-h-0 overflow-y-auto">
                <Dialog.Description className="px-4 text-sm text-[#B8C1BE]">
                  {product.pdDescription.trim() || "No Description Available"}
                </Dialog.Description>
                <hr className="mx-4 my-4 border-0 border-t border-[#303938]" />
                <MetadataList metadataList={product.pdMetadata} mobileFlow />
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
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

        <div className={mobileFlow ? "w-full" : "flex min-h-0 w-full flex-[1_1_40%] flex-col"}>
          <Explorer mapList={product.pdDisplaySources} mobileFlow={mobileFlow} />
        </div>

        {analysis && (
          <>
            <hr className="mx-4 my-[clamp(0.5rem,1.5dvh,1rem)] shrink-0 border-0 border-t border-[#303938]" />
            <div className="flex min-h-0 w-full flex-[1_1_60%] flex-col px-4">
              {analysis}
            </div>
          </>
        )}
      </div>
    </FeatureContainer>
  );
}

