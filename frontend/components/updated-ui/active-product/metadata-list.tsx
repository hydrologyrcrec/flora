import { Metadata } from "@/types/main";
import StaticMetadata from "./static-metadata";

export type MetadataListProps = {
  metadataList: Metadata[];
};

export default function MetadataList({ metadataList }: MetadataListProps) {
  return (
    <>
      <div className="px-4 h-[160px] w-full flex flex-col gap-2 justify-start items-center overflow-scroll">
        {metadataList.map((metaData: Metadata) => (
          <StaticMetadata
            key={metaData.mdId}
            mdId={metaData.mdId}
            mdLabel={metaData.mdLabel}
            mdValue={metaData.mdValue}
          ></StaticMetadata>
        ))}
      </div>
      <hr className="w-9/10 text-center border-[#303938] border-1 ml-auto mr-auto my-1" />
    </>
  );
}
