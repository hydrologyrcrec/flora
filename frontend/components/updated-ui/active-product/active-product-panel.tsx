"use client";

import type { Product } from "@/types/main";
import { useActiveProductStore } from "@/stores/active-product-store";
import AppActiveProduct from "@/components/AppActiveProduct";

export type ActiveProductPanelProps = {
  products: Product[];
  initialProductId?: string;
  rootDivStyle?: string;
};

export default function ActiveProductPanel({
  products,
  initialProductId,
  rootDivStyle,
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

  /*
   * The key resets local Explorer expansion state whenever
   * the active product changes.
   */
  return (
    <AppActiveProduct
      key={activeProduct.pdId}
      rootDivStyle={rootDivStyle}
      product={activeProduct}
    />
  );
}
