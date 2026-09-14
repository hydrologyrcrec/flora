export default function About({ pdDescription }: { pdDescription: string }) {
  return pdDescription.trim().length > 0 ? (
    <p className="w-full px-1 text-left text-sm text-[#B8C1BE]">
      {pdDescription}
    </p>
  ) : (
    <h5 className="text-left text-sm font-bold text-[#7B8783]">
      No Description Available
    </h5>
  );
}
