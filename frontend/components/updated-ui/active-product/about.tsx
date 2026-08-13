export default function About(props: { pdDescription: string }) {
  return props.pdDescription.length > 0 ? (
    <p className="w-full overflow-scroll text-sm text-[#B8C1BE] text-left px-1">
      {props.pdDescription}
    </p>
  ) : (
    <h5 className="font-bold text-[#7B8783] text-sm text-left">
      No Description Available
    </h5>
  );
}
