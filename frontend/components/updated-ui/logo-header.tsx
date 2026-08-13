import Logo from "./logo";
import Title from "./title";
import FeatureContainer from "./feature-container";

export type LogoHeaderProps = {
  src: string;
  height: number;
  width: number;
  label: string;
  rootDivDefaultStyle?: boolean;
  rootDivStyle?: string;
  titleStyle?: string;
  titleHeadingVariant: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
};

export default function LogoHeader(props: LogoHeaderProps) {
  return (
    <FeatureContainer
      className={props.rootDivStyle}
      rootDivDefaultStyle={props.rootDivDefaultStyle ?? true}
    >
      <Logo src={props.src} height={props.height} width={props.width}></Logo>
      <Title
        name={props.label}
        titleStyle={props.titleStyle ?? ""}
        titleHeadingVariant={props.titleHeadingVariant}
      ></Title>
    </FeatureContainer>
  );
}
