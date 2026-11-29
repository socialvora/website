import { parseCsv } from "./csv";

export type Row = Record<string, string>;

/**
 * Reads one tab of your Google Sheet and returns its rows as objects
 * (keys = lower-case column headers).
 *
 * Returns null when anything is wrong (no SHEET_ID, sheet not shared, tab missing,
 * columns renamed, network down). The site then falls back to the content in src/content,
 * so a broken Sheet can never break the website.
 */
export async function fetchTab(tab: string, requiredColumns: string[]): Promise<Row[] | null> {
  const id = process.env.SHEET_ID?.trim();
  if (!id) return null;

  const base = process.env.SHEET_BASE_URL || "https://docs.google.com"; // override is for local testing only
  const url = `${base}/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(tab)}`;

  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    const text = await res.text();
    if (text.trimStart().startsWith("<")) return null; // got a web page (login / error), not CSV

    const table = parseCsv(text);
    if (table.length === 0) return null;

    const header = table[0].map((h) => h.trim().toLowerCase());
    // If the tab name is wrong Google returns the FIRST tab instead, so check the columns are the ones we expect.
    if (!requiredColumns.every((c) => header.includes(c))) return null;

    return table
      .slice(1)
      .filter((cells) => cells.some((c) => c.trim() !== ""))
      .map((cells) => {
        const row: Row = {};
        header.forEach((h, i) => { if (h) row[h] = (cells[i] ?? "").trim(); });
        return row;
      });
  } catch {
    return null;
  }
}
