import React from 'react';
import CEBlock from '@site/src/components/interactive/shell/CEBlock';
import Explorer from './complexExplorer/Explorer';
import {ALGEBRA_PRESETS} from './algebraExplorer/presets';

/** Interactive abstract-algebra figure. Same look and sliders as ComplexExplorer; presets live in algebraExplorer/. */
export default function AlgebraExplorer({preset: id}) {
  const preset = ALGEBRA_PRESETS[id];
  if (!preset) {
    return <CEBlock title="Abstract algebra explorer" subtitle={`Unknown preset: ${id}`} />;
  }
  return <Explorer key={id} preset={preset} book="algebra" />;
}
