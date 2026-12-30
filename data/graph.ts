import { ragConcepts } from "./diagrams";

/** Where each topic of the knowledge graph sits in space: x, y, z, radius. */
const places: Record<string, [number, number, number, number]> = {
  core: [0, 0, 0, 0.36],
  reg: [-0.95, 0.55, 0.4, 0.2],
  exam: [0.02, 1.02, -0.3, 0.17],
  policy: [1.0, 0.45, 0.45, 0.2],
  gpa: [1.2, -0.42, -0.4, 0.17],
  well: [-0.85, -0.6, 0.5, 0.2],
  career: [0.28, -1.02, 0.35, 0.18],
  faculty: [-1.5, 0.02, -0.35, 0.13],
  cite: [0.95, 1.12, -0.6, 0.15],
  sensitive: [-1.3, -1.08, -0.2, 0.13],
};

export const graphNodes = ragConcepts.nodes.map((node) => ({
  id: node.id,
  label: node.label,
  text: node.text,
  at: places[node.id] ?? places.core,
}));
export const graphEdges = ragConcepts.edges.map(([from, to]) => [
  graphNodes.findIndex((n) => n.id === from),
  graphNodes.findIndex((n) => n.id === to),
]);
