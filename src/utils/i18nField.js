// Returns a localized field from an entity with `{field}_en`, `{field}_ar` keys.
// Falls back to the other language, then to the raw key if neither exists.
export function localized(entity, field, lang = 'en') {
  if (!entity) return '';
  const primary = entity[`${field}_${lang}`];
  if (primary) return primary;
  const alt = lang === 'en' ? entity[`${field}_ar`] : entity[`${field}_en`];
  return alt || entity[field] || '';
}
