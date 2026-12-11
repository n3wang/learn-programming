/** Shared wrap helpers for Check midterm packs. */

export const STREAK_GOAL = 10;

export const wrapBare = (setup) => ({
  wrapPrefix: `public class Main {\n    public static void main(String[] args) {\n${setup}`,
  wrapSuffix: `\n    }\n}\n`,
});

export const wrapUtil = (setup) => ({
  wrapPrefix: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n${setup}`,
  wrapSuffix: `\n    }\n}\n`,
});

/** Student edits method(s); main is supplied in the suffix. */
export const wrapMethods = (mainBody) => ({
  wrapPrefix: `public class Main {\n`,
  wrapSuffix: `\n    public static void main(String[] args) {\n${mainBody}    }\n}\n`,
});

const GENERIC_IFACE = {ArrayList: 'List', HashSet: 'Set', HashMap: 'Map'};

/**
 * Source check: the student declares a generic collection themselves, e.g.
 * declares('HashSet', ['Integer'], 'set') wants `HashSet<Integer> set = new HashSet<>(…)`
 * (the interface type `Set<Integer>` on the left and `new HashSet<Integer>` also pass).
 */
export function declares(cls, types, name) {
  const args = types.join('\\s*,\\s*');
  const left = GENERIC_IFACE[cls] ? `(?:${cls}|${GENERIC_IFACE[cls]})` : cls;
  return {
    name: `Declares ${name}`,
    pattern: `\\b${left}\\s*<\\s*${args}\\s*>\\s+${name}\\s*=\\s*new\\s+${cls}\\s*<\\s*(?:${args}\\s*)?>\\s*\\(`,
    must: true,
    hint: `${cls}<${types.join(', ')}> ${name} = new ${cls}<>();`,
  };
}

/** Source check: the student declares an array, e.g. `int[] nums = {…};`. */
export function declaresArray(type, name, example) {
  return {
    name: `Declares ${name}`,
    pattern: `\\b${type}\\s*\\[\\s*\\]\\s*${name}\\s*=`,
    must: true,
    hint: example || `${type}[] ${name} = {…};`,
  };
}

/** Source check: the student creates an object, e.g. `Random rand = new Random()`. */
export function declaresObject(cls, name) {
  return {
    name: `Declares ${name}`,
    pattern: `\\b${cls}\\s+${name}\\s*=\\s*new\\s+${cls}\\s*\\(`,
    must: true,
    hint: `${cls} ${name} = new ${cls}();`,
  };
}
