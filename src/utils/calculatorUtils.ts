export type HistoryEntry = {
  input: string;
  result: string;
  mode: 'standard' | 'scientific';
};

export const MAX_HISTORY_ITEMS = 20;
export const HISTORY_STORAGE_KEY = 'calculator-history';

export function formatNumber(value: number): string {
  if (Number.isNaN(value) || !Number.isFinite(value)) {
    return 'Error';
  }

  const rounded = Math.round((value + Number.EPSILON) * 1e10) / 1e10;
  const text = String(rounded);

  return text.length > 14 ? value.toExponential(6) : text;
}

export function loadHistory(): HistoryEntry[] {
  try {
    const stored = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored) as HistoryEntry[];
    return Array.isArray(parsed) ? parsed.slice(0, MAX_HISTORY_ITEMS) : [];
  } catch {
    return [];
  }
}

export function saveHistory(history: HistoryEntry[]): void {
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
  } catch {
    // Ignore storage failures (private mode, quota, etc.)
  }
}
