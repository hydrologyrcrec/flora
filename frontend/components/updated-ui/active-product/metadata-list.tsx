"use client";

import type { Metadata, Product } from "@/types/main";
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
  const dynamicMetadata = useDynamicMapMetadata(product);

  const hasMetadata = dynamicMetadata.length > 0 || metadataList.length > 0;

  return (
    <section className="hide-scrollbar flex max-h-32 w-full shrink-0 flex-col gap-2 overflow-y-auto px-4">
      {hasMetadata ? (
        <>
          {dynamicMetadata.map((metadata) => (
            <div key={metadata.id} className="shrink-0">
              <DynamicMetadata
                id={metadata.id}
                label={metadata.label}
                value={metadata.value}
              />
            </div>
          ))}

          {metadataList.map((metaData: Metadata) => (
            <div key={metaData.mdId} className="shrink-0">
              <StaticMetadata
                mdId={metaData.mdId}
                mdLabel={metaData.mdLabel}
                mdValue={metaData.mdValue}
              />
            </div>
          ))}
        </>
      ) : (
        <h5 className="text-left text-sm font-bold text-[#7B8783]">
          No Metadata Available
        </h5>
      )}
    </section>
  );
}
