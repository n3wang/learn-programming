import React from 'react';
import CEBlock from '@site/src/components/interactive/shell/CEBlock';
import Explorer from './complexExplorer/Explorer';
import {getComplexPreset} from './complexExplorer/presets';

/**
 * Interactive complex-plane figure: one or more planes driven by sliders,
 * each of which can be animated. Presets live in complexExplorer/.
 */
export default function ComplexExplorer({preset: id}) {
  const preset = getComplexPreset(id);
  if (!preset) {
    return <CEBlock title="Complex explorer" subtitle={`Unknown preset: ${id}`} />;
  }
  return <Explorer key={id} preset={preset} />;
}
