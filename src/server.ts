import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';

const browserDistFolder = join(
  import.meta.dirname,
  '../browser',
);

const app = express();
const angularApp = new AngularNodeAppEngine();

const ANAF_URL =
  'https://webservicesp.anaf.ro/api/PlatitorTvaRest/v9/tva';
const ANAF_TIMEOUT_MS = 10_000;

interface AnafCompany {
  date_generale: {
    cui: number;
    denumire: string;
    adresa: string;
    nrRegCom: string;
    stare_inregistrare: string;
    data_inregistrare: string;
    cod_CAEN: string;
    forma_juridica: string;
  };
  stare_inactiv: {
    dataRadiere: string;
    statusInactivi: boolean;
  };
  adresa_sediu_social: {
    sdenumire_Localitate: string;
    sdenumire_Judet: string;
  };
}

function companyStatus(company: AnafCompany): string {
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

function companyCity(company: AnafCompany): string {
  const { sdenumire_Localitate, sdenumire_Judet } =
    company.adresa_sediu_social;
  if (/BUCURE/i.test(sdenumire_Judet)) {
    return 'București';
  }
  return sdenumire_Localitate
    .replace(/^(Mun\.|Municipiul|Oraş|Oraș|Com\.)\s*/i, '')
    .trim();
}

app.get('/api/company/verify/:cui', async (req, res) => {
  const cui = req.params.cui.replace(/\D/g, '');
  if (cui.length < 2 || cui.length > 10) {
    res.status(400).json({ error: 'invalid' });
    return;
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
    // ANAF answers 404 (with an empty `found`) for unknown CUIs.
    if (!response.ok && response.status !== 404) {
      res.status(502).json({ error: 'unavailable' });
      return;
    }

    const body = (await response.json()) as {
      found?: AnafCompany[];
    };
    const company = body.found?.[0];
    if (!company) {
      res.status(404).json({ error: 'notFound' });
      return;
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
});

app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response
        ? writeResponseToNodeResponse(response, res)
        : next(),
    )
    .catch(next);
});

if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(
      `Node Express server listening on http://localhost:${port}`,
    );
  });
}

export const reqHandler = createNodeRequestHandler(app);
