import { constants } from './constants';
const { emptyValue } = constants;

export function getString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : emptyValue;
}

export function getStringOrNull(
  formData: FormData,
  key: string,
): string | null {
  const value = formData.get(key);
  if (typeof value !== 'string') return null;
  return value === emptyValue ? null : value;
}

export function getNumber(formData: FormData, key: string): number{
  const value = formData.get(key);
  return typeof value === 'number' ? value : 0
}