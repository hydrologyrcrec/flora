export type Product = {
  pdId: string;
  pdLabel: string;
  isPdLogoIcon: boolean;
  pdlogoUrl: string;
  pdLegendCategories: LegendCategory[];
  pdDescription: string;
  pdMetadata: Metadata[];
  pdDisplaySources: DisplaySource[];
};

export type LegendCategory = {
  lcId: string;
  lcName: string;
  lcDescription: string;
  isLcValString: boolean;
  lcValue: string;
  lcMin: number;
  lcMax: number;
  lcColor: string;
};

export type Metadata = {
  mdId: string;
  mdLabel: string;
  mdValue: string;
};

export type BaseDisplaySource = {
  dsId: string;
  dsLabel: string;
  dsDescription: string;
  dsCategroical: boolean;
  subList?: DisplaySource[];
};

export type MapDisplaySource = BaseDisplaySource & {
  dsType: "raster" | "geojson" | "weblayer";
  dsUrl: string;
  fileName: string;
};

export type ListDisplaySource = BaseDisplaySource & {
  dsType: "list";
};

export type ExcelDisplaySource = BaseDisplaySource & {
  dsType: "excel";
  dsUrl: string;
};

export type DisplaySource =
  | MapDisplaySource
  | ListDisplaySource
  | ExcelDisplaySource;
