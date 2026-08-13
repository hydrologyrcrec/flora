export default function About(props: { pdDescription: string }) {
  return (
    <p className="w-full overflow-scroll text-sm text-[#B8C1BE] text-left px-1">
      {props.pdDescription}
    </p>
  );
}
