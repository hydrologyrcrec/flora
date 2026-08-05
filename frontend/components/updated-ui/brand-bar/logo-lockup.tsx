import Logo from "./logo";
import Title from "./title";

export default function LogoLockup(props: {
  src: string;
  height: number;
  width: number;
  label: string;
  rootDivStyle?: string;
  titleStyle?: string;
}) {
  return (
    <div className={props.rootDivStyle ?? ""}>
      <Logo src={props.src} height={props.height} width={props.width}></Logo>
      <Title name={props.label} style={props.titleStyle ?? ""}></Title>
    </div>
  );
}
