import React from 'react';
import CEBlock from '@site/src/components/interactive/shell/CEBlock';
import Explorer from './complexExplorer/Explorer';
import {GROUP_PRESETS} from './groupExplorer/presets';

/** Interactive group-theory figure. Same look and sliders as ComplexExplorer; presets live in groupExplorer/. */
export default function GroupExplorer({preset: id}) {
  const preset = GROUP_PRESETS[id];
  if (!preset) {
    return <CEBlock title="Group explorer" subtitle={`Unknown preset: ${id}`} />;
  }
  return <Explorer key={id} preset={preset} book="group" />;
}
