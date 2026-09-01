import LogoHeader, { LogoHeaderProps } from "../logo-header";
import About from "./about";

export default function ProductInfo(
  props: LogoHeaderProps & {
    pdDescription: string;
  },
) {
  return (
    <>
      <div className="flex h-[160px] min-h-0 w-full flex-col items-start gap-2 px-4">
        {/* Prevent the logo/title row from shrinking. */}
        <div className="w-full shrink-0">
          <LogoHeader {...props} titleScrollOnHover={true} />
        </div>

        {/* Give the description only the remaining height. */}
        <div className="min-h-0 w-full flex-1 hide-scrollbar overflow-hidden">
          <About pdDescription={props.pdDescription} />
        </div>
      </div>

      <hr className="mx-auto my-1 w-9/10 border border-[#303938]" />
    </>
  );
}
