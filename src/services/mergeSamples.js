// Merge the previous sample catalog with real API records so sections
// always look complete. Samples come first (as before), real API records
// follow; a sample is skipped when the API already has the same record
// (matched by key), so seeding the API never creates duplicates.
const normalize = (value) => String(value ?? "").trim().toLowerCase();

export function mergeSampleRecords(apiRecords, sampleRecords, keyOf) {
  const apiKeys = new Set(apiRecords.map((record) => normalize(keyOf(record))));
  const samples = sampleRecords.filter(
    (record) => !apiKeys.has(normalize(keyOf(record)))
  );
  return [...samples, ...apiRecords];
}

export const isSampleRecord = (record) => record?.source === "sample";

// Sample edits/deletes are local-only and persist in the browser so a
// deleted sample does not reappear on reload.
export function loadSampleRecords(storageKey, sampleRecords) {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(stored)) return stored;
  } catch {
    // Corrupt storage: fall back to the built-in samples.
  }
  return sampleRecords;
}

export function saveSampleRecords(storageKey, records) {
  try {
    localStorage.setItem(
      storageKey,
      JSON.stringify(records.filter(isSampleRecord))
    );
  } catch {
    // Storage full/unavailable: samples simply reset next load.
  }
}
