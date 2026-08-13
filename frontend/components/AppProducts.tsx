import FeatureContainer from "./updated-ui/feature-container";
import FeatureTitle from "./updated-ui/products/feature-title";
import ProductButton from "./updated-ui/products/product-button";
import { Product } from "@/types/main";

type AppProductsProps = {
  products: Product[];
  height: number;
  width: number;
  rootDivStyle?: string;
  titleStyle?: string;
};

export default function AppProducts({
  products,
  height,
  width,
  rootDivStyle,
}: AppProductsProps) {
  return (
    <FeatureContainer className={rootDivStyle}>
      <FeatureTitle name="Map and Data Products"></FeatureTitle>
      {products.map((product) => (
        <ProductButton
          key={product.pdId}
          productName={product.pdLabel}
          src={product.pdlogoUrl}
          height={height}
          width={width}
        />
      ))}
    </FeatureContainer>
  );
}
