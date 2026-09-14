import type { DynamicMetadataItem } from "@/hooks/use-dynamic-map-metadata";

export type DynamicMetadataProps =
  DynamicMetadataItem;

export default function DynamicMetadata(
  props: DynamicMetadataProps,
) {
  return (
    <div className="w-full h-full flex flex-col items-start gap-1">
      <h5 className="font-bold text-[#aa9426] text-sm">
        {props.label}
      </h5>
      <p className="text-white text-sm">
        {props.value}
      </p>
    </div>
  );
}
