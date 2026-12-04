const {
  isValidCui,
  normalizeCui,
} = require('../../utils/cui');

const ANAF_URL =
  'https://webservicesp.anaf.ro/api/PlatitorTvaRest/v9/tva';
const ANAF_TIMEOUT_MS = 10000;

function companyStatus(company) {
  if (
    company.stare_inactiv.dataRadiere ||
    company.date_generale.stare_inregistrare.startsWith(
      'RADIERE',
    )
  ) {
    return 'deregistered';
  }
  if (company.stare_inactiv.statusInactivi) {
    return 'inactive';
  }
  return 'active';
}

function companyCity(company) {
  const { sdenumire_Localitate, sdenumire_Judet } =
    company.adresa_sediu_social;
  if (/BUCURE/i.test(sdenumire_Judet)) {
    return 'București';
  }
  return sdenumire_Localitate
    .replace(/^(Mun\.|Municipiul|Oraş|Oraș|Com\.)\s*/i, '')
    .trim();
}

async function httpVerifyCompany(req, res) {
  const cui = normalizeCui(req.params.cui);

  if (!isValidCui(cui)) {
    return res.status(400).json({ error: 'invalid' });
  }

  try {
    const response = await fetch(ANAF_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify([
        {
          cui: Number(cui),
          data: new Date().toISOString().slice(0, 10),
        },
      ]),
      signal: AbortSignal.timeout(ANAF_TIMEOUT_MS),
    });

    if (!response.ok && response.status !== 404) {
      return res.status(502).json({ error: 'unavailable' });
    }

    const body = await response.json();
    const company = body.found?.[0];

    if (!company) {
      return res.status(404).json({ error: 'notFound' });
    }

    const general = company.date_generale;
    res.json({
      cui: String(general.cui),
      legalName: general.denumire,
      registrationNumber: general.nrRegCom,
      address: general.adresa,
      city: companyCity(company),
      registeredAt: general.data_inregistrare,
      caenCode: general.cod_CAEN,
      legalForm: general.forma_juridica,
      status: companyStatus(company),
    });
  } catch {
    res.status(502).json({ error: 'unavailable' });
  }
}

module.exports = httpVerifyCompany;
