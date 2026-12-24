import React from 'react';
import ApiDrillCore, {DRILL_LANGS} from './apiDrill/ApiDrillCore';
import {getDrillPack} from './pyApiDrill/packs';

/** Python Check streak: `<PyApiDrillSimulator pack="aie-1" />`. Packs live in pyApiDrill/packs.js. */
export default function PyApiDrillSimulator({pack = 'aie-1', title}) {
  return <ApiDrillCore pack={getDrillPack(pack)} lang={DRILL_LANGS.python} title={title} />;
}
