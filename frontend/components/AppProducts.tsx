import type { Product } from "@/types/main";
import FeatureContainer from "./updated-ui/feature-container";
import FeatureTitle from "./updated-ui/products/feature-title";
import ProductButton from "./updated-ui/products/product-button";

type AppProductsProps = {
  products: Product[];
  height: number;
  width: number;
  initialProductId?: string;
  rootDivStyle?: string;
  titleStyle?: string;
};

export default function AppProducts({
  products,
  height,
  width,
  initialProductId,
  rootDivStyle,
}: AppProductsProps) {
  return (
    <FeatureContainer className={rootDivStyle}>
      <FeatureTitle name="Map and Data Products" />

      {products.map((product) => (
        <ProductButton
          key={product.pdId}
          productId={product.pdId}
          productName={product.pdLabel}
          src={product.pdlogoUrl}
          height={height}
          width={width}
          initialProductId={initialProductId}
        />
      ))}
    </FeatureContainer>
  );
}
