"use client";

import type {
  Metadata,
  Product,
} from "@/types/main";
import { useDynamicMapMetadata } from "@/hooks/use-dynamic-map-metadata";

import DynamicMetadata from "./dynamic-metadata";
import StaticMetadata from "./static-metadata";

export type MetadataListProps = {
  metadataList: Metadata[];
  product: Product;
};

export default function MetadataList({
  metadataList,
  product,
}: MetadataListProps) {
  const dynamicMetadata =
    useDynamicMapMetadata(product);

  const hasMetadata =
    dynamicMetadata.length > 0 ||
    metadataList.length > 0;

  return (
    <>
      <div className="px-4 h-[160px] w-full flex flex-col gap-2 justify-start hide-scrollbar overflow-scroll">
        {hasMetadata ? (
          <>
            {dynamicMetadata.map((metadata) => (
              <div
                key={metadata.id}
                className="shrink-0"
              >
                <DynamicMetadata
                  id={metadata.id}
                  label={metadata.label}
                  value={metadata.value}
                />
              </div>
            ))}

            {metadataList.map(
              (metaData: Metadata) => (
                <div
                  key={metaData.mdId}
                  className="shrink-0"
                >
                  <StaticMetadata
                    mdId={metaData.mdId}
                    mdLabel={metaData.mdLabel}
                    mdValue={metaData.mdValue}
                  />
                </div>
              ),
            )}
          </>
        ) : (
          <h5 className="font-bold text-[#7B8783] text-sm text-left">
            No Metadata Available
          </h5>
        )}
      </div>
      <hr className="w-9/10 text-center border-[#303938] border-1 ml-auto mr-auto my-1" />
    </>
  );
}
