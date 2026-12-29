import React from 'react';
import ApiDrillCore, {DRILL_LANGS} from './apiDrill/ApiDrillCore';
import {getDrillPack} from './cppApiDrill/packs';

/** C++ Check streak: `<CppApiDrillSimulator pack="cpp-1" />`. Packs live in cppApiDrill/packs.js. */
export default function CppApiDrillSimulator({pack = 'cpp-1', title}) {
  return <ApiDrillCore pack={getDrillPack(pack)} lang={DRILL_LANGS.cpp} title={title} />;
}
