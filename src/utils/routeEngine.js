const TRANSFER_HUBS = [
  { name: 'ETO Tower / Colmera transfer', lat: -8.553805, lng: 125.570386, radiusKm: 0.18 },
  { name: 'Rotunda R. Abilio Monteiro', lat: -8.554401, lng: 125.569062, radiusKm: 0.12 },
  { name: 'Dili Convention Center', lat: -8.559816, lng: 125.578907, radiusKm: 0.15 },
  { name: 'Ponte Presidente BJ Habibie', lat: -8.548088, lng: 125.58936, radiusKm: 0.12 },
  { name: 'Timor Plaza Hotel & Apartments', lat: -8.5536, lng: 125.541721, radiusKm: 0.15 },
  { name: 'Hotel Timor', lat: -8.554298, lng: 125.573508, radiusKm: 0.12 },
  { name: 'Largo de Lecidere', lat: -8.549993, lng: 125.584743, radiusKm: 0.12 },
];

export function findRoutesToDestination(destinationId, routes) {
  return routes
    .filter((route) => route.connectedDestinationIds?.includes(destinationId))
    .sort((a, b) => getModePriority(a.mode) - getModePriority(b.mode));
}

export function getGuideOrigins(destination, destinations, routes) {
  if (!destination) return [];

  const destinationOrigins = destinations
    .filter((origin) => origin.id !== destination.id)
    .filter((origin) => origin.municipality === destination.municipality)
    .map((origin) => {
      const originRoutes = findMicroletRoutesToDestination(origin.id, routes);

      return {
        ...origin,
        originType: 'destination',
        routeIds: originRoutes.map((route) => route.id),
        routeNames: originRoutes.map((route) => route.name),
      };
    })
    .filter((origin) => origin.routeIds.length > 0);
  const pickupOrigins = getPickupPointOrigins(routes).filter(
    (origin) => normalizeStopName(origin.name) !== normalizeStopName(destination.name)
  );

  return [...destinationOrigins, ...pickupOrigins]
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getTransferGuide(origin, destination, routes, t = (key) => key) {
  if (!origin || !destination) return null;

  if (origin.id === destination.id) {
    return {
      type: 'same_place',
      routes: [],
      summary: t('guideAlreadyThere'),
      steps: [t('guideAlreadyThere')],
    };
  }

  const originRoutes = findMicroletRoutesFromOrigin(origin, routes);
  const destinationRoutes = findMicroletRoutesToDestination(destination.id, routes);
  const directRoute = originRoutes.find((originRoute) =>
    destinationRoutes.some((destinationRoute) => destinationRoute.id === originRoute.id)
  );

  if (directRoute) {
    const destinationStop = findDestinationStop(directRoute, destination);

    return {
      type: 'direct',
      routes: [directRoute],
      summary: t('guideDirectSummary').replace('{route}', directRoute.name),
      steps: [
        t('guideWalkToBoarding').replace('{origin}', origin.name),
        t('instructionTakeRoute').replace('{route}', directRoute.name),
        t('instructionGetOff').replace('{stop}', destinationStop?.name || destination.name),
        t('instructionContinueTo').replace('{destination}', destination.name),
        t('instructionEstimatedCost').replace('{cost}', directRoute.fare || t('verifyLocally')),
        t('instructionImportantNote').replace('{note}', directRoute.notes || t('verifyRouteBeforeDeparture')),
      ],
    };
  }

  const transfer = findBestTransfer(originRoutes, destinationRoutes, origin, destination);

  if (!transfer) {
    const routePlan = findBestRoutePlan(originRoutes, destinationRoutes, routes, origin, destination);

    if (!routePlan) {
      const hubTransfer = findHubTransferToFixedHubRoute(origin, destination, routes, originRoutes);
      return hubTransfer ? buildHubTransferGuide(hubTransfer, origin, destination, t) : null;
    }

    const planRoutes = routePlan.legs.map((leg) => leg.route);
    const destinationStop = findDestinationStop(planRoutes[planRoutes.length - 1], destination);
    const totalFare = combineFares(planRoutes) || t('verifyLocally');

    return {
      type: 'multi_transfer',
      routes: planRoutes,
      summary: t('guideMultiTransferSummary').replace('{routes}', planRoutes.map((route) => route.name).join(' → ')),
      steps: [
        t('guideWalkToBoarding').replace('{origin}', origin.name),
        ...routePlan.legs.flatMap((leg, index) => {
          const isLastLeg = index === routePlan.legs.length - 1;

          if (isLastLeg) {
            return [
              t(index === 0 ? 'instructionTakeRoute' : 'guideTransferToRoute').replace('{route}', leg.route.name),
              t('instructionGetOff').replace('{stop}', destinationStop?.name || destination.name),
            ];
          }

          return [
            t(index === 0 ? 'instructionTakeRoute' : 'guideTransferToRoute').replace('{route}', leg.route.name),
            t('instructionGetOff').replace('{stop}', leg.getOffStop.name),
          ];
        }),
        t('instructionContinueTo').replace('{destination}', destination.name),
        t('instructionEstimatedCost').replace('{cost}', totalFare),
        t('instructionImportantNote').replace('{note}', planRoutes[planRoutes.length - 1].notes || t('verifyRouteBeforeDeparture')),
      ],
    };
  }

  const destinationStop = findDestinationStop(transfer.destinationRoute, destination);
  const totalFare = combineFares([transfer.originRoute, transfer.destinationRoute]) || t('verifyLocally');

  return {
    type: 'transfer',
    routes: [transfer.originRoute, transfer.destinationRoute],
    summary: t('guideTransferSummary')
      .replace('{firstRoute}', transfer.originRoute.name)
      .replace('{transferStop}', transfer.stop.name)
      .replace('{secondRoute}', transfer.destinationRoute.name),
    steps: [
      t('guideWalkToBoarding').replace('{origin}', origin.name),
      t('instructionTakeRoute').replace('{route}', transfer.originRoute.name),
      t('instructionGetOff').replace('{stop}', transfer.stop.name),
      t('guideTransferToRoute').replace('{route}', transfer.destinationRoute.name),
      t('instructionGetOff').replace('{stop}', destinationStop?.name || destination.name),
      t('instructionContinueTo').replace('{destination}', destination.name),
      t('instructionEstimatedCost').replace('{cost}', totalFare),
      t('instructionImportantNote').replace('{note}', transfer.destinationRoute.notes || t('verifyRouteBeforeDeparture')),
    ],
  };
}

export function getRouteInstruction(destination, route, t = (key) => key) {
  if (!route) {
    return [
      t('instructionNoRoute'),
      t('instructionUseTownCenter'),
      t('instructionConsiderPrivate').replace('{destination}', destination.name),
      t('instructionEstimatedCost').replace('{cost}', destination.estimatedCost || t('verifyLocallyBeforeTravel')),
      t('instructionImportantNote').replace('{note}', destination.transportNote || t('routeDataUnavailable')),
    ];
  }

  const firstStop = route.stops?.[0]?.name || t('nearestTransportPoint');
  const lastStop = route.stops?.[route.stops.length - 1]?.name || destination.name;

  return [
    t('instructionStartFrom').replace('{stop}', firstStop),
    t('instructionTakeRoute').replace('{route}', route.name),
    t('instructionGetOff').replace('{stop}', lastStop),
    t('instructionContinueTo').replace('{destination}', destination.name),
    t('instructionEstimatedCost').replace('{cost}', route.fare || destination.estimatedCost || t('verifyLocally')),
    t('instructionImportantNote').replace('{note}', route.notes || destination.transportNote || t('verifyRouteBeforeDeparture')),
  ];
}

export function filterItems(items, keyword, keys) {
  const normalizedKeyword = keyword.trim().toLowerCase();
  if (!normalizedKeyword) return items;

  return items.filter((item) =>
    keys.some((key) => String(item[key] || '').toLowerCase().includes(normalizedKeyword))
  );
}

function getModePriority(mode = '') {
  if (mode.includes('microlet')) return 1;
  if (mode.includes('intercity')) return 2;
  if (mode.includes('ferry')) return 3;
  if (mode.includes('taxi')) return 4;
  return 5;
}

function findMicroletRoutesToDestination(destinationId, routes) {
  return findRoutesToDestination(destinationId, routes).filter((route) =>
    String(route.mode || route.type || '').toLowerCase().includes('microlet')
  );
}

function findMicroletRoutesFromOrigin(origin, routes) {
  if (origin?.routeIds?.length) {
    return routes
      .filter((route) => origin.routeIds.includes(route.id))
      .filter((route) => String(route.mode || route.type || '').toLowerCase().includes('microlet'))
      .sort((a, b) => getModePriority(a.mode) - getModePriority(b.mode));
  }

  return findMicroletRoutesToDestination(origin?.id, routes);
}

function getPickupPointOrigins(routes) {
  const pickups = new Map();

  routes
    .filter((route) => String(route.mode || route.type || '').toLowerCase().includes('microlet'))
    .forEach((route) => {
      (route.stops || []).forEach((stop) => {
        const key = `pickup:${normalizeStopName(stop.name)}`;
        const current = pickups.get(key) || {
          id: key,
          name: stop.name,
          lat: stop.lat,
          lng: stop.lng,
          municipality: 'Dili',
          originType: 'pickup',
          routeIds: [],
          routeNames: [],
        };

        if (!current.routeIds.includes(route.id)) {
          current.routeIds.push(route.id);
          current.routeNames.push(route.name);
        }

        pickups.set(key, current);
      });

      getTransferHubsForRoute(route).forEach((hub) => {
        const key = `pickup:${normalizeStopName(hub.name)}`;
        const current = pickups.get(key) || {
          id: key,
          name: hub.name,
          lat: hub.lat,
          lng: hub.lng,
          municipality: 'Dili',
          originType: 'transfer_hub',
          routeIds: [],
          routeNames: [],
        };

        if (!current.routeIds.includes(route.id)) {
          current.routeIds.push(route.id);
          current.routeNames.push(route.name);
        }

        pickups.set(key, current);
      });
    });

  return [...pickups.values()];
}

function findBestTransfer(originRoutes, destinationRoutes, origin, destination) {
  const transfers = [];

  for (const originRoute of originRoutes) {
    for (const destinationRoute of destinationRoutes) {
      const sharedStop = findSharedStop(originRoute, destinationRoute);
      const stop = sharedStop?.stop;
      if (stop) {
        transfers.push({ originRoute, destinationRoute, stop, sharedStop });
      }
    }
  }

  return transfers.sort((a, b) => {
    const first = transferScore(a, origin, destination) - transferScore(b, origin, destination);
    if (first !== 0) return first;
    return routeNumber(a.destinationRoute.name) - routeNumber(b.destinationRoute.name);
  })[0];
}

function findBestRoutePlan(originRoutes, destinationRoutes, routes, origin, destination) {
  const microletRoutes = routes.filter((route) =>
    String(route.mode || route.type || '').toLowerCase().includes('microlet')
  );
  const destinationRouteIds = new Set(destinationRoutes.map((route) => route.id));
  const plans = [];

  for (const originRoute of originRoutes) {
    const queue = [{ route: originRoute, legs: [{ route: originRoute }], visitedRouteIds: new Set([originRoute.id]) }];

    while (queue.length) {
      const current = queue.shift();

      if (destinationRouteIds.has(current.route.id)) {
        plans.push(current.legs);
        continue;
      }

      if (current.legs.length >= 3) continue;

      for (const nextRoute of microletRoutes) {
        if (current.visitedRouteIds.has(nextRoute.id)) continue;

        const sharedStop = findSharedStop(current.route, nextRoute);
        if (!sharedStop) continue;

        const legs = current.legs.map((leg, index) =>
          index === current.legs.length - 1 ? { ...leg, getOffStop: sharedStop.stop, sharedStop } : leg
        );
        const visitedRouteIds = new Set(current.visitedRouteIds);
        visitedRouteIds.add(nextRoute.id);

        queue.push({
          route: nextRoute,
          legs: [...legs, { route: nextRoute }],
          visitedRouteIds,
        });
      }
    }
  }

  return plans
    .map((legs) => ({ legs, score: routePlanScore(legs, origin, destination) }))
    .sort((a, b) => a.score - b.score)[0] || null;
}

function findSharedStop(firstRoute, secondRoute) {
  const sharedHub = findSharedTransferHub(firstRoute, secondRoute);

  if (sharedHub) {
    return {
      stop: sharedHub,
      firstIndex: nearestPathIndex(firstRoute, sharedHub),
      secondIndex: nearestPathIndex(secondRoute, sharedHub),
      isHub: true,
    };
  }

  const secondStops = new Map();

  (secondRoute.stops || []).forEach((stop, index) => {
    const key = normalizeStopName(stop.name);
    if (!secondStops.has(key)) {
      secondStops.set(key, { stop, index });
    }
  });

  const match = (firstRoute.stops || [])
    .map((stop, index) => {
      const secondMatch = secondStops.get(normalizeStopName(stop.name));
      return secondMatch ? { stop, firstIndex: index, secondIndex: secondMatch.index } : null;
    })
    .filter(Boolean)
    .sort((a, b) => {
      const preferred = preferredSharedStopName(firstRoute, secondRoute);
      const aPreferred = preferred && normalizeStopName(a.stop.name) === preferred ? -1 : 0;
      const bPreferred = preferred && normalizeStopName(b.stop.name) === preferred ? -1 : 0;

      return aPreferred - bPreferred || a.secondIndex - b.secondIndex || a.firstIndex - b.firstIndex;
    })[0];

  return match || null;
}

function findDestinationStop(route, destination) {
  const stops = route.stops || [];
  const exactStop = stops.find((stop) => normalizeStopName(stop.name).includes(normalizeStopName(destination.name)));

  if (exactStop) return exactStop;

  return stops
    .filter((stop) => Number.isFinite(Number(stop.lat)) && Number.isFinite(Number(stop.lng)))
    .sort((a, b) => distanceKm(destination, a) - distanceKm(destination, b))[0];
}

function combineFares(routes) {
  const fareAmounts = routes
    .map((route) => {
      const fareStr = String(route.fare || '');
      const matched = fareStr.match(/([\d.,]+)\s*USD/i)?.[1] || fareStr.match(/([\d.,]+)/)?.[1];
      if (!matched) return null;
      const normalized = matched.replace(',', '.');
      const num = parseFloat(normalized);
      return Number.isFinite(num) ? num : null;
    })
    .filter((amount) => amount !== null);

  if (fareAmounts.length !== routes.length) return '';

  const total = fareAmounts.reduce((sum, fare) => sum + fare, 0);
  return `${total.toFixed(2)} USD total`;
}

function normalizeStopName(name = '') {
  return String(name).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function routeNumber(name = '') {
  return Number(String(name).match(/\d+/)?.[0] || 999);
}

function preferredSharedStopName(firstRoute, secondRoute) {
  const firstNumber = routeNumber(firstRoute.name);
  const secondNumber = routeNumber(secondRoute.name);

  if (firstNumber === 5 && secondNumber === 10) {
    return normalizeStopName('ETO Tower / Colmera transfer');
  }

  if (firstNumber === 10 && secondNumber === 12) {
    return normalizeStopName('Ponte Presidente BJ Habibie');
  }

  return '';
}

function getTransferHubsForRoute(route) {
  return TRANSFER_HUBS.filter((hub) => routePassesNear(route, hub));
}

function findSharedTransferHub(firstRoute, secondRoute) {
  const firstHubs = getTransferHubsForRoute(firstRoute);
  const secondHubs = new Map(getTransferHubsForRoute(secondRoute).map((hub) => [normalizeStopName(hub.name), hub]));
  const sharedHubs = firstHubs.filter((hub) => secondHubs.has(normalizeStopName(hub.name)));
  const preferred = preferredSharedStopName(firstRoute, secondRoute);

  return sharedHubs.sort((a, b) => {
    const aPreferred = preferred && normalizeStopName(a.name) === preferred ? -1 : 0;
    const bPreferred = preferred && normalizeStopName(b.name) === preferred ? -1 : 0;

    return aPreferred - bPreferred || nearestPathIndex(secondRoute, a) - nearestPathIndex(secondRoute, b);
  })[0] || null;
}

function routePassesNear(route, point) {
  return (route.path || []).some(([lat, lng]) => distanceKm({ lat, lng }, point) <= (point.radiusKm || 0.12));
}

function nearestPathIndex(route, point) {
  const path = route.path || [];
  if (!path.length) return 999;

  return path
    .map(([lat, lng], index) => ({ index, distance: distanceKm({ lat, lng }, point) }))
    .sort((a, b) => a.distance - b.distance)[0]?.index || 999;
}

function transferScore(transfer, origin, destination) {
  const preferredFirstRoute = preferredFirstRouteNumber(origin, destination);
  const preferredBonus = routeNumber(transfer.originRoute.name) === preferredFirstRoute ? -100 : 0;

  return preferredBonus + transfer.sharedStop.secondIndex * 10 + routeNumber(transfer.originRoute.name);
}

function preferredFirstRouteNumber(origin, destination) {
  const destinationName = normalizeStopName(destination?.name);
  const originLng = Number(origin?.lng);
  const isEastBeachDestination = ['cristo rei', 'areia branca beach'].includes(destinationName);

  if (isEastBeachDestination && origin?.routeIds?.includes('dili_microlet_10')) {
    return 10;
  }

  if (isEastBeachDestination && Number.isFinite(originLng) && originLng < 125.55) {
    return 10;
  }

  return null;
}

function routePlanScore(legs, origin, destination) {
  const destinationName = normalizeStopName(destination?.name);
  const routeNumbers = legs.map((leg) => routeNumber(leg.route.name));
  const isEastBeachDestination = ['cristo rei', 'areia branca beach'].includes(destinationName);
  const hasRoute10BeforeLast = routeNumbers.slice(0, -1).includes(10);
  const preferredEastTransferBonus = isEastBeachDestination && hasRoute10BeforeLast ? -100 : 0;
  const transferPenalty = legs.length * 100;
  const stopOrderPenalty = legs.reduce((sum, leg) => sum + (leg.sharedStop?.secondIndex || 0), 0);

  return preferredEastTransferBonus + transferPenalty + stopOrderPenalty + routeNumbers.reduce((sum, number) => sum + number, 0);
}

function findHubTransferToFixedHubRoute(origin, destination, routes, originRoutes) {
  const destinationRoutesAll = findRoutesToDestination(destination.id, routes);
  const hubRoute = destinationRoutesAll.find((route) => {
    const mode = String(route.mode || route.type || '').toLowerCase();
    return (mode.includes('ferry') || mode.includes('intercity') || mode.includes('bus')) && route.startPoint;
  });

  if (!hubRoute) return null;

  const hub = hubRoute.startPoint;
  const originHasCoords = Number.isFinite(Number(origin.lat)) && Number.isFinite(Number(origin.lng));
  const originDistanceKm = originHasCoords ? distanceKm(origin, hub) : Number.POSITIVE_INFINITY;

  if (originDistanceKm <= 0.6) {
    return { route: hubRoute, hub, mode: 'walk_to_hub' };
  }

  let closest = null;

  for (const originRoute of originRoutes) {
    const nearestStop = (originRoute.stops || [])
      .filter((stop) => Number.isFinite(Number(stop.lat)) && Number.isFinite(Number(stop.lng)))
      .map((stop) => ({ stop, distance: distanceKm(stop, hub) }))
      .sort((a, b) => a.distance - b.distance)[0];

    if (nearestStop && (!closest || nearestStop.distance < closest.distance)) {
      closest = { originRoute, stop: nearestStop.stop, distance: nearestStop.distance };
    }
  }

  if (closest && closest.distance <= 1.5) {
    return {
      route: hubRoute,
      hub,
      mode: 'microlet_then_walk',
      originRoute: closest.originRoute,
      hubStop: closest.stop,
    };
  }

  return { route: hubRoute, hub, mode: 'taxi_to_hub' };
}

function buildHubTransferGuide(hubTransfer, origin, destination, t) {
  const { route, hub, mode, originRoute, hubStop } = hubTransfer;
  const destinationStop = findDestinationStop(route, destination);
  const fare = route.fare || t('verifyLocally');
  const routeNames = mode === 'microlet_then_walk' ? [originRoute.name, route.name] : [route.name];
  const steps = [];

  if (mode === 'microlet_then_walk') {
    steps.push(t('guideWalkToBoarding').replace('{origin}', origin.name));
    steps.push(t('instructionTakeRoute').replace('{route}', originRoute.name));
    steps.push(t('instructionGetOff').replace('{stop}', hubStop.name));
    steps.push(t('guideWalkToHub').replace('{origin}', hubStop.name).replace('{hub}', hub.name));
  } else {
    steps.push(t('guideWalkToHub').replace('{origin}', origin.name).replace('{hub}', hub.name));
  }

  steps.push(t('instructionTakeRoute').replace('{route}', route.name));
  steps.push(t('instructionGetOff').replace('{stop}', destinationStop?.name || destination.name));
  steps.push(t('instructionContinueTo').replace('{destination}', destination.name));
  steps.push(t('instructionEstimatedCost').replace('{cost}', fare));
  steps.push(t('instructionImportantNote').replace('{note}', route.notes || t('verifyRouteBeforeDeparture')));

  return {
    type: 'hub_transfer',
    routes: mode === 'microlet_then_walk' ? [originRoute, route] : [route],
    summary: t('guideMultiTransferSummary').replace('{routes}', routeNames.join(' → ')),
    steps,
  };
}

function distanceKm(first, second) {
  const lat1 = Number(first.lat);
  const lng1 = Number(first.lng);
  const lat2 = Number(second.lat);
  const lng2 = Number(second.lng);

  if (![lat1, lng1, lat2, lng2].every(Number.isFinite)) return Number.POSITIVE_INFINITY;

  const earthRadiusKm = 6371;
  const toRadians = (value) => (value * Math.PI) / 180;
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLng / 2) ** 2;

  return 2 * earthRadiusKm * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
