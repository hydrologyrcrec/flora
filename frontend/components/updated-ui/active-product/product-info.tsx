import LogoHeader, { LogoHeaderProps } from "../logo-header";
import About from "./about";

export default function ProductInfo(
  props: LogoHeaderProps & { pdDescription: string },
) {
  return (
    <>
      <div className="flex flex-col items-start justify-start gap-2 px-4 h-[160px]">
        <LogoHeader {...props}></LogoHeader>
        <About pdDescription={props.pdDescription}></About>
      </div>
      <hr className="w-9/10 text-center border-[#303938] border-1 ml-auto mr-auto my-1" />
    </>
  );
}
