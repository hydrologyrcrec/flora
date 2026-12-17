"use client";

import type { ReactNode } from "react";
import type { Product } from "@/types/main";
import { useActiveProductStore } from "@/stores/active-product-store";
import AppActiveProduct from "@/components/AppActiveProduct";

export type ActiveProductPanelProps = {
  products: Product[];
  initialProductId?: string;
  rootDivStyle?: string;
  mobileFlow?: boolean;
  analysis?: ReactNode;
};

export default function ActiveProductPanel({
  products,
  initialProductId,
  rootDivStyle,
  mobileFlow = false,
  analysis,
}: ActiveProductPanelProps) {
  const activeProductId = useActiveProductStore(
    (state) => state.activeProductId,
  );

  const currentProductId = activeProductId ?? initialProductId;

  const activeProduct =
    products.find((product) => product.pdId === currentProductId) ??
    products[0];

  if (!activeProduct) {
    return null;
  }

  return (
    <AppActiveProduct
      key={activeProduct.pdId}
      rootDivStyle={rootDivStyle}
      product={activeProduct}
      mobileFlow={mobileFlow}
      analysis={analysis}
    />
  );
}

