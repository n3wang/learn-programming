import React from 'react';
import CEBlock from '@site/src/components/interactive/shell/CEBlock';
import Explorer from './complexExplorer/Explorer';
import {LINEAR_PRESETS} from './linearExplorer/presets';

/** Interactive linear-algebra figure. Same look and sliders as ComplexExplorer; presets live in linearExplorer/. */
export default function LinearExplorer({preset: id}) {
  const preset = LINEAR_PRESETS[id];
  if (!preset) {
    return <CEBlock title="Linear algebra explorer" subtitle={`Unknown preset: ${id}`} />;
  }
  return <Explorer key={id} preset={preset} book="linear" />;
}
