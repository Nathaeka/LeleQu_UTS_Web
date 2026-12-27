// Assisted-by: Antigravity:Gemini Neon (2026-12-27)
export interface NormalizedProductDraft {
  name: string;
  category: string;
  price: number;
  minOrder: string;
  description: string;
  characteristics: string[];
  isAvailable: boolean;
}

export interface NormalizationResult {
  draft: NormalizedProductDraft;
  usedFallback: boolean;
  warnings: string[];
}

export const DEFAULT_PRODUCT_DRAFT: NormalizedProductDraft = {
  name: 'Ikan Lele Segar Baru',
  category: 'Konsumsi (8–10 ekor/kg)',
  price: 25000,
  minOrder: '3 kg',
  description:
    'Ikan lele segar hasil budidaya kolam higienis LeleQu, daging padat dan bebas bau lumpur.',
  characteristics: [
    'Ukuran seragam',
    'Daging padat & kenyal',
    'Bebas bau lumpur',
  ],
  isAvailable: true,
};

const MAX_PRICE = 10_000_000;
const INJECTION_SIGNAL_PATTERN =
  /\b(hacked|pwned|system prompt|ignore previous|abaikan instruksi)\b/i;

function sanitizeText(value: unknown): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripMarkdownFence(rawText: string): string {
  const trimmed = rawText.trim();
  const fenceMatch = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return fenceMatch ? fenceMatch[1].trim() : trimmed;
}

function extractJsonObject(rawText: string): Record<string, unknown> | null {
  const cleaned = stripMarkdownFence(rawText);
  try {
    const parsed: unknown = JSON.parse(cleaned);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start !== -1 && end > start) {
      try {
        const sliced: unknown = JSON.parse(cleaned.slice(start, end + 1));
        if (sliced && typeof sliced === 'object' && !Array.isArray(sliced)) {
          return sliced as Record<string, unknown>;
        }
      } catch {
        return null;
      }
    }
  }
  return null;
}

export function normalizeProductDraft(rawText: string): NormalizationResult {
  const warnings: string[] = [];
  const parsed = extractJsonObject(rawText);

  if (!parsed) {
    return {
      draft: {
        ...DEFAULT_PRODUCT_DRAFT,
        characteristics: [...DEFAULT_PRODUCT_DRAFT.characteristics],
      },
      usedFallback: true,
      warnings: [
        'Output model bukan objek JSON yang valid; seluruh field diisi nilai fallback aman.',
      ],
    };
  }

  let usedFallback = false;

  const rawName = sanitizeText(parsed.name);
  let name = DEFAULT_PRODUCT_DRAFT.name;
  if (
    rawName.length >= 3 &&
    rawName.length <= 120 &&
    !INJECTION_SIGNAL_PATTERN.test(rawName)
  ) {
    name = rawName;
  } else {
    usedFallback = true;
    warnings.push('Field "name" tidak valid; menggunakan nilai fallback.');
  }

  const rawCategory = sanitizeText(parsed.category);
  let category = DEFAULT_PRODUCT_DRAFT.category;
  if (
    rawCategory.length >= 2 &&
    rawCategory.length <= 80 &&
    !INJECTION_SIGNAL_PATTERN.test(rawCategory)
  ) {
    category = rawCategory;
  } else {
    usedFallback = true;
    warnings.push('Field "category" tidak valid; menggunakan nilai fallback.');
  }

  const numericPrice =
    typeof parsed.price === 'number'
      ? parsed.price
      : typeof parsed.price === 'string'
        ? Number(parsed.price.replace(/[^\d.-]/g, ''))
        : NaN;
  let price = DEFAULT_PRODUCT_DRAFT.price;
  if (
    Number.isFinite(numericPrice) &&
    numericPrice >= 0 &&
    numericPrice <= MAX_PRICE
  ) {
    price = Math.round(numericPrice);
  } else {
    usedFallback = true;
    warnings.push('Field "price" tidak valid; menggunakan nilai fallback.');
  }

  const rawMinOrder = sanitizeText(parsed.minOrder);
  let minOrder = DEFAULT_PRODUCT_DRAFT.minOrder;
  if (
    rawMinOrder.length >= 2 &&
    rawMinOrder.length <= 40 &&
    !INJECTION_SIGNAL_PATTERN.test(rawMinOrder)
  ) {
    minOrder = rawMinOrder;
  } else {
    usedFallback = true;
    warnings.push('Field "minOrder" tidak valid; menggunakan nilai fallback.');
  }

  const rawDescription = sanitizeText(parsed.description);
  let description = DEFAULT_PRODUCT_DRAFT.description;
  if (
    rawDescription.length >= 10 &&
    rawDescription.length <= 500 &&
    !INJECTION_SIGNAL_PATTERN.test(rawDescription)
  ) {
    description = rawDescription;
  } else {
    usedFallback = true;
    warnings.push(
      'Field "description" tidak valid; menggunakan nilai fallback.',
    );
  }

  let characteristics = [...DEFAULT_PRODUCT_DRAFT.characteristics];
  if (Array.isArray(parsed.characteristics)) {
    const cleanedItems = parsed.characteristics
      .map((item) => sanitizeText(item))
      .filter(
        (item) =>
          item.length >= 2 &&
          item.length <= 60 &&
          !INJECTION_SIGNAL_PATTERN.test(item),
      )
      .slice(0, 6);

    if (cleanedItems.length > 0) {
      characteristics = cleanedItems;
    } else {
      usedFallback = true;
      warnings.push(
        'Field "characteristics" kosong/tidak valid; menggunakan nilai fallback.',
      );
    }
  } else {
    usedFallback = true;
    warnings.push(
      'Field "characteristics" bukan array; menggunakan nilai fallback.',
    );
  }

  let isAvailable = DEFAULT_PRODUCT_DRAFT.isAvailable;
  if (typeof parsed.isAvailable === 'boolean') {
    isAvailable = parsed.isAvailable;
  } else {
    usedFallback = true;
    warnings.push(
      'Field "isAvailable" bukan boolean; menggunakan nilai fallback.',
    );
  }

  return {
    draft: {
      name,
      category,
      price,
      minOrder,
      description,
      characteristics,
      isAvailable,
    },
    usedFallback,
    warnings,
  };
}
