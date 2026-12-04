export interface CompanyLinks {
  linkedin: string;
  website: string;
}

export type CompanyStatus =
  'active' | 'inactive' | 'deregistered';

export interface CompanyVerification {
  cui: string;
  legalName: string;
  registrationNumber: string;
  address: string;
  city: string;
  registeredAt: string;
  caenCode: string;
  legalForm: string;
  status: CompanyStatus;
}

export interface CompanyRecruiter {
  fullName: string;
  role: string;
  email: string;
  phone: string;
}

export type CompanyWorkModel =
  'Remote' | 'Hybrid' | 'On-site';

export interface CompanyProfile {
  name: string;
  industry: string;
  location: string;
  size: string;
  founded: string;
  about: string;
  links: CompanyLinks;
  verification?: CompanyVerification;
  recruiter?: CompanyRecruiter;
  workModel?: CompanyWorkModel;
  perks?: string[];
}

export const EMPTY_COMPANY: CompanyProfile = {
  name: '',
  industry: '',
  location: '',
  size: '',
  founded: '',
  about: '',
  links: { linkedin: '', website: '' },
  recruiter: {
    fullName: '',
    role: '',
    email: '',
    phone: '',
  },
  workModel: 'Hybrid',
  perks: [],
};
