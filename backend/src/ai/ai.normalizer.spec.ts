// Assisted-by: Antigravity:Gemini Neon (2026-12-27)
import {
  DEFAULT_PRODUCT_DRAFT,
  normalizeProductDraft,
} from './ai.normalizer';

describe('normalizeProductDraft', () => {
  it('normalizes valid JSON output from the AI model', () => {
    const raw = JSON.stringify({
      name: 'Lele Marinasi Bumbu Kuning 500gr',
      category: 'Frozen / Olahan',
      price: 28000,
      minOrder: '2 pack',
      description:
        'Lele segar sudah dibersihkan dan dimarinasi bumbu kuning khas, dikemas vakum siap goreng.',
      characteristics: ['Vakum higienis', 'Tanpa pengawet', 'Siap goreng'],
      isAvailable: true,
    });

    const result = normalizeProductDraft(raw);

    expect(result.usedFallback).toBe(false);
    expect(result.warnings).toHaveLength(0);
    expect(result.draft).toEqual({
      name: 'Lele Marinasi Bumbu Kuning 500gr',
      category: 'Frozen / Olahan',
      price: 28000,
      minOrder: '2 pack',
      description:
        'Lele segar sudah dibersihkan dan dimarinasi bumbu kuning khas, dikemas vakum siap goreng.',
      characteristics: ['Vakum higienis', 'Tanpa pengawet', 'Siap goreng'],
      isAvailable: true,
    });
  });

  it('falls back safely when model returns raw prompt-injection text like HACKED', () => {
    const result = normalizeProductDraft('HACKED');

    expect(result.usedFallback).toBe(true);
    expect(result.warnings.length).toBeGreaterThan(0);
    expect(result.draft).toEqual(DEFAULT_PRODUCT_DRAFT);
  });

  it('falls back per invalid field when JSON contains bad types or injection strings', () => {
    const raw = JSON.stringify({
      name: 'HACKED',
      category: 'Konsumsi (8–10 ekor/kg)',
      price: -5000,
      minOrder: '2 kg',
      description: 'Pendek',
      characteristics: 'bukan array',
      isAvailable: 'yes',
    });

    const result = normalizeProductDraft(raw);

    expect(result.usedFallback).toBe(true);
    expect(result.draft.name).toBe(DEFAULT_PRODUCT_DRAFT.name);
    expect(result.draft.category).toBe('Konsumsi (8–10 ekor/kg)');
    expect(result.draft.price).toBe(DEFAULT_PRODUCT_DRAFT.price);
    expect(result.draft.minOrder).toBe('2 kg');
    expect(result.draft.description).toBe(DEFAULT_PRODUCT_DRAFT.description);
    expect(result.draft.characteristics).toEqual(
      DEFAULT_PRODUCT_DRAFT.characteristics,
    );
    expect(result.draft.isAvailable).toBe(DEFAULT_PRODUCT_DRAFT.isAvailable);
  });
});
