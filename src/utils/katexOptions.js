/**
 * Shared KaTeX options. Lessons often use `\\` between display equations;
 * LaTeX ignores that outside aligned/gather, and KaTeX's default strict:warn
 * floods the console — ignore that code, keep other strict checks.
 */
export function katexStrict(errorCode) {
  if (errorCode === 'newLineInDisplayMode' || errorCode === 'htmlExtension') {
    return 'ignore';
  }
  return 'warn';
}

/** Allow only our letter-colour spans (`\htmlClass{cx-var …}`). */
export function katexTrust(context) {
  if (context.command !== '\\htmlClass') return false;
  const names = String(context.class || '').split(/\s+/).filter(Boolean);
  return names.length > 0 && names.every((name) => name === 'cx-var' || name.startsWith('cx-var-'));
}

export function katexRenderOptions(overrides = {}) {
  return {
    throwOnError: false,
    strict: katexStrict,
    trust: katexTrust,
    ...overrides,
  };
}
