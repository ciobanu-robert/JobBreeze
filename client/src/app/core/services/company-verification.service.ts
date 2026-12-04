import { Injectable } from '@angular/core';
import { CompanyVerification } from '../models/company';
import { normalizeCui } from '../../shared/utils/cui';

export type VerificationError =
  'invalid' | 'notFound' | 'unavailable';

export type VerificationResult =
  | { ok: true; company: CompanyVerification }
  | { ok: false; error: VerificationError };

@Injectable({ providedIn: 'root' })
export class CompanyVerificationService {
  async verify(cui: string): Promise<VerificationResult> {
    try {
      const response = await fetch(
        `/api/company/verify/${normalizeCui(cui)}`,
      );
      if (response.ok) {
        return { ok: true, company: await response.json() };
      }
      if (response.status === 404) {
        return { ok: false, error: 'notFound' };
      }
      if (response.status === 400) {
        return { ok: false, error: 'invalid' };
      }
      return { ok: false, error: 'unavailable' };
    } catch {
      return { ok: false, error: 'unavailable' };
    }
  }
}
