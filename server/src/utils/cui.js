const CUI_KEY = '753217532';

function normalizeCui(value) {
  return value
    .toUpperCase()
    .replace(/^RO/, '')
    .replace(/\D/g, '');
}

function isValidCui(value) {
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

module.exports = {
  normalizeCui,
  isValidCui,
};
