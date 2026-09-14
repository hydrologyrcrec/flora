import type { MapDisplaySource } from "@/types/main";

export function getArcGisMapServerUrl(
  source: MapDisplaySource,
): string | null {
  if (source.dsType !== "weblayer") {
    return null;
  }

  const baseUrl = source.dsUrl
    .trim()
    .replace(/\/+$/, "");

  const fileName = source.fileName.trim();

  if (!baseUrl || !fileName) {
    return null;
  }

  return `${baseUrl}/${encodeURIComponent(fileName)}/MapServer`;
}

export function getArcGisTileUrl(
  source: MapDisplaySource,
): string | null {
  const mapServerUrl = getArcGisMapServerUrl(source);

  if (!mapServerUrl) {
    return null;
  }

  return `${mapServerUrl}/tile/{z}/{y}/{x}`;
}

export function getArcGisLegendUrl(
  source: MapDisplaySource,
): string | null {
  const mapServerUrl = getArcGisMapServerUrl(source);

  if (!mapServerUrl) {
    return null;
  }

  return `${mapServerUrl}/legend?f=pjson`;
}
