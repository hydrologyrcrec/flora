import { Product } from "@/types/main";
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
        height={25}
        width={50}
        label={product.pdLabel}
        titleHeadingVariant="h2"
        pdDescription={product.pdDescription}
        rootDivDefaultStyle={false}
        rootDivStyle="w-full flex justify-center items-start gap-4"
        titleStyle="text-lg text-white font-semibold text-left w-full"
      ></ProductInfo>
      <MetadataList metadataList={product.pdMetadata}></MetadataList>
      <Explorer mapList={product.pdDisplaySources}></Explorer>
    </FeatureContainer>
  );
}
