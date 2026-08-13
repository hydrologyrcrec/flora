import LogoHeader from "../logo-header";
export default function AppLogoTitle(props: {
  src: string;
  height: number;
  width: number;
  label: string;
  rootDivStyle?: string;
  titleStyle?: string;
  titleHeadingVariant: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}) {
  return <LogoHeader {...props}></LogoHeader>;
}
