import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { t as require_leaflet_src } from "../_libs/leaflet.mjs";
import { a as useMap, i as MapContainer, n as Polyline, r as Marker, t as TileLayer } from "../_libs/react-leaflet.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/surakarta-map-CPdXyYU0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_leaflet_src = /* @__PURE__ */ __toESM(require_leaflet_src());
var SURAKARTA_CENTER = [-7.5642, 110.824];
function createMinimalGoldMarkerIcon(item, isSelected) {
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
	return import_leaflet_src.default.divIcon({
		html: container,
		className: "svara-div-icon-wrapper",
		iconSize: [24, 24],
		iconAnchor: [12, 12]
	});
}
function MapViewportController({ items, selected }) {
	const map = useMap();
	(0, import_react.useEffect)(() => {
		const container = map.getContainer();
		if (typeof ResizeObserver === "undefined") return void 0;
		const observer = new ResizeObserver(() => {
			map.invalidateSize();
		});
		observer.observe(container);
		return () => observer.disconnect();
	}, [map]);
	(0, import_react.useEffect)(() => {
		map.invalidateSize();
		if (selected) {
			map.flyTo([selected.lat, selected.lng], Math.max(map.getZoom(), 14), { duration: .65 });
			return;
		}
		if (items.length > 0) {
			const bounds = items.map((item) => [item.lat, item.lng]);
			map.fitBounds(bounds, {
				padding: [44, 44],
				maxZoom: 14
			});
		}
	}, [
		items,
		map,
		selected
	]);
	return null;
}
function SurakartaMap({ items, selected, onSelect, onTileError }) {
	const axisLines = (0, import_react.useMemo)(() => {
		if (!selected) return [];
		return items.filter((item) => item.id !== selected.id && item.category === selected.category).map((related) => ({
			id: `${selected.id}-${related.id}`,
			positions: [[selected.lat, selected.lng], [related.lat, related.lng]]
		}));
	}, [items, selected]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MapContainer, {
		center: SURAKARTA_CENTER,
		zoom: 13,
		scrollWheelZoom: false,
		className: "svara-leaflet-map",
		"aria-label": "Peta interaktif destinasi Surakarta",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TileLayer, {
				attribution: "© OpenStreetMap contributors",
				url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
				eventHandlers: { tileerror: () => onTileError() }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapViewportController, {
				items,
				selected
			}),
			axisLines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Polyline, {
				positions: line.positions,
				pathOptions: {
					color: "#CFA545",
					weight: 1.5,
					opacity: .34,
					dashArray: "5 7"
				}
			}, line.id)),
			items.map((item) => {
				const isSelected = selected?.id === item.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Marker, {
					position: [item.lat, item.lng],
					icon: createMinimalGoldMarkerIcon(item, isSelected),
					zIndexOffset: isSelected ? 500 : 0,
					eventHandlers: { click: () => onSelect(item) }
				}, `${item.id}-${isSelected ? "active" : "idle"}`);
			})
		]
	});
}
//#endregion
export { SurakartaMap as default };
