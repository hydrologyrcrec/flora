// File: frontend/components/AppActiveProduct.tsx

import type { Product } from "@/types/main";

import FeatureTitle from "./updated-ui/active-product/feature-title";
import FeatureContainer from "./updated-ui/feature-container";
import ProductInfo from "./updated-ui/active-product/product-info";
import MetadataList from "./updated-ui/active-product/metadata-list";
import Explorer from "./updated-ui/active-product/explorer";

type AppActiveProductProps = {
  rootDivStyle?: string;
  product: Product;
  mobileFlow?: boolean;
};

export default function AppActiveProduct({
  rootDivStyle,
  product,
  mobileFlow = false,
}: AppActiveProductProps) {
  return (
    <FeatureContainer className={rootDivStyle}>
      <FeatureTitle name="Active Product" />

      <div
        className={
          mobileFlow
            ? "flex w-full flex-col pt-3"
            : "flex min-h-0 w-full flex-1 flex-col pt-3"
        }
      >
        <ProductInfo
          src={product.pdlogoUrl}
          height={20}
          width={40}
          label={product.pdLabel}
          titleHeadingVariant="h2"
          pdDescription={product.pdDescription}
          rootDivDefaultStyle={false}
          rootDivStyle="grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-4 overflow-hidden"
          titleStyle="text-left text-xl font-semibold text-white"
          mobileFlow={mobileFlow}
        />

        <hr className="mx-4 my-[clamp(0.5rem,1.5dvh,1rem)] shrink-0 border-0 border-t border-[#303938]" />

        <MetadataList
          metadataList={product.pdMetadata}
          product={product}
          mobileFlow={mobileFlow}
        />

        <hr className="mx-4 my-[clamp(0.5rem,1.5dvh,1rem)] shrink-0 border-0 border-t border-[#303938]" />

        <Explorer mapList={product.pdDisplaySources} mobileFlow={mobileFlow} />
      </div>
    </FeatureContainer>
  );
}
