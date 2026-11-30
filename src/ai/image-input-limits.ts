/** Conservative per-request limits; array support comes from the admin model mapping. */
export function maxImageInputs(variant: {
  provider?: string;
  externalModel?: string;
  configJson?: unknown;
}): number {
  const config = (variant.configJson ?? {}) as Record<string, unknown>;
  const knownArray = [
    'google/nano-banana-2.1',
    'openai/gpt-image-2.5-flare',
    'openai/gpt-image-2.5-sunburst',
  ].includes(variant.externalModel ?? '');
  const array =
    typeof config.imageArray === 'boolean' ? config.imageArray : knownArray;
  if (variant.provider !== 'replicate' || !array) return 1;
  const configured = Number(config.maxInputImages ?? 4);
  return Number.isInteger(configured)
    ? Math.max(1, Math.min(4, configured))
    : 4;
}
