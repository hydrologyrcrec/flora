import type { MapDisplaySource } from "@/types/main";
import type { PolygonCoordinate } from "@/stores/map-polygon-store";

import { getArcGisMapServerUrl } from "./arcgis-web-layer";
import { isPointInsidePolygon } from "./polygon-area";

const RADIUS = 6_371_008.8;
const MAX_LATITUDE = 85.05112878;
const MAX_TILES = 64;
// Cached map tiles are rendered pictures, so only reasonably close colors count.
const COLOR_TOLERANCE = 20;

type Bounds = { west: number; south: number; east: number; north: number };
type Color = [number, number, number];
export type EstimatedClass = {
  label: string;
  color: string;
  areaSquareKilometers: number;
};
export type LayerEstimate = {
  sourceId: string;
  areaSquareKilometers: number;
  classifiedAreaSquareKilometers: number;
  classes: EstimatedClass[];
  zoom: number;
};
export type OverlapEstimate = {
  zoom: number;
  cells: number[][];
  rowLabels: string[];
  columnLabels: string[];
  comparedAreaSquareKilometers: number;
  renderedSharedAreaSquareKilometers: number;
};

type Category = { label: string; color: Color; hex: string };
type Descriptor = {
  url: string;
  bounds: Bounds;
  levels: number[];
  tileSize: number;
  categories: Category[];
};

class MissingTileError extends Error {}

function latitudeToY(latitude: number, zoom: number): number {
  const radians =
    (Math.max(-MAX_LATITUDE, Math.min(MAX_LATITUDE, latitude)) * Math.PI) / 180;
  return ((1 - Math.asinh(Math.tan(radians)) / Math.PI) / 2) * 2 ** zoom;
}

function longitudeToX(longitude: number, zoom: number): number {
  return ((longitude + 180) / 360) * 2 ** zoom;
}

function pixelLatitude(y: number, zoom: number, size: number): number {
  return (
    (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / (size * 2 ** zoom)))) * 180) /
    Math.PI
  );
}

function pixelLongitude(x: number, zoom: number, size: number): number {
  return (x / (size * 2 ** zoom)) * 360 - 180;
}

function pixelArea(y: number, zoom: number, size: number): number {
  const north = (pixelLatitude(y, zoom, size) * Math.PI) / 180;
  const south = (pixelLatitude(y + 1, zoom, size) * Math.PI) / 180;
  return (
    (RADIUS ** 2 *
      ((2 * Math.PI) / (size * 2 ** zoom)) *
      Math.abs(Math.sin(north) - Math.sin(south))) /
    1_000_000
  );
}

function mercatorLongitude(x: number): number {
  return ((x / RADIUS) * 180) / Math.PI;
}

function mercatorLatitude(y: number): number {
  return ((2 * Math.atan(Math.exp(y / RADIUS)) - Math.PI / 2) * 180) / Math.PI;
}

function intersect(a: Bounds, b: Bounds): Bounds | null {
  const bounds = {
    west: Math.max(a.west, b.west),
    south: Math.max(a.south, b.south),
    east: Math.min(a.east, b.east),
    north: Math.min(a.north, b.north),
  };
  return bounds.west < bounds.east && bounds.south < bounds.north
    ? bounds
    : null;
}

function polygonBounds(polygon: PolygonCoordinate[]): Bounds {
  return {
    west: Math.min(...polygon.map((point) => point[0])),
    east: Math.max(...polygon.map((point) => point[0])),
    south: Math.min(...polygon.map((point) => point[1])),
    north: Math.max(...polygon.map((point) => point[1])),
  };
}

function tileRange(bounds: Bounds, zoom: number) {
  const max = 2 ** zoom - 1;
  return {
    minX: Math.max(0, Math.floor(longitudeToX(bounds.west, zoom))),
    maxX: Math.min(max, Math.floor(longitudeToX(bounds.east, zoom))),
    minY: Math.max(0, Math.floor(latitudeToY(bounds.north, zoom))),
    maxY: Math.min(max, Math.floor(latitudeToY(bounds.south, zoom))),
  };
}

