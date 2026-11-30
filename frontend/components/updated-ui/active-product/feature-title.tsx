export default function FeatureTitle(props: { name: string }) {
  return (
    <div className="bg-[#1B2221] rounded-2xl px-4 py-1 flex justify-start items-center gap-2 mx-4">
      <div className="size-1.5 shrink-0 rounded-full bg-[#83E5B5]"></div>
      <h2 className="text-[12px] text-[#83E5B5] font-medium text-left">
        {props.name}
      </h2>
    </div>
  );
}
