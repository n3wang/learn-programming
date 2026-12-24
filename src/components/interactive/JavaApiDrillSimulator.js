import React from 'react';
import ApiDrillCore, {DRILL_LANGS} from './apiDrill/ApiDrillCore';
import {getDrillPack} from './javaApiDrill/packs';

/** Java Check streak: `<JavaApiDrillSimulator pack="ctci-5" />`. Packs live in javaApiDrill/packs.js. */
export default function JavaApiDrillSimulator({pack = 'after-2b', title}) {
  return <ApiDrillCore pack={getDrillPack(pack)} lang={DRILL_LANGS.java} title={title} />;
}
