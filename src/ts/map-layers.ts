import mapboxgl from "mapbox-gl";
import type { CatCafeFeature } from "./types";
import { cafeCoordinates, cafeKey } from "./types";

let selectedMarker: HTMLElement | undefined;

const SVG_NS = "http://www.w3.org/2000/svg";

// "Cat" (fill) icon from Phosphor Icons, MIT License, https://phosphoricons.com
const CAT_ICON_PATH =
  "M222.83,33.54a16,16,0,0,0-18.14,3.15c-.14.14-.26.27-.38.41L187.05,57A111.28,111.28,0,0,0,69,57L51.69,37.1c-.12-.14-.24-.27-.38-.41a16,16,0,0,0-18.14-3.15A16.4,16.4,0,0,0,24,48.46V136c0,49,40.06,89.63,91.56,95.32a4,4,0,0,0,4.44-4v-32l-13.42-13.43a8.22,8.22,0,0,1-.41-11.37,8,8,0,0,1,11.49-.18L128,180.68l10.34-10.35a8,8,0,0,1,11.49.18,8.22,8.22,0,0,1-.41,11.37L136,195.31v32a4,4,0,0,0,4.44,4C191.94,225.62,232,185,232,136V48.46A16.4,16.4,0,0,0,222.83,33.54ZM84,152a12,12,0,1,1,12-12A12,12,0,0,1,84,152Zm20-64a8,8,0,1,1-16,0V69a8,8,0,0,1,16,0Zm32,0a8,8,0,1,1-16,0V64a8,8,0,0,1,16,0Zm16,0V69a8,8,0,0,1,16,0V88a8,8,0,1,1-16,0Zm20,64a12,12,0,1,1,12-12A12,12,0,0,1,172,152Z";

function createCatIcon(): SVGSVGElement {
  const icon = document.createElementNS(SVG_NS, "svg");
  icon.setAttribute("class", "map-marker-icon");
  icon.setAttribute("viewBox", "0 0 256 256");
  icon.setAttribute("aria-hidden", "true");
  icon.setAttribute("focusable", "false");

  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute("d", CAT_ICON_PATH);
  icon.append(path);
  return icon;
}

const catIconTemplate = createCatIcon();

export function addCafeMarkers(
  map: mapboxgl.Map,
  cafes: CatCafeFeature[],
  onSelect: (cafe: CatCafeFeature) => void,
): void {
  for (const cafe of cafes) {
    const markerElement = document.createElement("button");
    markerElement.className = "map-marker";
    markerElement.type = "button";
    markerElement.dataset.cafeId = cafeKey(cafe);
    markerElement.setAttribute("aria-label", cafe.properties.name || "Cat cafe");
    markerElement.append(catIconTemplate.cloneNode(true));
    markerElement.addEventListener("click", () => onSelect(cafe));

    new mapboxgl.Marker({ element: markerElement }).setLngLat(cafeCoordinates(cafe)).addTo(map);
  }
}

export function highlightCafeMarker(cafe: CatCafeFeature): void {
  selectedMarker?.classList.remove("selected");

  const marker = document.querySelector<HTMLElement>(
    `.map-marker[data-cafe-id="${CSS.escape(cafeKey(cafe))}"]`,
  );
  if (marker) {
    marker.classList.add("selected");
    selectedMarker = marker;
  }
}

export function clearCafeMarkerHighlight(): void {
  selectedMarker?.classList.remove("selected");
  selectedMarker = undefined;
}
