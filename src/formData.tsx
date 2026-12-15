export function getString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

export function getStringOrNull(
  formData: FormData,
  key: string,
): string | null {
  const value = formData.get(key);
  if (typeof value !== 'string') return null;
  return value === '' ? null : value;
}

export function getNumber(formData: FormData, key: string): number {
  const rawValue = formData.get(key);
  const value = Number(rawValue)
  return value
 }
