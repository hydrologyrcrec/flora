import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  rootDivDefaultStyle?: boolean;
};

export default function FeatureContainer({
  children,
  className = "",
  rootDivDefaultStyle = true,
}: ContainerProps) {
  return (
    <div
      className={
        rootDivDefaultStyle
          ? className + " bg-[#0e1212d3] rounded-2xl border-[#596362] border-2 "
          : className
      }
    >
      {children}
    </div>
  );
}
