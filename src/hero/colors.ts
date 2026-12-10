/** Track accents: Algorithms uses the brand Pomegranate, Python a cool cyan, SAT a warm gold. */
export const TRACK_COLORS = { algorithms: "#F24E6E", python: "#5EE6C1", sat: "#F2C14E" } as const;
export type TrackId = keyof typeof TRACK_COLORS;
