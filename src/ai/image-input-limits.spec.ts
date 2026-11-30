import { maxImageInputs } from './image-input-limits';
describe('image input capabilities', () => {
  it('uses admin array configuration for future models', () => {
    expect(
      maxImageInputs({
        provider: 'replicate',
        externalModel: 'future/model',
        configJson: { imageArray: true, maxInputImages: 2 },
      }),
    ).toBe(2);
  });
  it('does not infer array support from a model name alone for other providers', () => {
    expect(
      maxImageInputs({ provider: 'openai', configJson: { imageArray: true } }),
    ).toBe(1);
  });
  it('honors an explicit scalar override for a known array model', () => {
    expect(
      maxImageInputs({
        provider: 'replicate',
        externalModel: 'google/nano-banana-2.1',
        configJson: { imageArray: false },
      }),
    ).toBe(1);
  });
});
