export default function About({ pdDescription }: { pdDescription: string }) {
  const description = pdDescription.trim() || "No Description Available";

  return (
    <p className="h-full w-full hide-scrollbar overflow-y-auto overflow-x-hidden px-1 text-left text-sm text-[#B8C1BE]">
      {description}
    </p>
  );
}
