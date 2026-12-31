/**
 * Card decks (schema `l0l-cards/1`). See ./README.md for the format.
 *
 * Decks are plain JSON in ./decks so the same files can be published for
 * Mastery CLI. Add a deck: drop the JSON in ./decks and list it in DECK_FILES.
 * Progress is not stored here.
 */

import exportImport from './decks/export-import.json';
import inventoryOptimization from './decks/inventory-optimization.json';
import computerEngineering from './decks/computer-engineering.json';
import networkCcna from './decks/network-ccna.json';
import gameEngine from './decks/game-engine.json';
import scalableSystems from './decks/scalable-systems.json';
import englishChuyi from './decks/english-chuyi.json';
import englishChuer from './decks/english-chuer.json';
import commodities from './decks/commodities.json';
import partyGames from './decks/party-games.json';
import chineseSongs from './decks/chinese-songs.json';
import hsk5a from './decks/hsk-5a.json';
import hsk5b from './decks/hsk-5b.json';
import linuxRedhat from './decks/linux-redhat.json';
import springbootLessons from './decks/springboot-lessons.json';
import javaLessons from './decks/java-lessons.json';
import cppLessons from './decks/cpp-lessons.json';
import pythonLessons from './decks/python-lessons.json';
import godotLessons from './decks/godot-lessons.json';
import redhatTipsLessons from './decks/redhat-tips-lessons.json';
import ehStatics from './decks/eh-statics.json';
import ehMechanicsOfMaterials from './decks/eh-mechanics-of-materials.json';
import ehDynamicsAndVibrations from './decks/eh-dynamics-and-vibrations.json';
import ehKinematicsAndMechanisms from './decks/eh-kinematics-and-mechanisms.json';
import ehStructures from './decks/eh-structures.json';
import ehFluidMechanics from './decks/eh-fluid-mechanics.json';
import ehThermodynamicsAndHeatTransfer from './decks/eh-thermodynamics-and-heat-transfer.json';
import ehSeparationProcesses from './decks/eh-separation-processes.json';
import ehFuelsAndEnergyConversion from './decks/eh-fuels-and-energy-conversion.json';
import ehKineticsAndReactionEngineering from './decks/eh-kinetics-and-reaction-engineering.json';
import ehGeotechnical from './decks/eh-geotechnical.json';
import ehTransportation from './decks/eh-transportation.json';
import ehCoastalAndOceanEngineering from './decks/eh-coastal-and-ocean-engineering.json';
import ehEnvironmentalSystems from './decks/eh-environmental-systems.json';
import ehWaterResources from './decks/eh-water-resources.json';
import ehLinearSystems from './decks/eh-linear-systems.json';
import ehCircuits from './decks/eh-circuits.json';
import ehElectronicDevices from './decks/eh-electronic-devices.json';

export const CARD_SCHEMA = 'l0l-cards/1';

const DECK_FILES = [
  exportImport,
  inventoryOptimization,
  computerEngineering,
  networkCcna,
  gameEngine,
  scalableSystems,
  englishChuyi,
  englishChuer,
  commodities,
  partyGames,
  chineseSongs,
  hsk5a,
  hsk5b,
  linuxRedhat,
  springbootLessons,
  javaLessons,
  cppLessons,
  pythonLessons,
  godotLessons,
  redhatTipsLessons,
  ehStatics,
  ehMechanicsOfMaterials,
  ehDynamicsAndVibrations,
  ehKinematicsAndMechanisms,
  ehStructures,
  ehFluidMechanics,
  ehThermodynamicsAndHeatTransfer,
  ehSeparationProcesses,
  ehFuelsAndEnergyConversion,
  ehKineticsAndReactionEngineering,
  ehGeotechnical,
  ehTransportation,
  ehCoastalAndOceanEngineering,
  ehEnvironmentalSystems,
  ehWaterResources,
  ehLinearSystems,
  ehCircuits,
  ehElectronicDevices,
];

const REQUIRED = ['id', 'term', 'definition', 'category'];

function validCard(card, deckId) {
  const missing = REQUIRED.filter((key) => !card || !card[key]);
  if (missing.length && process.env.NODE_ENV !== 'production') {
    // eslint-disable-next-line no-console
    console.warn(`[cards] ${deckId}: card ${card?.id || '?'} missing ${missing.join(', ')}`);
  }
  return missing.length === 0;
}

/**
 * A definition may mark code with backticks. `rich` keeps them for components that draw
 * code; `definition` is the plain text everything else shows and grades.
 */
function readCard(card, deckId) {
  const out = {...card, deck: deckId};
  if (card.definition.includes('`')) {
    out.rich = card.definition;
    out.definition = card.definition.replace(/`/g, '');
  }
  return out;
}

export const DECKS = DECK_FILES.filter((file) => file?.schema === CARD_SCHEMA).map((file) => ({
  ...file.deck,
  cards: file.cards.filter((card) => validCard(card, file.deck.id)).map((card) => readCard(card, file.deck.id)),
}));

export const CARDS = DECKS.flatMap((deck) => deck.cards);

export function getCard(id) {
  return CARDS.find((card) => card.id === id) || null;
}

/** Cards whose category equals `prefix` or sits under it; empty prefix = all. */
export function getCards(prefix = '') {
  if (!prefix) {
    return CARDS;
  }
  return CARDS.filter((card) => card.category === prefix || card.category.startsWith(`${prefix}/`));
}

/** Category labels from every deck, keyed by full category path. */
export const CATEGORIES = Object.assign({}, ...DECKS.map((deck) => deck.categories || {}));

/** Card text in `locale`, falling back to the base (English) fields. */
export function localizeCard(card, locale) {
  const t = card?.translations?.[locale];
  if (!t) {
    return card;
  }
  return {...card, term: t.term || card.term, definition: t.definition || card.definition};
}
