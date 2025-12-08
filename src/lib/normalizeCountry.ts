import { countries } from "./countries";

/**
 * Normalizes a country name to its ISO-3166-1 alpha-2 code.
 * Handles case insensitivity, trimming, and common variants using the 'altNames' property.
 * 
 * @param rawName - The raw country name string from external sources (e.g., Worldometer)
 * @returns The ISO-2 code if found, or null if no match.
 */
export function normalizeCountry(rawName: string): string | null {
    if (!rawName) return null;

    const normalized = rawName.toLowerCase().trim()
        .replace(/\s+/g, ' ') // Collapse multiple spaces
        .replace(/[.,]/g, ''); // Remove punctuation like "Korea, Republic of" -> "korea republic of"

    // 1. Exact match in countries list (by iso2 or canonical name)
    const directMatch = countries.find(c =>
        c.iso2.toLowerCase() === normalized ||
        c.name.toLowerCase() === normalized
    );
    if (directMatch) return directMatch.iso2;

    // 2. Search in altNames
    const altMatch = countries.find(c =>
        c.altNames.some(alt => alt.toLowerCase().replace(/[.,]/g, '') === normalized)
    );
    if (altMatch) return altMatch.iso2;

    // 3. Clean "the" prefix check (e.g. "The Gambia" -> "Gambia")
    const cleanName = normalized.replace(/^the\s+/, '');
    const cleanMatch = countries.find(c => c.name.toLowerCase() === cleanName);
    if (cleanMatch) return cleanMatch.iso2;

    console.warn(`[NormalizeCountry] No match found for: "${rawName}"`);
    return null;
}
