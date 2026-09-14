import LogoHeader, { LogoHeaderProps } from "../logo-header";
import About from "./about";

export default function ProductInfo(
  props: LogoHeaderProps & {
    pdDescription: string;
  },
) {
  return (
    <section className="flex w-full shrink-0 flex-col gap-2 px-4">
      <div className="w-full shrink-0">
        <LogoHeader {...props} titleScrollOnHover={true} />
      </div>

      <div className="hide-scrollbar max-h-32 w-full overflow-y-auto overflow-x-hidden">
        <About pdDescription={props.pdDescription} />
      </div>
    </section>
  );
}
