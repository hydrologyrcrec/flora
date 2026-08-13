import { Metadata } from "@/types/main";

export type StaticMetadataViewerProps = Metadata;

export default function StaticMetadata(props: StaticMetadataViewerProps) {
  return (
    <div
      key={props.mdId}
      className="w-full h-full flex flex-col items-start gap-1"
    >
      <h5 className="font-bold text-[#7B8783] text-sm">{props.mdLabel}</h5>
      <p className="text-white text-sm">{props.mdValue}</p>
    </div>
  );
}
