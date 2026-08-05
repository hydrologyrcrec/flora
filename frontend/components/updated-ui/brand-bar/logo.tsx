import Image from "next/image";

export default function Logo(props: {
  src: string;
  height: number;
  width: number;
  style?: string;
}) {
  return (
    <Image
      className={props.style ?? ""}
      src={props.src}
      alt="logo"
      width={props.width}
      height={props.height}
    ></Image>
  );
}
