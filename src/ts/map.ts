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

  map.on("style.load", () => {
    map.addSource("country-borders", {
      type: "vector",
      url: "mapbox://mapbox.mapbox-streets-v8",
    });

    map.addLayer({
      id: "country-boundaries",
      type: "line",
      slot: "middle",
      source: "country-borders",
      "source-layer": "admin",
      filter: [
        "all",
        ["==", ["get", "admin_level"], 0],
        ["==", ["get", "maritime"], "false"],
        ["==", ["get", "disputed"], "false"],
        ["match", ["get", "worldview"], ["all", "US"], true, false],
      ],
      layout: {
        "line-join": "round",
        "line-cap": "round",
      },
      paint: {
        "line-color": "#a8748c",
        "line-width": ["interpolate", ["linear"], ["zoom"], 2, 1.8, 5, 2.6, 10, 3.6],
        "line-opacity": 0.9,
      },
    });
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
