import AppLogoTitle from "./updated-ui/brand-bar/app-logo-title";

export default function AppBrandBar(props: {
  src: string;
  height: number;
  width: number;
  label: string;
  rootDivStyle?: string;
  titleStyle?: string;
}) {
  return (
    <AppLogoTitle
      src={props.src}
      height={props.height}
      width={props.width}
      label={props.label}
      rootDivStyle={props.rootDivStyle}
      titleStyle={props.titleStyle}
      titleHeadingVariant="h1"
    ></AppLogoTitle>
  );
}