function candidateZooms(bounds: Bounds, descriptors: Descriptor[]): number[] {
  const common = descriptors[0].levels.filter((level) =>
    descriptors.every((descriptor) => descriptor.levels.includes(level)),
  );
  const candidates = common
    .sort((a, b) => b - a)
    .filter((zoom) => {
      const range = tileRange(bounds, zoom);
      return (
        (range.maxX - range.minX + 1) * (range.maxY - range.minY + 1) <=
        MAX_TILES
      );
    });
  if (candidates.length === 0)
    throw new Error("No common tile level fits the analysis limit.");
  return candidates;
}

async function imageData(url: string, signal: AbortSignal): Promise<ImageData> {
  const response = await fetch(url, { signal });
  if (response.status === 404 || response.status === 204)
    throw new MissingTileError();
  if (!response.ok)
    throw new Error(`ArcGIS image request failed (${response.status}).`);
  const bitmap = await createImageBitmap(await response.blob());
  try {
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) throw new Error("Canvas is unavailable.");
    context.drawImage(bitmap, 0, 0);
    return context.getImageData(0, 0, bitmap.width, bitmap.height);
  } finally {
    bitmap.close();
  }
}

async function descriptor(
  source: MapDisplaySource,
  signal: AbortSignal,
): Promise<Descriptor> {
  const url = getArcGisMapServerUrl(source);
  if (!url) throw new Error("This layer has no ArcGIS service URL.");
  const [metadataResponse, legendResponse] = await Promise.all([
    fetch(`${url}?f=pjson`, { signal }),
    source.dsCategroical ? fetch(`${url}/legend?f=pjson`, { signal }) : null,
  ]);
  if (!metadataResponse.ok || (legendResponse && !legendResponse.ok)) {
    throw new Error("ArcGIS service metadata is unavailable.");
  }
  const metadata = await metadataResponse.json();
  if (metadata.error)
    throw new Error(metadata.error.message || "ArcGIS service error.");
  const extent = metadata.fullExtent;
  const wkid =
    metadata.tileInfo?.spatialReference?.latestWkid ??
    metadata.tileInfo?.spatialReference?.wkid;
  if (
    !extent ||
    ![3857, 102100, 102113].includes(wkid) ||
    !metadata.tileInfo?.lods?.length
  ) {
    throw new Error("This service is not a cached Web Mercator tile layer.");
  }
  const bounds = {
    west: mercatorLongitude(extent.xmin),
    south: mercatorLatitude(extent.ymin),
    east: mercatorLongitude(extent.xmax),
    north: mercatorLatitude(extent.ymax),
  };
  const items: Array<{
    label: string;
    imageData?: string;
    contentType?: string;
  }> = legendResponse
    ? ((await legendResponse.json()).layers?.flatMap(
        (layer: { legend?: typeof items }) => layer.legend ?? [],
      ) ?? [])
    : [];
  const categories = (
    await Promise.all(
      items
        .filter(
          (item) =>
            item.label?.trim() &&
            !/^<all other values>$/i.test(item.label.trim()),
        )
        .map(async (item) => {
          if (!item.imageData) return null;
          const image = await imageData(
            `data:${item.contentType || "image/png"};base64,${item.imageData}`,
            signal,
          );
          const index =
            (Math.floor(image.height / 2) * image.width +
              Math.floor(image.width / 2)) *
            4;
          if (image.data[index + 3] < 128) return null;
          const color: Color = [
            image.data[index],
            image.data[index + 1],
            image.data[index + 2],
          ];
          const hex = `#${color.map((part) => part.toString(16).padStart(2, "0")).join("")}`;
          return { label: item.label.trim(), color, hex };
        }),
    )
  ).filter((value): value is Category => value !== null);
  if (source.dsCategroical && categories.length === 0) {
    throw new Error(
      "This categorical layer has no readable ArcGIS class symbols.",
    );
  }
  const minLOD = metadata.minLOD;
  const maxLOD = metadata.maxLOD;
  const levels = metadata.tileInfo.lods
    .map((lod: { level: number }) => lod.level)
    .filter(
      (level: number) =>
        Number.isFinite(level) &&
        (!Number.isInteger(minLOD) || minLOD < 0 || level >= minLOD) &&
        (!Number.isInteger(maxLOD) || maxLOD < 0 || level <= maxLOD),
    );
  if (levels.length === 0)
    throw new Error("This layer has no available cached tile levels.");

  return {
    url,
    bounds,
    categories,
    tileSize: metadata.tileInfo.cols ?? 256,
    levels,
  };
}

