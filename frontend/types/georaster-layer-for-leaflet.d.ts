declare module "georaster-layer-for-leaflet" {
  import { GridLayer, type LatLngBounds, type GridLayerOptions } from "leaflet";

  import type { GeoRaster } from "georaster";

  export type PixelValuesToColorFn = (values: number[]) => string | undefined;

  export interface GeoRasterLayerOptions extends GridLayerOptions {
    georaster: GeoRaster;

    resolution?: number;
    pixelValuesToColorFn?: PixelValuesToColorFn;

    debugLevel?: 0 | 1 | 2 | 3 | 4 | 5;
    zIndex?: number;
    opacity?: number;
    pane?: string;

    resampleMethod?: "nearest" | "bilinear";
    updateWhenIdle?: boolean;
    updateWhenZooming?: boolean;
    keepBuffer?: number;
  }

  export default class GeoRasterLayer extends GridLayer {
    constructor(options: GeoRasterLayerOptions);

    getBounds(): LatLngBounds;

    updateColors(
      pixelValuesToColorFn: PixelValuesToColorFn,
      options?: {
        debugLevel?: number;
      },
    ): this;
  }
}
