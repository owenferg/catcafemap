import mapboxgl from "mapbox-gl";
import type { CatCafeFeature } from "./types";
import { cafeCoordinates } from "./types";

export function createMap(token: string): mapboxgl.Map {
  mapboxgl.accessToken = token;

  const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/standard",
    center: [-98, 45],
    zoom: 3,
    config: {
      basemap: {
        theme: "faded",
        lightPreset: "day",
        colorLand: "#ffffff",
        colorWater: "#f4cedf",
        colorGreenspace: "#f5f0f3",
        colorAdminBoundaries: "#8f4c6c",
        colorMotorways: "#eabbd0",
        colorTrunks: "#f3d4e2",
        colorRoads: "#ffffff",
        colorPlaceLabels: "#5a4952",
        showPointOfInterestLabels: false,
        show3dObjects: false,
      },
    },
  });

  map.addControl(new mapboxgl.NavigationControl(), "top-left");
  return map;
}

export function fitMapToCafes(map: mapboxgl.Map, cafes: CatCafeFeature[]): void {
  const bounds = new mapboxgl.LngLatBounds();
  for (const cafe of cafes) {
    bounds.extend(cafeCoordinates(cafe));
  }
  map.fitBounds(bounds, { padding: 48, maxZoom: 10 });
}

export function flyToCafe(map: mapboxgl.Map, cafe: CatCafeFeature): void {
  map.flyTo({ center: cafeCoordinates(cafe), zoom: Math.max(map.getZoom(), 12) });
}
