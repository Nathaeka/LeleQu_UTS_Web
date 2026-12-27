// Assisted-by: Antigravity:Gemini Neon (2026-12-27)
import { AI_ENDPOINT } from '../config/api.js';
import { getAccessToken } from './authApi.js';

export const aiApi = {
  async generateProductDraft(prompt) {
    const token = getAccessToken();
    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    const response = await fetch(`${AI_ENDPOINT}/product-draft`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ prompt }),
    });

    let body = null;
    try {
      body = await response.json();
    } catch {
      body = null;
    }

    if (!response.ok) {
      const rawMessage = body?.message;
      const message = Array.isArray(rawMessage)
        ? rawMessage.join(' ')
        : rawMessage || `Gagal membuat draf AI (HTTP ${response.status}).`;
      const error = new Error(message);
      error.status = response.status;
      throw error;
    }

    return {
      draft: body?.data ?? null,
      message: body?.message ?? 'Draf produk berhasil dibuat oleh AI.',
      meta: body?.meta ?? { usedFallback: false, warnings: [] },
    };
  },
};
