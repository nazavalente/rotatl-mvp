import { useEffect } from 'react';
import L from 'leaflet';
import { MapContainer, Polyline, Popup, TileLayer, Marker, useMap } from 'react-leaflet';
import { LocateFixed } from 'lucide-react';

function createIcon(type) {
  const isTerminal = type === 'terminal';
  return L.divIcon({
    className: '',
    html: `<div class="map-marker ${isTerminal ? 'terminal-marker' : ''}"><span>${isTerminal ? 'T' : ''}</span></div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
}

export default function MapView({ destinations, routes, terminals, selectedDestination, onGuide, t }) {
  const center = selectedDestination && isValidLatLng(selectedDestination.lat, selectedDestination.lng)
    ? [Number(selectedDestination.lat), Number(selectedDestination.lng)]
    : [-8.5569, 125.5603];

  return (
    <div className="relative h-[56dvh] min-h-[340px] overflow-hidden rounded-[1.25rem] border border-white/70 bg-white/90 p-1.5 shadow-sm ring-1 ring-slate-900/5 backdrop-blur sm:h-[68dvh] sm:min-h-[430px] sm:rounded-3xl sm:p-2 lg:h-[calc(100vh-13rem)] lg:min-h-[610px]">
      <MapContainer center={center} zoom={selectedDestination ? 13 : 11} scrollWheelZoom>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocateControl t={t} />
        <FlyToSelected destination={selectedDestination} />

        {routes.map((route) => {
          const path = normalizePath(route.path);
          if (path.length < 2) return null;

          return (
            <Polyline
              key={route.id}
              pathOptions={{
                color: route.color || '#0f766e',
                weight: 5,
                opacity: 0.78,
                dashArray: isSeaRoute(route) ? '10 10' : undefined,
                lineCap: 'round',
              }}
              positions={path}
            >
              <Popup>
                <div className="space-y-1 p-1">
                  <strong className="text-sm text-slate-900">{route.name}</strong>
                  <p className="text-xs text-primary font-bold">{String(route.mode || '').replaceAll('_', ' ')}</p>
                  <p className="text-xs font-semibold text-emerald-700">{route.fare}</p>
                  <p className="text-xs text-slate-500">{route.notes}</p>
                </div>
              </Popup>
            </Polyline>
          );
        })}

        {destinations.map((destination) => {
          if (!isValidLatLng(destination.lat, destination.lng)) return null;

          return (
            <Marker
              key={destination.id}
              position={[Number(destination.lat), Number(destination.lng)]}
              icon={createIcon('destination')}
            >
              <Popup>
                <div className="space-y-2 p-1 min-w-[180px]">
                  <strong className="text-sm font-bold text-slate-950 block">{destination.name}</strong>
                  <div className="flex flex-wrap gap-1 text-[10px]">
                    <span className="rounded-full bg-red-100 px-2 py-0.5 font-bold text-red-800">{destination.category}</span>
                    {destination.entryFee && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-bold text-emerald-800">{destination.entryFee}</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 leading-4">{destination.summary || destination.transportNote}</p>
                  {onGuide && (
                    <button
                      onClick={() => onGuide(destination)}
                      className="mt-1 w-full rounded-xl bg-primary px-3 py-1.5 text-xs font-bold text-white hover:bg-red-800 transition"
                    >
                      {t('guideMeThere')}
                    </button>
                  )}
                </div>
              </Popup>
            </Marker>
          );
        })}

        {terminals.map((terminal) => {
          if (!isValidLatLng(terminal.lat, terminal.lng)) return null;

          return (
            <Marker
              key={terminal.id}
              position={[Number(terminal.lat), Number(terminal.lng)]}
              icon={createIcon('terminal')}
            >
              <Popup>
                <div className="space-y-1">
                  <strong>{terminal.name}</strong>
                  <p>{terminal.type}</p>
                  <p>{terminal.summary}</p>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      <div className="pointer-events-none absolute bottom-3 left-3 z-[500] grid gap-1.5 rounded-2xl border border-white/70 bg-white/90 p-2 text-[11px] font-semibold text-slate-700 shadow-lg backdrop-blur sm:bottom-5 sm:left-5 sm:gap-2 sm:p-3 sm:text-xs">
        <LegendItem className="bg-primary" label={t('destinationLegend')} />
        <LegendItem className="border-4 border-secondary bg-slate-950" label={t('terminalLegend')} />
        <LegendItem className="h-1.5 rounded-full bg-blue-600" label={t('routeLegend')} />
        <LegendItem className="h-2 w-2 rounded-full bg-emerald-600" label={t('operatorVerified')} />
      </div>
    </div>
  );
}

// MapContainer only reads `center`/`zoom` on mount, so choosing another
// destination while the map is already open must move the map explicitly.
function FlyToSelected({ destination }) {
  const map = useMap();
  const hasTarget = Boolean(destination) && isValidLatLng(destination.lat, destination.lng);
  const lat = hasTarget ? Number(destination.lat) : null;
  const lng = hasTarget ? Number(destination.lng) : null;

  useEffect(() => {
    if (lat === null || lng === null) return;

    const center = map.getCenter();
    if (Math.abs(center.lat - lat) < 1e-6 && Math.abs(center.lng - lng) < 1e-6) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    map.flyTo([lat, lng], Math.max(map.getZoom(), 13), { animate: !reduceMotion, duration: 0.8 });
  }, [map, lat, lng]);

  return null;
}

function LocateControl({ t }) {
  const map = useMap();

  function handleLocate() {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition((position) => {
      map.flyTo([position.coords.latitude, position.coords.longitude], 14, { duration: 0.8 });
    });
  }

  return (
    <button
      type="button"
      onClick={handleLocate}
      className="absolute right-3 top-3 z-[500] grid h-11 w-11 place-items-center rounded-2xl bg-white text-primary shadow-lg ring-1 ring-slate-900/10 transition hover:bg-slate-50"
      aria-label={t('useMyLocation')}
      title={t('useMyLocation')}
    >
      <LocateFixed size={19} />
    </button>
  );
}

function LegendItem({ className, label }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`block h-3 w-3 rounded-full ${className}`} />
      <span>{label}</span>
    </div>
  );
}

function normalizePath(path) {
  if (!Array.isArray(path)) return [];

  return path
    .filter((point) => Array.isArray(point) && isValidLatLng(point[0], point[1]))
    .map((point) => [Number(point[0]), Number(point[1])]);
}

function isSeaRoute(route) {
  const mode = String(route.mode || route.type || '').toLowerCase();
  return mode.includes('ferry') || mode.includes('boat');
}

function isValidLatLng(lat, lng) {
  return Number.isFinite(Number(lat)) && Number.isFinite(Number(lng));
}
