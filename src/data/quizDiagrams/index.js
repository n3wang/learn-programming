import {renderDiagram} from './kit.js';

/**
 * Load a quiz diagram by id, "<course>/<lesson>/<name>", for example
 * "redhat/archiving/list" = the `list` entry of ./redhat/archiving.js.
 * Each lesson file is its own chunk, so a page only downloads what it shows.
 *
 * @returns {Promise<{hook: string, before: string, after: string} | null>}
 */
export async function loadDiagram(id) {
  const [course, lesson, name] = String(id || '').split('/');
  if (!course || !lesson || !name) {
    return null;
  }
  const mod = await import(`./${course}/${lesson}.js`);
  const diagram = mod.default[name];
  if (!diagram) {
    return null;
  }
  return {
    hook: diagram.hook,
    before: renderDiagram(diagram, false),
    after: renderDiagram(diagram, true),
  };
}
