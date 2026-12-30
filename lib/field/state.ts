/**
 * What the page asks of the field. Components write here and the renderer
 * eases toward it on its next frame, so no React work happens per frame.
 */
export const fieldState = {
  /** Highlighted graph nodes, by id from data/graph.ts. */
  nodes: new Set<string>(),
  /** Emphasis on the passages around each topic (semantic search). */
  passages: false,
  /** Emphasis on every relationship (ontology query). */
  links: false,
  /** Holds the graph still while a topic is being read. */
  paused: false,
  /** Highlighted agent signal, or null for all five. */
  lane: null as number | null,
  offline: false,
};
