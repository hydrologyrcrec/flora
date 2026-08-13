export default function Title(props: {
  name: string;
  titleStyle?: string;
  titleHeadingVariant: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}) {
  return (
    <props.titleHeadingVariant className={props.titleStyle ?? ""}>
      {props.name}
    </props.titleHeadingVariant>
  );
}
