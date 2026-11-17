export type GeocodeResult = Readonly<{
  lat: number;
  lng: number;
  label: string;
  boundingBox?: number[];
}>;

export type LocationSelectionHandler = (result: GeocodeResult) => void;

export type AddressSearchBarProps = Readonly<{
  onLocationSelected: LocationSelectionHandler;
}>;

export type AddressSearchResultsProps = Readonly<{
  id: string;
  results: readonly GeocodeResult[];
  onSelect: LocationSelectionHandler;
}>;
