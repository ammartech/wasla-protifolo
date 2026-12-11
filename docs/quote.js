import { edges, nodes, places, tiers } from "./damietta.js";

function roadLength(a, b) {
  return Math.hypot(nodes[a][0] - nodes[b][0], nodes[a][1] - nodes[b][1]);
}

const roads = nodes.map(() => []);
for (const [a, b] of edges) {
  const weight = roadLength(a, b);
  roads[a].push({ node: b, weight });
  roads[b].push({ node: a, weight });
}

function findRoute(start, end) {
  const distances = nodes.map(() => Infinity);
  const previous = nodes.map(() => -1);
  const remaining = new Set(nodes.keys());
  distances[start] = 0;

  // The small graph lets Dijkstra select the next node with a linear scan.
  while (remaining.size) {
    let current = -1;
    for (const node of remaining) {
      if (current === -1 || distances[node] < distances[current]) current = node;
    }
    if (distances[current] === Infinity) return null;
    if (current === end) break;
    remaining.delete(current);

    for (const { node, weight } of roads[current]) {
      const distance = distances[current] + weight;
      if (distance < distances[node]) {
        distances[node] = distance;
        previous[node] = current;
      }
    }
  }

  const path = [];
  for (let node = end; node !== -1; node = previous[node]) path.push(nodes[node]);
  const pixels = distances[end];
  return {
    path: path.reverse(),
    meters: Math.round(pixels * 8 / 10) * 10,
    minutes: Math.max(3, Math.ceil(pixels * 8 / 340) + 2),
  };
}

export function quote(pickupId, destinationId, kind) {
  const pickup = places.find(place => place.id === pickupId);
  const destination = places.find(place => place.id === destinationId);
  if (!pickup || !destination || pickupId === destinationId) return null;

  const route = findRoute(pickup.node, destination.node);
  if (!route) return null;

  const offers = tiers.filter(tier => tier.kind === kind).map(tier => ({
    name: tier.name,
    seats: tier.seats,
    fare: tier.base + Math.ceil(route.meters * tier.perKm / 1000) + route.minutes * tier.perMinute,
  }));
  return { ...route, offers };
}
