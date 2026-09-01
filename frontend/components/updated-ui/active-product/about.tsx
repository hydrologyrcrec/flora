export default function About({ pdDescription }: { pdDescription: string }) {
  return pdDescription.trim().length > 0 ? (
    <p className="h-full w-full hide-scrollbar overflow-y-auto overflow-x-hidden px-1 text-left text-sm text-[#B8C1BE]" > 
    {pdDescription}
    </p>
  ) : 
  (
    <h5 className="font-bold text-[#7B8783] text-sm text-left">
      No Description Available
    </h5>
  );
}


