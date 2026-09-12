import type { PolygonCoordinate } from "@/stores/map-polygon-store";

const EARTH_RADIUS_METERS = 6_371_008.8;
const SQUARE_METERS_PER_SQUARE_KILOMETER = 1_000_000;

function toRadians(value: number): number {
  return (value * Math.PI) / 180;
}

/*
 * Calculates geodesic polygon area on a spherical Earth using the
 * Chamberlain-Duquette method. Coordinates use GeoJSON order:
 * [longitude, latitude].
 */
export function calculatePolygonAreaSquareKilometers(
  coordinates: PolygonCoordinate[],
): number {
  if (coordinates.length < 3) {
    return 0;
  }

  let areaAccumulator = 0;

  for (let index = 0; index < coordinates.length; index += 1) {
    const current = coordinates[index];
    const next = coordinates[(index + 1) % coordinates.length];

    const currentLongitude = toRadians(current[0]);
    const currentLatitude = toRadians(current[1]);
    const nextLongitude = toRadians(next[0]);
    const nextLatitude = toRadians(next[1]);

    areaAccumulator +=
      (nextLongitude - currentLongitude) *
      (2 + Math.sin(currentLatitude) + Math.sin(nextLatitude));
  }

  const areaSquareMeters =
    Math.abs(areaAccumulator) *
    EARTH_RADIUS_METERS *
    EARTH_RADIUS_METERS /
    2;

  return areaSquareMeters / SQUARE_METERS_PER_SQUARE_KILOMETER;
}

export function isPointInsidePolygon(
  longitude: number,
  latitude: number,
  coordinates: PolygonCoordinate[],
): boolean {
  let isInside = false;

  for (
    let currentIndex = 0, previousIndex = coordinates.length - 1;
    currentIndex < coordinates.length;
    previousIndex = currentIndex, currentIndex += 1
  ) {
    const [currentLongitude, currentLatitude] =
      coordinates[currentIndex];
    const [previousLongitude, previousLatitude] =
      coordinates[previousIndex];

    const crossesLatitude =
      currentLatitude > latitude !== previousLatitude > latitude;

    if (!crossesLatitude) {
      continue;
    }

    const intersectionLongitude =
      ((previousLongitude - currentLongitude) *
        (latitude - currentLatitude)) /
        (previousLatitude - currentLatitude) +
      currentLongitude;

    if (longitude < intersectionLongitude) {
      isInside = !isInside;
    }
  }

  return isInside;
}
