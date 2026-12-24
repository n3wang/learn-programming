/**
 * One C++ Check card. The editor shows the whole program: `given` (includes
 * and helper types), a TODO or a half-written `starter`, then `main`.
 *
 * - `starter`: what the student edits; defaults to `// TODO: <todo>`
 * - `out`: exact expected stdout
 * - `checks`: source checks, e.g. uses('\\bexplicit\\b', 'explicit'). They see the
 *   whole program, so pick a pattern that `given` and `main` do not match.
 */
export function card({id, lesson, api, title, prompt, given, todo, starter, solution, main, out, checks = []}) {
  const program = (middle) => `${given.trim()}\n\n${middle.trim()}\n\n${main.trim()}\n`;
  return {
    id,
    lesson,
    api,
    title,
    prompt,
    base: true,
    starter: program(starter || `// TODO: ${todo}`),
    solution: program(solution),
    tests: [{name: 'Output', equals: out}],
    sourceChecks: checks,
  };
}

/** Source check: the code must match `pattern`. */
export const uses = (pattern, hint) => ({name: `Uses ${hint}`, pattern, must: true, hint});
/** Source check: the code must not match `pattern`. */
export const avoids = (pattern, hint) => ({name: `Avoids ${hint}`, pattern, must: false, hint});
