declare module "georaster" {
  export type GeoRasterInput = string | ArrayBuffer | Blob;

  export interface GeoRaster {
    name?: string;

    width: number;
    height: number;

    pixelWidth: number;
    pixelHeight: number;

    xmin: number;
    xmax: number;
    ymin: number;
    ymax: number;

    projection: number | string;

    numberOfRasters: number;
    noDataValue: number | null;

    mins?: Array<number | null>;
    maxs?: Array<number | null>;
    ranges?: Array<number | null>;

    /*
     * COGs loaded from a URL may be read lazily, so the complete
     * pixel matrix is not necessarily stored in memory.
     */
    values?: number[][][];
  }

  export default function parseGeoraster(
    input: GeoRasterInput,
  ): Promise<GeoRaster>;
}
