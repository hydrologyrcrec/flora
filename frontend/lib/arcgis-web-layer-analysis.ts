import type {
  LegendCategory,
  MapDisplaySource,
} from "@/types/main";
import type { PolygonCoordinate } from "@/stores/map-polygon-store";

import { getArcGisMapServerUrl } from "./arcgis-web-layer";
import { isPointInsidePolygon } from "./polygon-area";

const EARTH_RADIUS_METERS = 6_371_008.8;
const SQUARE_METERS_PER_SQUARE_KILOMETER = 1_000_000;
const WEB_MERCATOR_MAX_LATITUDE = 85.05112878;
const MAX_ANALYSIS_TILES = 64;
const COLOR_DISTANCE_TOLERANCE = 48;

type ArcGisLod = {
  level: number;
};

type ArcGisMapServerResponse = {
  spatialReference?: {
    wkid?: number;
    latestWkid?: number;
  };
  tileInfo?: {
    rows?: number;
    cols?: number;
    lods?: ArcGisLod[];
    spatialReference?: {
      wkid?: number;
      latestWkid?: number;
    };
  };
};

type ArcGisLegendItem = {
  label?: string;
  imageData?: string;
  contentType?: string;
  url?: string;
};

type ArcGisLegendLayer = {
  legend?: ArcGisLegendItem[];
};

type ArcGisLegendResponse = {
  layers?: ArcGisLegendLayer[];
};

type RgbColor = {
  red: number;
  green: number;
  blue: number;
};

type AnalysisCategory = {
  label: string;
  color: RgbColor;
  numericValue: number | null;
};

export type DynamicCategoryArea = {
  label: string;
  areaSquareKilometers: number;
};

export type WebLayerAnalysisResult = {
  averageValue: number | null;
  categoryAreas: DynamicCategoryArea[];
  analyzedZoom: number;
};

type TileRange = {
  minimumX: number;
  maximumX: number;
  minimumY: number;
  maximumY: number;
};

function toRadians(value: number): number {
  return (value * Math.PI) / 180;
}

function clampLatitude(latitude: number): number {
  return Math.max(
    -WEB_MERCATOR_MAX_LATITUDE,
    Math.min(WEB_MERCATOR_MAX_LATITUDE, latitude),
  );
}

function longitudeToTileX(
  longitude: number,
  zoom: number,
): number {
  const tileCount = 2 ** zoom;
  return ((longitude + 180) / 360) * tileCount;
}

function latitudeToTileY(
  latitude: number,
  zoom: number,
): number {
  const tileCount = 2 ** zoom;
  const latitudeRadians = toRadians(clampLatitude(latitude));

  return (
    (1 -
      Math.asinh(Math.tan(latitudeRadians)) /
        Math.PI) /
    2
  ) * tileCount;
}

function globalPixelXToLongitude(
  globalPixelX: number,
  zoom: number,
  tileSize: number,
): number {
  const worldPixelSize = tileSize * 2 ** zoom;
  return (globalPixelX / worldPixelSize) * 360 - 180;
}

function globalPixelYToLatitude(
  globalPixelY: number,
  zoom: number,
  tileSize: number,
): number {
  const worldPixelSize = tileSize * 2 ** zoom;
  const mercatorY =
    Math.PI * (1 - (2 * globalPixelY) / worldPixelSize);

  return (
    (Math.atan(Math.sinh(mercatorY)) * 180) /
    Math.PI
  );
}

function getPolygonBounds(
  coordinates: PolygonCoordinate[],
) {
  const longitudes = coordinates.map(
    ([longitude]) => longitude,
  );
  const latitudes = coordinates.map(
    ([, latitude]) => latitude,
  );

  return {
    west: Math.min(...longitudes),
    east: Math.max(...longitudes),
    south: Math.min(...latitudes),
    north: Math.max(...latitudes),
  };
}

function getTileRange(
  coordinates: PolygonCoordinate[],
  zoom: number,
): TileRange {
  const bounds = getPolygonBounds(coordinates);
  const tileCount = 2 ** zoom;

  const minimumX = Math.max(
    0,
    Math.floor(longitudeToTileX(bounds.west, zoom)),
  );
  const maximumX = Math.min(
    tileCount - 1,
    Math.floor(longitudeToTileX(bounds.east, zoom)),
  );
  const minimumY = Math.max(
    0,
    Math.floor(latitudeToTileY(bounds.north, zoom)),
  );
  const maximumY = Math.min(
    tileCount - 1,
    Math.floor(latitudeToTileY(bounds.south, zoom)),
  );

  return {
    minimumX,
    maximumX,
    minimumY,
    maximumY,
  };
}

function getTileCount(tileRange: TileRange): number {
  return (
    (tileRange.maximumX - tileRange.minimumX + 1) *
    (tileRange.maximumY - tileRange.minimumY + 1)
  );
}

