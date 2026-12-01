import { useEffect, useMemo, useRef } from "react";
import L from "leaflet";
import { MapContainer, Marker, Polyline, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import type { HeritageItem } from "@/lib/heritage";

const SURAKARTA_CENTER: [number, number] = [-7.5642, 110.824];

function createMinimalGoldMarkerIcon(item: HeritageItem, isSelected: boolean): L.DivIcon {
  const container = document.createElement("div");
  container.className = `svara-pin-marker${isSelected ? " is-selected" : ""}`;
  container.setAttribute("role", "button");
  container.setAttribute("aria-label", item.name);

  const halo = document.createElement("span");
  halo.className = "svara-pin-halo";

  const dot = document.createElement("span");
  dot.className = "svara-pin-dot";

  const label = document.createElement("span");
  label.className = "svara-pin-label";
  label.textContent = item.name;

  container.appendChild(halo);
  container.appendChild(dot);
  container.appendChild(label);

  return L.divIcon({
    html: container,
    className: "svara-div-icon-wrapper",
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
}

function MapViewportController({
  items,
  selected,
}: {
  items: HeritageItem[];
  selected: HeritageItem | null;
}) {
  const map = useMap();
  const isFirstRender = useRef(true);

  useEffect(() => {
    const container = map.getContainer();
    if (typeof ResizeObserver === "undefined") return undefined;

    const observer = new ResizeObserver(() => {
      map.invalidateSize();
    });
    observer.observe(container);

    return () => observer.disconnect();
  }, [map]);

  useEffect(() => {
    map.invalidateSize();

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (selected) {
      map.flyTo([selected.lat, selected.lng], Math.max(map.getZoom(), 14), {
        duration: 0.65,
      });
      return;
    }

    if (items.length > 0) {
      const bounds = items.map((item) => [item.lat, item.lng] as [number, number]);
      map.fitBounds(bounds, { padding: [44, 44], maxZoom: 14 });
    }
  }, [items, map, selected]);

  return null;
}

export default function SurakartaMap({
  items,
  selected,
  onSelect,
}: {
  items: HeritageItem[];
  selected: HeritageItem | null;
  onSelect: (item: HeritageItem) => void;
}) {
  const initialCenterRef = useRef<[number, number]>(
    selected ? [selected.lat, selected.lng] : SURAKARTA_CENTER,
  );
  const initialZoomRef = useRef<number>(selected ? 14 : 13);

  const axisLines = useMemo(() => {
    if (!selected) return [];
    return items
      .filter((item) => item.id !== selected.id && item.category === selected.category)
      .map((related) => ({
        id: `${selected.id}-${related.id}`,
        positions: [
          [selected.lat, selected.lng] as [number, number],
          [related.lat, related.lng] as [number, number],
        ],
      }));
  }, [items, selected]);

  const markerIcons = useMemo(
    () =>
      items.map((item) => {
        const isSelected = selected?.id === item.id;
        return {
          item,
          isSelected,
          icon: createMinimalGoldMarkerIcon(item, isSelected),
        };
      }),
    [items, selected?.id],
  );

  return (
    <MapContainer
      center={initialCenterRef.current}
      zoom={initialZoomRef.current}
      scrollWheelZoom={false}
      className="svara-leaflet-map"
      aria-label="Peta interaktif destinasi Surakarta"
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        subdomains={["a", "b", "c"]}
        maxZoom={19}
      />
      <MapViewportController items={items} selected={selected} />
      {axisLines.map((line) => (
        <Polyline
          key={line.id}
          positions={line.positions}
          pathOptions={{
            color: "#CFA545",
            weight: 1.5,
            opacity: 0.34,
            dashArray: "5 7",
          }}
        />
      ))}
      {markerIcons.map(({ item, isSelected, icon }) => (
        <Marker
          key={`${item.id}-${isSelected ? "active" : "idle"}`}
          position={[item.lat, item.lng]}
          icon={icon}
          zIndexOffset={isSelected ? 500 : 0}
          eventHandlers={{
            click: () => onSelect(item),
          }}
        />
      ))}
    </MapContainer>
  );
}
