export default function FeatureTitle(props: { name: string }) {
  return (
    <h2 className="text-lg text-[#7B8783] font-semibold text-left w-full px-4">
      {props.name}
    </h2>
  );
}
