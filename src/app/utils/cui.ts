const CUI_KEY = '753217532';

export function normalizeCui(value: string): string {
  return value.toUpperCase().replace(/^RO/, '').replace(/\D/g, '');
}

/**
 * Validates a Romanian CUI/CIF using its control digit:
 * the digits (without the last one) are weighted with the
 * key 753217532, right-aligned; (sum * 10) % 11 must equal
 * the control digit (10 counts as 0).
 */
export function isValidCui(value: string): boolean {
  const cui = normalizeCui(value);
  if (cui.length < 2 || cui.length > 10) {
    return false;
  }

  const control = Number(cui.at(-1));
  const body = cui.slice(0, -1).padStart(9, '0');
  const sum = [...body].reduce(
    (total, digit, index) =>
      total + Number(digit) * Number(CUI_KEY[index]),
    0,
  );
  return ((sum * 10) % 11) % 10 === control;
}

const CAEN_INDUSTRIES: [string, string][] = [
  ['62', 'Software & IT services'],
  ['63', 'Data & information services'],
  ['58', 'Publishing & software'],
  ['61', 'Telecommunications'],
  ['64', 'Financial services'],
  ['65', 'Insurance'],
  ['66', 'Financial services'],
  ['69', 'Legal & accounting'],
  ['70', 'Consulting'],
  ['71', 'Engineering & architecture'],
  ['72', 'Research & development'],
  ['73', 'Marketing & advertising'],
  ['78', 'HR & recruitment'],
  ['85', 'Education'],
  ['86', 'Healthcare'],
  ['47', 'Retail'],
  ['46', 'Wholesale & distribution'],
  ['49', 'Transport & logistics'],
  ['52', 'Transport & logistics'],
  ['41', 'Construction'],
  ['43', 'Construction'],
  ['55', 'Hospitality'],
  ['56', 'Food & hospitality'],
  ['10', 'Food production'],
  ['26', 'Electronics manufacturing'],
  ['29', 'Automotive'],
  ['35', 'Energy'],
];

export function industryFromCaen(code: string): string {
  const division = code.slice(0, 2);
  return (
    CAEN_INDUSTRIES.find(([prefix]) => prefix === division)?.[1] ??
    ''
  );
}
