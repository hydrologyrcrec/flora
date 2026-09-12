import type { Product } from "@/types/main";
import FeatureTitle from "./updated-ui/active-product/feature-title";
import FeatureContainer from "./updated-ui/feature-container";
import ProductInfo from "./updated-ui/active-product/product-info";
import MetadataList from "./updated-ui/active-product/metadata-list";
import Explorer from "./updated-ui/active-product/explorer";

type AppActiveProductProps = {
  rootDivStyle?: string;
  product: Product;
};

export default function AppActiveProduct({
  rootDivStyle,
  product,
}: AppActiveProductProps) {
  return (
    <FeatureContainer className={rootDivStyle}>
      <FeatureTitle name="Active Product"></FeatureTitle>
      <ProductInfo
        src={product.pdlogoUrl}
        height={20}
        width={40}
        label={product.pdLabel}
        titleHeadingVariant="h2"
        pdDescription={product.pdDescription}
        rootDivDefaultStyle={false}
        rootDivStyle="grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-4 hide-scrollbar overflow-hidden"
        titleStyle="text-left text-xl font-semibold text-white"
      />
      <MetadataList
        metadataList={product.pdMetadata}
        product={product}
      />
      <Explorer mapList={product.pdDisplaySources}></Explorer>
    </FeatureContainer>
  );
}
