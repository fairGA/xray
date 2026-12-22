import dataIndex from './dataIndex.json';

/**
 * Resolve a data file to a URL.
 *
 * Files in the pinned FDP release resolve to R2. Anything else falls back to
 * the local data/ folder under the app's base path.
 *
 * @param {string} file - Path relative to the data root, e.g. "story.json".
 * @returns {string} Absolute R2 URL when published, otherwise a base-relative local path.
 */
export function dataUrl(file) {
  const name = file.split('/').pop() ?? file;
  return dataIndex.files[name] ?? `${import.meta.env.BASE_URL}data/${file}`;
}