function classIndex(
  image: ImageData,
  offset: number,
  categories: Category[],
): number {
  if (image.data[offset + 3] < 128) return -1;
  let match = -1;
  let distance = COLOR_TOLERANCE ** 2;
  categories.forEach(({ color }, index) => {
    const next =
      (image.data[offset] - color[0]) ** 2 +
      (image.data[offset + 1] - color[1]) ** 2 +
      (image.data[offset + 2] - color[2]) ** 2;
    if (next < distance) {
      match = index;
      distance = next;
    }
  });
  return match;
}

function inside(
  lng: number,
  lat: number,
  bounds: Bounds,
  polygon: PolygonCoordinate[] | null,
): boolean {
  return (
    lng >= bounds.west &&
    lng <= bounds.east &&
    lat >= bounds.south &&
    lat <= bounds.north &&
    (!polygon || isPointInsidePolygon(lng, lat, polygon))
  );
}

// A bounded, coarse-scale estimate derived from rendered tiles, not source raster values.
export async function estimateLayer(
  source: MapDisplaySource,
  polygon: PolygonCoordinate[] | null,
  signal: AbortSignal,
): Promise<LayerEstimate> {
  const layer = await descriptor(source, signal);
  const bounds = polygon
    ? intersect(layer.bounds, polygonBounds(polygon))
    : layer.bounds;
  if (!bounds)
    throw new Error("The selection is outside this layer's coverage.");

  let sawUnmatchedPixels = false;
  for (const zoom of candidateZooms(bounds, [layer])) {
    const range = tileRange(bounds, zoom);
    const areas = layer.categories.map(() => 0);
    let total = 0;

    for (let y = range.minY; y <= range.maxY; y++) {
      for (let x = range.minX; x <= range.maxX; x++) {
        signal.throwIfAborted();
        let tile: ImageData;
        try {
          tile = await imageData(`${layer.url}/tile/${zoom}/${y}/${x}`, signal);
        } catch (error) {
          if (signal.aborted) throw error;
          if (error instanceof MissingTileError) continue;
          throw error;
        }
        for (let py = 0; py < tile.height; py++) {
          const globalY = y * layer.tileSize + py;
          const lat = pixelLatitude(globalY + 0.5, zoom, layer.tileSize);
          if (lat < bounds.south || lat > bounds.north) continue;
          const area = pixelArea(globalY, zoom, layer.tileSize);
          for (let px = 0; px < tile.width; px++) {
            const lng = pixelLongitude(
              x * layer.tileSize + px + 0.5,
              zoom,
              layer.tileSize,
            );
            if (!inside(lng, lat, bounds, polygon)) continue;
            const offset = (py * tile.width + px) * 4;
            if (tile.data[offset + 3] < 128) continue;
            total += area;
            if (source.dsCategroical) {
              const index = classIndex(tile, offset, layer.categories);
              if (index >= 0) areas[index] += area;
            }
          }
        }
        await new Promise<void>((resolve) =>
          requestAnimationFrame(() => resolve()),
        );
      }
    }

    const classified = areas.reduce((sum, value) => sum + value, 0);
    if (total > 0 && (!source.dsCategroical || classified > 0)) {
      return {
        sourceId: source.dsId,
        zoom,
        areaSquareKilometers: total,
        classifiedAreaSquareKilometers: source.dsCategroical
          ? classified
          : total,
        classes: layer.categories.map(({ label, hex }, index) => ({
          label,
          color: hex,
          areaSquareKilometers: areas[index],
        })),
      };
    }
    sawUnmatchedPixels ||= total > 0;
  }

  throw new Error(
    sawUnmatchedPixels
      ? "The rendered pixels do not match the published class colors."
      : "No cached layer pixels were found in this area at the available tile levels.",
  );
}

