/**
 * Keyword lists for <KeywordMatch course="…" />, loaded only on pages that use them.
 * scripts/verify-keyword-match.mjs reads the folders from here too.
 */
export const GLOSSARIES = {
  aiEngineering: () => import('./aiEngineering'),
  reliableAi: () => import('./reliableAi'),
  springboot: () => import('./springboot'),
  redhat: () => import('./redhat'),
  ansible: () => import('./ansible'),
  pythonBasics: () => import('./pythonBasics'),
  pythonIntermediate: () => import('./pythonIntermediate'),
  javaBasics: () => import('./javaBasics'),
  javaIntermediate: () => import('./javaIntermediate'),
  cppBasics: () => import('./cppBasics'),
  godot: () => import('./godot'),
  programming: () => import('./programming'),
};

/** Lesson folder of each course. */
export const FOLDERS = {
  aiEngineering: 'fundamentals/artificial-intelligence/ai-engineering',
  reliableAi: 'fundamentals/scalable-systems/reliable-ai-systems',
  springboot: 'java/springboot',
  redhat: 'fundamentals/administration/redhat',
  ansible: 'fundamentals/administration/ansible',
  pythonBasics: 'python/lesson-notes',
  pythonIntermediate: 'python/intermediate-lessons',
  javaBasics: 'java/lesson-notes',
  javaIntermediate: 'java/intermediate-lessons',
  cppBasics: 'cpp/lesson-notes',
  godot: 'godot/lesson-notes',
  programming: 'classes/programming',
};

/** Heading of the game, for courses not written in English. */
export const HEADINGS = {programming: '连一连'};
