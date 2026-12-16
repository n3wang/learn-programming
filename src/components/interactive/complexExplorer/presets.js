import {CH1_ARITHMETIC} from './ch1Arithmetic';
import {CH1_GEOMETRY} from './ch1Geometry';
import {CH2_MAPPINGS} from './ch2Mappings';
import {CH2_SERIES} from './ch2Series';
import {CH2_MULTIFUNCTIONS} from './ch2Multifunctions';
import {CH3_INVERSION} from './ch3Inversion';
import {CH3_MOBIUS} from './ch3Mobius';
import {CH4_AMPLITWIST} from './ch4Amplitwist';
import {CH5_RULES, CH5_APPLICATIONS} from './ch5Differentiation';
import {CH6_SPHERICAL} from './ch6Spherical';
import {CH6_HYPERBOLIC} from './ch6Hyperbolic';
import {CH7_WINDING} from './ch7Winding';
import {CH8_INTEGRATION} from './ch8Integration';
import {CH9_CAUCHY} from './ch9Cauchy';
import {CH10_FIELDS} from './ch10Fields';
import {CH11_FLUX} from './ch11Flux';
import {CH12_HARMONIC} from './ch12Harmonic';

/**
 * Presets for <ComplexExplorer preset="…" />. Each has
 *   title, subtitle, formula ($…$ KaTeX), fig (book figure numbers), params,
 *   compute(values) → {panels, stats: [[label, value]], note}
 */
export const COMPLEX_PRESETS = {
  ...CH1_ARITHMETIC,
  ...CH1_GEOMETRY,
  ...CH2_MAPPINGS,
  ...CH2_SERIES,
  ...CH2_MULTIFUNCTIONS,
  ...CH3_INVERSION,
  ...CH3_MOBIUS,
  ...CH4_AMPLITWIST,
  ...CH5_RULES,
  ...CH5_APPLICATIONS,
  ...CH6_SPHERICAL,
  ...CH6_HYPERBOLIC,
  ...CH7_WINDING,
  ...CH8_INTEGRATION,
  ...CH9_CAUCHY,
  ...CH10_FIELDS,
  ...CH11_FLUX,
  ...CH12_HARMONIC,
};

export const getComplexPreset = (id) => COMPLEX_PRESETS[id] ?? null;