export async function estimateOverlap(
  row: MapDisplaySource,
  column: MapDisplaySource,
  filters: { source: MapDisplaySource; label: string }[],
  polygon: PolygonCoordinate[] | null,
  signal: AbortSignal,
): Promise<OverlapEstimate> {
  const sources = [row, column, ...filters.map((filter) => filter.source)];
  const layers = await Promise.all(
    sources.map((source) => descriptor(source, signal)),
  );
  let bounds: Bounds | null = layers[0].bounds;
  for (const layer of layers.slice(1))
    bounds = bounds && intersect(bounds, layer.bounds);
  if (polygon) bounds = bounds && intersect(bounds, polygonBounds(polygon));
  const cells = layers[0].categories.map(() =>
    layers[1].categories.map(() => 0),
  );
  const empty = {
    zoom: 0,
    cells,
    rowLabels: layers[0].categories.map((c) => c.label),
    columnLabels: layers[1].categories.map((c) => c.label),
    comparedAreaSquareKilometers: 0,
    renderedSharedAreaSquareKilometers: 0,
  };
  if (!bounds) return empty;
  const filterIndices = filters.map((filter, index) =>
    layers[index + 2].categories.findIndex(
      (category) => category.label === filter.label,
    ),
  );
  if (filterIndices.some((index) => index < 0))
    throw new Error("A selected class is missing from its layer legend.");

  let sawOpaqueTiles = false;
  for (const zoom of candidateZooms(bounds, layers)) {
    const range = tileRange(bounds, zoom);
    const cells = layers[0].categories.map(() =>
      layers[1].categories.map(() => 0),
    );
    const coverageByLayer = layers.map(() => false);
    let total = 0;
    let renderedTotal = 0;

    for (let y = range.minY; y <= range.maxY; y++) {
      for (let x = range.minX; x <= range.maxX; x++) {
        signal.throwIfAborted();
        let images: ImageData[];
        try {
          images = await Promise.all(
            layers.map((layer) =>
              imageData(`${layer.url}/tile/${zoom}/${y}/${x}`, signal),
            ),
          );
        } catch (error) {
          if (signal.aborted) throw error;
          if (error instanceof MissingTileError) continue;
          throw error;
        }
        const size = layers[0].tileSize;
        for (let py = 0; py < images[0].height; py++) {
          const globalY = y * size + py;
          const lat = pixelLatitude(globalY + 0.5, zoom, size);
          if (lat < bounds.south || lat > bounds.north) continue;
          const area = pixelArea(globalY, zoom, size);
          for (let px = 0; px < images[0].width; px++) {
            const lng = pixelLongitude(x * size + px + 0.5, zoom, size);
            if (!inside(lng, lat, bounds, polygon)) continue;
            const offset = (py * images[0].width + px) * 4;
            let allOpaque = true;
            for (let index = 0; index < images.length; index++) {
              const opaque = images[index].data[offset + 3] >= 128;
              if (opaque) coverageByLayer[index] = true;
              else allOpaque = false;
            }
            if (!allOpaque) continue;
            if (
              filters.some(
                (_, index) =>
                  classIndex(
                    images[index + 2],
                    offset,
                    layers[index + 2].categories,
                  ) !== filterIndices[index],
              )
            )
              continue;
            renderedTotal += area;
            const r = classIndex(images[0], offset, layers[0].categories);
            const c = classIndex(images[1], offset, layers[1].categories);
            if (r < 0 || c < 0) continue;
            cells[r][c] += area;
            total += area;
          }
        }
        await new Promise<void>((resolve) =>
          requestAnimationFrame(() => resolve()),
        );
      }
    }

    sawOpaqueTiles ||= coverageByLayer.some(Boolean);
    if (total > 0 || (coverageByLayer.every(Boolean) && renderedTotal === 0)) {
      return {
        ...empty,
        zoom,
        comparedAreaSquareKilometers: total,
        renderedSharedAreaSquareKilometers: renderedTotal,
        cells,
      };
    }
  }

  throw new Error(
    sawOpaqueTiles
      ? "The rendered overlap could not be matched to the published class colors."
      : "No cached layer pixels were found in this area at the shared tile levels.",
  );
}
