/** Hero tunables (the coordinator's knobs). */
export const TUNE = {
  nodes: 420,
  lowNodes: 220,
  semi: [2.25, 1.35, 0.85] as [number, number, number],
  glyphScale: 0.42,
  fov: 32,
  camZ: 9,
  camZStart: 12,
  lensZ: 1.7,
  /** Lens radius in world units at the reference 16:9 layout. */
  lensR: 0.98,
  /** Where the network centre sits, as a fraction of the visible width right of centre. */
  netShift: 0.19,
  parallax: 0.25,
  /** Pointer follow ellipse around home: right, left, vertical. */
  reach: [2.1, 1.45, 1.35] as [number, number, number],
  followSmooth: 0.25,
  parallaxSmooth: 0.6,
  maxTilt: (12 * Math.PI) / 180,
  hoverR: 0.5,
  dwell: 0.4,
  edgeOpacity: 0.3,
  solvedEdgeOpacity: 0.06,
  glyphLineWidth: 2.5,
  /** HDR multipliers so bloom catches them. */
  glyphNodeGain: 2.2,
  glyphLineGain: 1.7,
  activeGain: 2.6,
  /**
   * If the transparent canvas ever composites badly (dark box instead of the page gradient),
   * set this to true: the main pass then draws the same screen-space copy of the page gradient.
   */
  opaqueBackground: false,
  fboRes: 640,
  lowFboRes: 360,
};
