import LogoLockup from "./updated-ui/brand-bar/logo-lockup";

export default function AppBrandBar(props: {
  src: string;
  height: number;
  width: number;
  label: string;
  rootDivStyle?: string;
  titleStyle?: string;
}) {
  return (
    <LogoLockup
      src={props.src}
      height={props.height}
      width={props.width}
      label={props.label}
      rootDivStyle={props.rootDivStyle}
      titleStyle={props.titleStyle}
    ></LogoLockup>
  );
}
