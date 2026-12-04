// File: frontend/components/updated-ui/active-product/metadata-list.tsx

"use client";

import type { Metadata } from "@/types/main";
import StaticMetadata from "./static-metadata";

export type MetadataListProps = {
  metadataList: Metadata[];
  mobileFlow?: boolean;
};

export default function MetadataList({
  metadataList,
  mobileFlow = false,
}: MetadataListProps) {
  const hasMetadata = metadataList.length > 0;

  return (
    <section
      className={
        mobileFlow
          ? "flex w-full shrink-0 flex-col gap-2 px-4"
          : "hide-scrollbar flex max-h-96 w-full shrink-0 flex-col gap-2 overflow-y-auto px-4"
      }
    >
      {hasMetadata ? (
        <>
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
