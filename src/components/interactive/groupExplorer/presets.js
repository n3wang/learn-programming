import {G1} from './g1Isometries';
import {G2} from './g2Groups';
import {G3} from './g3Subgroups';
import {G4} from './g4Actions';
import {G5} from './g5Presentations';
import {G6} from './g6Products';
import {G7} from './g7Finite';
import {G7B} from './g7Sphere';
import {G8} from './g8Abelian';
import {G9} from './g9Hyperbolic';
import {G10} from './g10Metric';

/** Presets for <GroupExplorer preset="…" />. Same shape as the ComplexExplorer presets. */
export const GROUP_PRESETS = {
  ...G1,
  ...G2,
  ...G3,
  ...G4,
  ...G5,
  ...G6,
  ...G7,
  ...G7B,
  ...G8,
  ...G9,
  ...G10,
};
