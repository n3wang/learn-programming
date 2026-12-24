/**
 * One Python Check card. The editor shows the whole program: `given` (imports
 * and data), a `# TODO`, then `main` (the calls that print). The student writes
 * the definition, including its signature.
 *
 * - `defines`: function/class name the student must define (adds a source check)
 * - `out`: exact expected stdout
 * - `checks`: extra source checks, e.g. uses('np\\.argsort', 'np.argsort(…)')
 *
 * The runner has Python 3.12 with numpy, pandas, scipy and Pillow only.
 */
export function card({id, lesson, api, title, prompt, given = '', todo, defines, solution, main, out, checks = []}) {
  const head = given ? `${given.trim()}\n\n` : '';
  const tail = `\n\n${main.trim()}\n`;
  const sourceChecks = [...checks];
  if (defines) {
    sourceChecks.unshift({
      name: `Defines ${defines}`,
      pattern: `^(?:def|class)\\s+${defines}\\b`,
      flags: 'm',
      must: true,
      hint: `define ${defines} yourself`,
    });
  }
  return {
    id,
    lesson,
    api,
    title,
    prompt,
    base: true,
    starter: `${head}# TODO: ${todo}\n${tail}`,
    solution: `${head}${solution.trim()}${tail}`,
    tests: [{name: 'Output', equals: out}],
    sourceChecks,
  };
}

/** Source check: the code must match `pattern`. */
export const uses = (pattern, hint) => ({name: `Uses ${hint}`, pattern, must: true, hint});