function chooseAnalysisZoom(
  coordinates: PolygonCoordinate[],
  availableLevels: number[],
): number {
  const sortedLevels = [...availableLevels].sort(
    (first, second) => second - first,
  );

  for (const level of sortedLevels) {
    const tileRange = getTileRange(coordinates, level);

    if (getTileCount(tileRange) <= MAX_ANALYSIS_TILES) {
      return level;
    }
  }

  return sortedLevels[sortedLevels.length - 1] ?? 0;
}

function isWebMercator(
  mapServerResponse: ArcGisMapServerResponse,
): boolean {
  const spatialReference =
    mapServerResponse.tileInfo?.spatialReference ??
    mapServerResponse.spatialReference;

  const wkid =
    spatialReference?.latestWkid ??
    spatialReference?.wkid;

  return (
    wkid === 3857 ||
    wkid === 102100 ||
    wkid === 102113
  );
}

function parseNumericLegendValue(
  label: string,
): number | null {
  const trimmedLabel = label.trim();

  if (!trimmedLabel) {
    return null;
  }

  const exactValue = Number(trimmedLabel);

  if (Number.isFinite(exactValue)) {
    return exactValue;
  }

  const rangeMatch = trimmedLabel.match(
    /(-?\d+(?:\.\d+)?)\s*(?:-|–|—|to)\s*(-?\d+(?:\.\d+)?)/i,
  );

  if (rangeMatch) {
    const minimum = Number(rangeMatch[1]);
    const maximum = Number(rangeMatch[2]);

    if (
      Number.isFinite(minimum) &&
      Number.isFinite(maximum)
    ) {
      return (minimum + maximum) / 2;
    }
  }

  const numericMatches = trimmedLabel.match(
    /-?\d+(?:\.\d+)?/g,
  );

  if (numericMatches?.length === 1) {
    const value = Number(numericMatches[0]);
    return Number.isFinite(value) ? value : null;
  }

  return null;
}

