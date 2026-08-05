export default function Title(props: { name: string; style: string }) {
  return <h1 className={props.style}>{props.name}</h1>;
}
