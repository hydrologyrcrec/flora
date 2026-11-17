import { NextRequest, NextResponse } from "next/server";

const MINIMUM_QUERY_LENGTH = 3;
const MAXIMUM_QUERY_LENGTH = 256;
const FLORIDA_VIEWBOX = "-87.8,32.1,-79.8,24.2";
const DEFAULT_NOMINATIM_URL = "https://nominatim.openstreetmap.org/";
const NOMINATIM_REQUEST_INTERVAL_MS = 1100;

let nextNominatimRequestAt = 0;
let nominatimQueue: Promise<unknown> = Promise.resolve();

type NominatimResult = {
  lat: string;
  lon: string;
  display_name: string;
  boundingbox?: [string, string, string, string];
};

function getNominatimSearchUrl() {
  const baseUrl =
    process.env.NOMINATIM_BASE_URL?.trim() || DEFAULT_NOMINATIM_URL;

  return new URL("search", baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`);
}

function fetchFromNominatim(url: URL, userAgent: string) {
  const request = nominatimQueue.then(async () => {
    const delay = Math.max(0, nextNominatimRequestAt - Date.now());

    if (delay > 0) {
      await new Promise((resolve) => setTimeout(resolve, delay));
    }

    nextNominatimRequestAt = Date.now() + NOMINATIM_REQUEST_INTERVAL_MS;

    return fetch(url, {
      headers: {
        Accept: "application/json",
        "Accept-Language": "en",
        "User-Agent": userAgent,
      },
      next: {
        revalidate: 86400,
      },
    });
  });

  nominatimQueue = request.then(
    () => undefined,
    () => undefined,
  );

  return request;
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim();

  if (!query || query.length < MINIMUM_QUERY_LENGTH) {
    return NextResponse.json(
      { error: `Enter at least ${MINIMUM_QUERY_LENGTH} characters.` },
      { status: 400 },
    );
  }

  if (query.length > MAXIMUM_QUERY_LENGTH || query.includes(";")) {
    return NextResponse.json(
      { error: "Enter a shorter valid address." },
      { status: 400 },
    );
  }

  const userAgent = process.env.NOMINATIM_USER_AGENT?.trim();

  if (!userAgent) {
    console.error("NOMINATIM_USER_AGENT is not configured.");

    return NextResponse.json(
      { error: "Address search is not configured." },
      { status: 503 },
    );
  }

  const url = getNominatimSearchUrl();
  url.searchParams.set("q", query);
  url.searchParams.set("format", "jsonv2");
  url.searchParams.set("limit", "5");
  url.searchParams.set("addressdetails", "1");
  url.searchParams.set("countrycodes", "us");
  url.searchParams.set("viewbox", FLORIDA_VIEWBOX);
  url.searchParams.set("bounded", "1");

  try {
    const response = await fetchFromNominatim(url, userAgent);

    if (!response.ok) {
      throw new Error(`Geocoder returned ${response.status}.`);
    }

    const data = (await response.json()) as NominatimResult[];

    return NextResponse.json(
      data.map((item) => ({
        lat: Number(item.lat),
        lng: Number(item.lon),
        label: item.display_name,
        boundingBox: item.boundingbox?.map(Number),
      })),
    );
  } catch (error) {
    console.error("Address lookup failed", error);

    return NextResponse.json(
      { error: "Address search is unavailable." },
      { status: 502 },
    );
  }
}
