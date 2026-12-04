export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

export function domainOf(url: string): string {
  const value = url.trim();
  if (!value) {
    return '';
  }
  try {
    const withProtocol = value.includes('://')
      ? value
      : `https://${value}`;
    return new URL(withProtocol).hostname
      .replace(/^www\./, '')
      .toLowerCase();
  } catch {
    return '';
  }
}