function hexToRgb(hexColor: string): RgbColor | null {
  const normalized = hexColor
    .trim()
    .replace(/^#/, "");

  const expanded =
    normalized.length === 3
      ? normalized
          .split("")
          .map((character) => character + character)
          .join("")
      : normalized;

  if (!/^[0-9a-f]{6}$/i.test(expanded)) {
    return null;
  }

  return {
    red: Number.parseInt(expanded.slice(0, 2), 16),
    green: Number.parseInt(expanded.slice(2, 4), 16),
    blue: Number.parseInt(expanded.slice(4, 6), 16),
  };
}

function getConfiguredCategoryValue(
  label: string,
  legendCategories: LegendCategory[],
): number | null {
  const normalizedLabel = label.trim().toLowerCase();

  const matchingCategory = legendCategories.find(
    (category) =>
      category.lcName.trim().toLowerCase() ===
        normalizedLabel ||
      category.lcValue.trim().toLowerCase() ===
        normalizedLabel,
  );

  if (!matchingCategory) {
    return null;
  }

  const exactValue = Number(matchingCategory.lcValue);

  if (Number.isFinite(exactValue)) {
    return exactValue;
  }

  if (
    Number.isFinite(matchingCategory.lcMin) &&
    Number.isFinite(matchingCategory.lcMax)
  ) {
    return (
      (matchingCategory.lcMin + matchingCategory.lcMax) /
      2
    );
  }

  return null;
}

function colorDistance(
  firstColor: RgbColor,
  secondColor: RgbColor,
): number {
  return Math.sqrt(
    (firstColor.red - secondColor.red) ** 2 +
      (firstColor.green - secondColor.green) ** 2 +
      (firstColor.blue - secondColor.blue) ** 2,
  );
}

async function getImageDataFromSource(
  source: string,
  signal?: AbortSignal,
): Promise<ImageData> {
  const response = await fetch(source, { signal });

  if (!response.ok) {
    throw new Error(
      `Unable to load ArcGIS image: ${response.status}`,
    );
  }

  const blob = await response.blob();
  const bitmap = await createImageBitmap(blob);

  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;

  const context = canvas.getContext("2d", {
    willReadFrequently: true,
  });

  if (!context) {
    bitmap.close();
    throw new Error("Unable to create image canvas.");
  }

  context.drawImage(bitmap, 0, 0);
  const imageData = context.getImageData(
    0,
    0,
    bitmap.width,
    bitmap.height,
  );

  bitmap.close();

  return imageData;
}

function getRepresentativeColor(
  imageData: ImageData,
): RgbColor | null {
  const centerX = Math.floor(imageData.width / 2);
  const centerY = Math.floor(imageData.height / 2);
  const centerIndex =
    (centerY * imageData.width + centerX) * 4;

  if (imageData.data[centerIndex + 3] >= 128) {
    return {
      red: imageData.data[centerIndex],
      green: imageData.data[centerIndex + 1],
      blue: imageData.data[centerIndex + 2],
    };
  }

  const colorCounts = new Map<
    string,
    {
      count: number;
      color: RgbColor;
    }
  >();

  for (
    let index = 0;
    index < imageData.data.length;
    index += 4
  ) {
    const alpha = imageData.data[index + 3];

    if (alpha < 128) {
      continue;
    }

    const color = {
      red: imageData.data[index],
      green: imageData.data[index + 1],
      blue: imageData.data[index + 2],
    };
    const key = `${color.red},${color.green},${color.blue}`;
    const current = colorCounts.get(key);

    colorCounts.set(key, {
      count: (current?.count ?? 0) + 1,
      color,
    });
  }

  let mostFrequent:
    | {
        count: number;
        color: RgbColor;
      }
    | undefined;

  for (const candidate of colorCounts.values()) {
    if (
      !mostFrequent ||
      candidate.count > mostFrequent.count
    ) {
      mostFrequent = candidate;
    }
  }

  return mostFrequent?.color ?? null;
}

function base64ImageToDataUrl(
  item: ArcGisLegendItem,
): string | null {
  if (!item.imageData) {
    return null;
  }

  return `data:${
    item.contentType || "image/png"
  };base64,${item.imageData}`;
}

async function buildAnalysisCategories(
  legendResponse: ArcGisLegendResponse,
  mapServerUrl: string,
  legendCategories: LegendCategory[],
  signal?: AbortSignal,
): Promise<AnalysisCategory[]> {
  const legendItems =
    legendResponse.layers?.flatMap(
      (layer) => layer.legend ?? [],
    ) ?? [];

  const categories = await Promise.all(
    legendItems.map(async (item) => {
      const label = item.label?.trim() ?? "";

      if (!label) {
        return null;
      }

      const dataUrl = base64ImageToDataUrl(item);
      const imageSource = dataUrl
        ? dataUrl
        : item.url
          ? `${mapServerUrl}/${item.url.replace(/^\/+/, "")}`
          : null;

      let color: RgbColor | null = null;

      if (imageSource) {
        const imageData = await getImageDataFromSource(
          imageSource,
          signal,
        );
        color = getRepresentativeColor(imageData);
      }

      if (!color) {
        const configuredCategory =
          legendCategories.find(
            (category) =>
              category.lcName
                .trim()
                .toLowerCase() ===
                label.toLowerCase() ||
              category.lcValue
                .trim()
                .toLowerCase() ===
                label.toLowerCase(),
          );

        color = configuredCategory
          ? hexToRgb(configuredCategory.lcColor)
          : null;
      }

      if (!color) {
        return null;
      }

      const numericValue =
        getConfiguredCategoryValue(
          label,
          legendCategories,
        ) ?? parseNumericLegendValue(label);

      return {
        label,
        color,
        numericValue,
      };
    }),
  );

  return categories.filter(
    (category): category is AnalysisCategory =>
      category !== null,
  );
}

function findClosestCategoryIndex(
  color: RgbColor,
  categories: AnalysisCategory[],
): number | null {
  let closestIndex: number | null = null;
  let closestDistance = Number.POSITIVE_INFINITY;

  categories.forEach((category, index) => {
    const distance = colorDistance(
      color,
      category.color,
    );

    if (distance < closestDistance) {
      closestDistance = distance;
      closestIndex = index;
    }
  });

  if (closestDistance > COLOR_DISTANCE_TOLERANCE) {
    return null;
  }

  return closestIndex;
}

function getPixelAreaSquareKilometers(
  globalPixelY: number,
  zoom: number,
  tileSize: number,
): number {
  const northLatitude = globalPixelYToLatitude(
    globalPixelY,
    zoom,
    tileSize,
  );
  const southLatitude = globalPixelYToLatitude(
    globalPixelY + 1,
    zoom,
    tileSize,
  );
  const worldPixelSize = tileSize * 2 ** zoom;
  const longitudeWidthRadians =
    toRadians(360 / worldPixelSize);

  const areaSquareMeters =
    EARTH_RADIUS_METERS *
    EARTH_RADIUS_METERS *
    longitudeWidthRadians *
    Math.abs(
      Math.sin(toRadians(northLatitude)) -
        Math.sin(toRadians(southLatitude)),
    );

  return (
    areaSquareMeters /
    SQUARE_METERS_PER_SQUARE_KILOMETER
  );
}

async function yieldToBrowser(): Promise<void> {
  await new Promise<void>((resolve) => {
    window.requestAnimationFrame(() => resolve());
  });
}

export async function analyzeArcGisWebLayer(
  source: MapDisplaySource,
  polygonCoordinates: PolygonCoordinate[],
  legendCategories: LegendCategory[],
  signal?: AbortSignal,
): Promise<WebLayerAnalysisResult> {
  const mapServerUrl = getArcGisMapServerUrl(source);

  if (!mapServerUrl) {
    throw new Error("Invalid ArcGIS web layer source.");
  }

  const [mapServerResponse, legendResponse] =
    await Promise.all([
      fetch(`${mapServerUrl}?f=pjson`, { signal }).then(
        async (response) => {
          if (!response.ok) {
            throw new Error(
              `Unable to read ArcGIS service metadata: ${response.status}`,
            );
          }

          return (await response.json()) as ArcGisMapServerResponse;
        },
      ),
      fetch(`${mapServerUrl}/legend?f=pjson`, {
        signal,
      }).then(async (response) => {
        if (!response.ok) {
          throw new Error(
            `Unable to read ArcGIS legend: ${response.status}`,
          );
        }

        return (await response.json()) as ArcGisLegendResponse;
      }),
    ]);

  if (!isWebMercator(mapServerResponse)) {
    throw new Error(
      "Dynamic web-layer analysis currently requires a Web Mercator tile service.",
    );
  }

  const tileSize =
    mapServerResponse.tileInfo?.cols ??
    mapServerResponse.tileInfo?.rows ??
    256;

  const availableLevels =
    mapServerResponse.tileInfo?.lods
      ?.map((lod) => Number(lod.level))
      .filter(Number.isFinite) ?? [];

  if (availableLevels.length === 0) {
    throw new Error(
      "ArcGIS service does not expose cached tile levels.",
    );
  }

  const categories = await buildAnalysisCategories(
    legendResponse,
    mapServerUrl,
    legendCategories,
    signal,
  );

  if (categories.length === 0) {
    throw new Error(
      "ArcGIS service does not expose usable legend categories.",
    );
  }

  const analyzedZoom = chooseAnalysisZoom(
    polygonCoordinates,
    availableLevels,
  );
  const tileRange = getTileRange(
    polygonCoordinates,
    analyzedZoom,
  );

  const categoryAreas = categories.map(() => 0);
  let numericWeightedArea = 0;
  let numericArea = 0;

  for (
    let tileY = tileRange.minimumY;
    tileY <= tileRange.maximumY;
    tileY += 1
  ) {
    for (
      let tileX = tileRange.minimumX;
      tileX <= tileRange.maximumX;
      tileX += 1
    ) {
      signal?.throwIfAborted();

      const tileUrl =
        `${mapServerUrl}/tile/` +
        `${analyzedZoom}/${tileY}/${tileX}`;

      const imageData = await getImageDataFromSource(
        tileUrl,
        signal,
      );

      for (
        let pixelY = 0;
        pixelY < imageData.height;
        pixelY += 1
      ) {
        const globalPixelY =
          tileY * tileSize + pixelY;
        const latitude = globalPixelYToLatitude(
          globalPixelY + 0.5,
          analyzedZoom,
          tileSize,
        );
        const pixelAreaSquareKilometers =
          getPixelAreaSquareKilometers(
            globalPixelY,
            analyzedZoom,
            tileSize,
          );

        for (
          let pixelX = 0;
          pixelX < imageData.width;
          pixelX += 1
        ) {
          const globalPixelX =
            tileX * tileSize + pixelX;
          const longitude = globalPixelXToLongitude(
            globalPixelX + 0.5,
            analyzedZoom,
            tileSize,
          );

          if (
            !isPointInsidePolygon(
              longitude,
              latitude,
              polygonCoordinates,
            )
          ) {
            continue;
          }

          const imageIndex =
            (pixelY * imageData.width + pixelX) * 4;
          const alpha =
            imageData.data[imageIndex + 3];

          if (alpha < 128) {
            continue;
          }

          const categoryIndex =
            findClosestCategoryIndex(
              {
                red: imageData.data[imageIndex],
                green:
                  imageData.data[imageIndex + 1],
                blue:
                  imageData.data[imageIndex + 2],
              },
              categories,
            );

          if (categoryIndex === null) {
            continue;
          }

          categoryAreas[categoryIndex] +=
            pixelAreaSquareKilometers;

          const numericValue =
            categories[categoryIndex].numericValue;

          if (numericValue !== null) {
            numericWeightedArea +=
              numericValue *
              pixelAreaSquareKilometers;
            numericArea += pixelAreaSquareKilometers;
          }
        }
      }

      await yieldToBrowser();
    }
  }

  return {
    averageValue:
      numericArea > 0
        ? numericWeightedArea / numericArea
        : null,
    categoryAreas: categories.map(
      (category, index) => ({
        label: category.label,
        areaSquareKilometers:
          categoryAreas[index],
      }),
    ),
    analyzedZoom,
  };
}
