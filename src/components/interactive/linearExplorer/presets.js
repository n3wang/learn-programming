import {L1} from './l1Spaces';
import {L3} from './l3Maps';
import {L5} from './l5Eigen';
import {L6} from './l6Inner';
import {L8} from './l8Forms';

/** Presets for <LinearExplorer preset="…" />. Same shape as the ComplexExplorer presets. */
export const LINEAR_PRESETS = {
  ...L1,
  ...L3,
  ...L5,
  ...L6,
  ...L8,
};
