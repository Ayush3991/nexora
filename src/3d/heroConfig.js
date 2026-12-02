/**
 * Hero 3D configuration.
 *
 * Replacing the Blender asset:
 *   1. Export your new scene to public/models/nexora-hero.glb (or change MODEL_URL).
 *   2. Name top-level groups "Grp_<Name>" so they float independently.
 *   3. Name materials "NX_<Role>" to have them re-skinned with the brand palette
 *      below, and "NX_Screen_<Name>" for surfaces that show live UI
 *      (see src/3d/screens/). Unknown materials are left exactly as exported.
 */

export const MODEL_URL = '/models/nexora-hero.glb'

/** Groups hidden on small screens to keep the scene light and readable. */
export const MOBILE_HIDDEN_GROUPS = ['Grp_Tablet', 'Grp_Nodes', 'Grp_Chat']

/** Groups that react to hover (lift toward the viewer). */
export const INTERACTIVE_GROUPS = ['Grp_Laptop', 'Grp_Phone', 'Grp_Tablet', 'Grp_Tent', 'Grp_Chat', 'Grp_Toast']

/** Per-group idle motion: amplitude (units), speed and phase. */
export const FLOAT = {
  Grp_Laptop: { amp: 0.05, speed: 0.5, phase: 0 },
  Grp_Phone: { amp: 0.09, speed: 0.7, phase: 1.2 },
  Grp_Tablet: { amp: 0.07, speed: 0.5, phase: 2.4 },
  Grp_Tent: { amp: 0.06, speed: 0.8, phase: 3.1 },
  Grp_Chat: { amp: 0.1, speed: 0.85, phase: 0.6 },
  Grp_Toast: { amp: 0.08, speed: 0.75, phase: 4.2 },
  Grp_Nodes: { amp: 0.04, speed: 0.3, phase: 1.8 },
}

/** Ring orbit: tilt in radians + spin speed. */
export const RING = { tiltX: 0.42, tiltZ: -0.2, spin: 0.07 }

/** Brand palette applied to NX_ materials (see HeroModel.jsx). */
export const PALETTE = {
  accent: '#ff6a3d',
  metal: '#b9bdc4',
  surface: '#1b1d22',
  bezel: '#050506',
  keys: '#121417',
  ui: '#3b4048',
  paper: '#e9e6df',
  line: '#4d525a',
  glass: '#cfd8e3',
}
