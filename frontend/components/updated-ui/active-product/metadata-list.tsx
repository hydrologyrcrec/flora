import { Metadata } from "@/types/main";
import StaticMetadata from "./static-metadata";

export type MetadataListProps = {
  metadataList: Metadata[];
};

export default function MetadataList({ metadataList }: MetadataListProps) {
  return (
    <>
      <div className="px-4 h-[160px] w-full flex flex-col gap-2 justify-start hide-scrollbar overflow-scroll">
        {metadataList.length > 0 ? (
          metadataList.map((metaData: Metadata) => (
            <div
              key={metaData.mdId}
              className="shrink-0"
            >
              <StaticMetadata
              key={metaData.mdId}
              mdId={metaData.mdId}
              mdLabel={metaData.mdLabel}
              mdValue={metaData.mdValue}
            ></StaticMetadata>
            </div>
          ))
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
