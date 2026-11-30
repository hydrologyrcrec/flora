import LogoHeader, { LogoHeaderProps } from "../logo-header";

export default function ProductInfo(props: LogoHeaderProps) {
  return (
    <section className="flex w-full shrink-0 flex-col gap-2 px-4">
      <div className="w-full shrink-0">
        <LogoHeader {...props} titleScrollOnHover={true} />
      </div>
    </section>
  );
}
