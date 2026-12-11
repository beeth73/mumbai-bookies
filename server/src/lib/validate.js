// Request bodies are JSON, so a field can be an object instead of a string
// (e.g. {"$ne": null}). Every value is checked here before it reaches MongoDB.

/** Trimmed non-empty string of at most `max` characters, otherwise null. */
export const text = (value, max) => {
  if (typeof value !== 'string') return null;
  const v = value.trim();
  return v.length > 0 && v.length <= max ? v : null;
};

/** Like text(), but an empty/missing value is allowed and returns ''. */
export const optionalText = (value, max) => {
  if (value === undefined || value === null || value === '') return '';
  return text(value, max);
};

export const PHONE_RE = /^[+()\-\s\d]{6,20}$/;
