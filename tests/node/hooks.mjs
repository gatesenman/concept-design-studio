export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith('.') && !/\.[cm]?[jt]sx?$/.test(specifier) && !specifier.endsWith('.json')) {
    try { return await nextResolve(specifier + '.ts', context); }
    catch { return nextResolve(specifier + '.tsx', context); }
  }
  return nextResolve(specifier, context);
}
