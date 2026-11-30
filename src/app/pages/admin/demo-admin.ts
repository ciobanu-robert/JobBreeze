import {
  AdminReport,
  AdminUser,
  DailyMetric,
  ModerationItem,
  PlatformSettings,
} from '../../models/admin';
import { Candidate } from '../../models/candidate';
import { Job } from '../../models/job';
import { candidateToJob } from '../../utils/candidate-mappers';

export const DEMO_PLATFORM_SETTINGS: PlatformSettings = {
  notifyNewReports: true,
};

export const DEMO_MODERATION: ModerationItem[] = [
  {
    id: 'mod-1',
    job: {
      id: 'pending-1',
      avatarInitial: 'Q',
      title: 'Data Analyst (Power BI)',
      company: 'Quantix Analytics',
      location: 'Cluj-Napoca',
      workType: 'Hybrid',
      contract: 'Full-time',
      seniority: 'Mid-level',
      salary: '€2800-3600',
      description:
        'Construiești rapoarte și dashboard-uri pentru echipele ' +
        'de vânzări și operațiuni, lucrând direct cu stakeholderii ' +
        'ca să transformi datele brute în decizii.',
      tags: ['Power BI', 'SQL', 'Excel'],
      benefits: ['Abonament medical', 'Program flexibil'],
    },
    submittedBy: 'Diana Rusu',
    submittedAt: '2026-11-30T09:12:00',
    flags: [],
    status: 'pending',
  },
  {
    id: 'mod-2',
    job: {
      id: 'pending-2',
      avatarInitial: 'F',
      title: 'Agent vânzări de acasă',
      company: 'FastCash Partners',
      location: 'Remote',
      workType: 'Remote',
      contract: 'Part-time',
      seniority: 'Junior',
      salary: '',
      description:
        'Câștig garantat de până la 5000€/lună! Necesită o mică ' +
        'taxă de înscriere. Scrie-ne pe WhatsApp la 0722 000 111.',
      tags: ['Vânzări'],
      benefits: [],
    },
    submittedBy: 'Contact FastCash',
    submittedAt: '2026-11-30T07:45:00',
    flags: [
      'noSalary',
      'externalContact',
      'bannedKeyword',
    ],
    status: 'pending',
  },
  {
    id: 'mod-3',
    job: {
      id: 'pending-3',
      avatarInitial: 'V',
      title: 'Frontend Developer (Angular)',
      company: 'Vela Software',
      location: 'Cluj-Napoca',
      workType: 'Hybrid',
      contract: 'Full-time',
      seniority: 'Senior',
      salary: '€4200-5200',
      description: 'Angular, echipă mișto.',
      tags: ['Angular', 'TypeScript', 'RxJS'],
      benefits: ['Hack weeks', 'Buget de training'],
    },
    submittedBy: 'Sorin Ilie',
    submittedAt: '2026-11-29T16:30:00',
    flags: ['shortDescription'],
    status: 'pending',
  },
  {
    id: 'mod-4',
    job: {
      id: 'pending-4',
      avatarInitial: 'G',
      title: 'Customer Support Specialist (DE)',
      company: 'GreenLeaf Logistics',
      location: 'Timișoara',
      workType: 'On-site',
      contract: 'Full-time',
      seniority: 'Junior',
      salary: '6500-7500 RON',
      description:
        'Răspunzi clienților germani prin email și telefon, ' +
        'urmărești livrările și colaborezi cu echipa de ' +
        'operațiuni pentru rezolvarea rapidă a problemelor.',
      tags: ['Germană', 'Customer care'],
      benefits: ['Tichete de masă', 'Transport decontat'],
    },
    submittedBy: 'Raluca Toma',
    submittedAt: '2026-11-29T11:05:00',
    flags: [],
    status: 'pending',
  },
  {
    id: 'mod-5',
    job: {
      id: 'approved-1',
      avatarInitial: 'N',
      title: 'QA Automation Engineer',
      company: 'Northwind Labs',
      location: 'Remote',
      workType: 'Remote',
      contract: 'Full-time',
      seniority: 'Mid-level',
      salary: '€3000-4000',
      description:
        'Scrii și întreții teste end-to-end pentru aplicația ' +
        'noastră de facturare și ajuți echipa să livreze ' +
        'săptămânal fără regresii.',
      tags: ['Playwright', 'TypeScript'],
      benefits: ['100% remote'],
    },
    submittedBy: 'Paul Nistor',
    submittedAt: '2026-11-28T10:20:00',
    flags: [],
    status: 'approved',
    decidedAt: '2026-11-28T12:02:00',
  },
  {
    id: 'mod-6',
    job: {
      id: 'rejected-1',
      avatarInitial: 'S',
      title: 'Recepționeră (doar fete sub 25 de ani)',
      company: 'Star Hotel Group',
      location: 'Constanța',
      workType: 'On-site',
      contract: 'Seasonal',
      seniority: 'Junior',
      salary: '4000 RON',
      description:
        'Căutăm recepționeră tânără și prezentabilă pentru ' +
        'sezonul de vară.',
      tags: ['Hospitality'],
      benefits: ['Cazare'],
    },
    submittedBy: 'Star Hotel HR',
    submittedAt: '2026-11-27T14:40:00',
    flags: [],
    status: 'rejected',
    decidedAt: '2026-11-27T15:10:00',
    rejectionReason: 'discriminatory',
    note: 'Criterii de vârstă și gen interzise de lege.',
  },
];

const CRYPTO_JOB: Job = {
  id: 'job-crypto',
  avatarInitial: 'B',
  title: 'Crypto Trader, câștiguri zilnice',
  company: 'BlueOcean Invest',
  location: 'Remote',
  workType: 'Remote',
  contract: 'Colaborare',
  seniority: 'Fără experiență',
  salary: 'Până la 5.000 € / lună',
  description:
    'Câștigi zilnic din tranzacții, fără experiență. Pentru ' +
    'activarea contului de trader este necesară o investiție ' +
    'inițială de 200 €. Detalii pe WhatsApp.',
  tags: ['Crypto', 'Trading'],
  benefits: [],
};

const WAREHOUSE_JOB: Job = {
  id: 'job-warehouse',
  avatarInitial: 'G',
  title: 'Lucrător depozit, tura de noapte',
  company: 'GreenLeaf Logistics',
  location: 'Ploiești',
  workType: 'La birou',
  contract: 'Full-time',
  seniority: 'Entry',
  salary: '6.500 RON net',
  description:
    'Căutăm colegi pentru tura de noapte în depozitul din Ploiești: ' +
    'recepție marfă, pregătire comenzi și inventar. Oferim ' +
    'transport gratuit și bonuri de masă.',
  tags: ['Logistică', 'Depozit', 'Tura de noapte'],
  benefits: ['Transport gratuit', 'Bonuri de masă'],
};

function demoCandidate(
  candidate: Pick<
    Candidate,
    | 'id'
    | 'name'
    | 'headline'
    | 'location'
    | 'experienceYears'
    | 'jobTitle'
    | 'summary'
    | 'skills'
    | 'experience'
  >,
): Job {
  return candidateToJob(
    {
      ...candidate,
      avatarInitial: candidate.name.charAt(0),
      languages: [],
      status: 'pending',
      appliedAt: '2026-11-20',
      phone: '',
      links: { linkedin: '', github: '', website: '' },
      education: [],
      projects: [],
      certifications: [],
      cvFileName: null,
      coverLetter: '',
    },
    'ani experiență',
  );
}

const GHOST_CANDIDATE = demoCandidate({
  id: 'cand-ghost',
  name: 'Alex Ionescu',
  headline: 'Senior Full-stack Developer',
  location: 'Cluj-Napoca',
  experienceYears: 12,
  jobTitle: 'Senior React Developer',
  summary:
    'Arhitect software cu 12 ani de experiență în companii ' +
    'Fortune 500. Am condus echipe de peste 40 de ingineri.',
  skills: ['React', 'Node.js', 'AWS', 'Kubernetes'],
  experience: [
    {
      id: 'ghost-exp-1',
      title: 'Head of Engineering',
      subtitle: 'Quantix Global Systems',
      startDate: '2019-01',
      endDate: null,
      description: 'Am condus migrarea întregii platforme în cloud.',
    },
    {
      id: 'ghost-exp-2',
      title: 'Lead Developer',
      subtitle: 'Synergy Peak Solutions',
      startDate: '2014-03',
      endDate: '2018-12',
      description: '',
    },
  ],
});

const PROMO_CANDIDATE = demoCandidate({
  id: 'cand-spam',
  name: 'Promo Marketing SRL',
  headline: 'Growth Hacker',
  location: 'București',
  experienceYears: 2,
  jobTitle: 'Marketing Specialist',
  summary:
    'Creștem orice business de 10x în 30 de zile. ' +
    'Scrie-ne pe Telegram pentru pachetele noastre.',
  skills: ['Growth', 'Social Media', 'Ads'],
  experience: [],
});

export const DEMO_REPORTS: AdminReport[] = [
  {
    id: 'rep-7',
    targetType: 'conversation',
    targetId: 'conv-fastcash',
    targetTitle: 'FastCash Partners',
    targetSubtitle: 'Agent vânzări telefonic',
    ownerId: 'user-fastcash',
    reason: 'harassment',
    details:
      'După ce am refuzat oferta, recrutorul a continuat să-mi ' +
      'scrie și să mă preseze să plătesc un curs.',
    reporterName: 'Ioana Dobre',
    createdAt: '2026-11-30T09:12:00',
    status: 'open',
    evidence: {
      kind: 'conversation',
      reporter: 'Ioana Dobre',
      reported: 'FastCash Partners',
      jobTitle: 'Agent vânzări telefonic',
      messages: [
        {
          author: 'FastCash Partners',
          fromReported: true,
          text:
            'Bună Ioana! Profilul tău ne-a plăcut. Ca să începi, ' +
            'ai nevoie de cursul nostru de vânzări (150 €).',
          sentAt: '2026-11-28T10:02:00',
        },
        {
          author: 'Ioana Dobre',
          fromReported: false,
          text:
            'Mulțumesc, dar nu plătesc pentru un loc de muncă. ' +
            'Nu sunt interesată.',
          sentAt: '2026-11-28T10:40:00',
        },
        {
          author: 'FastCash Partners',
          fromReported: true,
          text:
            'Toți colegii au plătit. Dacă nu te înscrii azi, ' +
            'pierzi locul. Te sun în 10 minute.',
          sentAt: '2026-11-28T10:44:00',
        },
        {
          author: 'FastCash Partners',
          fromReported: true,
          text:
            'De ce nu răspunzi la telefon? E ultima șansă, ' +
            'trimite banii până diseară.',
          sentAt: '2026-11-29T21:17:00',
          attachments: ['formular-plata.pdf'],
        },
      ],
    },
  },
  {
    id: 'rep-1',
    targetType: 'job',
    targetId: 'job-crypto',
    targetTitle: 'Crypto Trader, câștiguri zilnice',
    targetSubtitle: 'BlueOcean Invest',
    ownerId: 'user-blueocean',
    reason: 'fraud',
    details:
      'Mi-au cerut să depun 200€ ca să „activez contul de ' +
      'trader” înainte de interviu.',
    reporterName: 'Andreea Stan',
    createdAt: '2026-11-30T08:41:00',
    status: 'open',
    evidence: { kind: 'listing', job: CRYPTO_JOB },
  },
  {
    id: 'rep-2',
    targetType: 'job',
    targetId: 'job-crypto',
    targetTitle: 'Crypto Trader, câștiguri zilnice',
    targetSubtitle: 'BlueOcean Invest',
    ownerId: 'user-blueocean',
    reason: 'spam',
    details: 'Același anunț apare de 4 ori cu titluri diferite.',
    reporterName: 'Vlad Georgescu',
    createdAt: '2026-11-29T19:03:00',
    status: 'open',
  },
  {
    id: 'rep-3',
    targetType: 'candidate',
    targetId: 'cand-ghost',
    targetTitle: 'Alex Ionescu',
    targetSubtitle: 'Senior Full-stack Developer',
    ownerId: 'user-alex',
    reason: 'inaccurate',
    details:
      'Experiența din profil nu corespunde cu CV-ul atașat; ' +
      'companiile listate nu există.',
    reporterName: 'NovaTech Solutions',
    createdAt: '2026-11-29T13:22:00',
    status: 'open',
    evidence: { kind: 'listing', job: GHOST_CANDIDATE },
  },
  {
    id: 'rep-4',
    targetType: 'job',
    targetId: 'job-warehouse',
    targetTitle: 'Lucrător depozit, tura de noapte',
    targetSubtitle: 'GreenLeaf Logistics',
    ownerId: 'user-greenleaf',
    reason: 'inaccurate',
    details: 'Salariul din anunț e mai mare decât cel spus la interviu.',
    reporterName: 'Cristian Matei',
    createdAt: '2026-11-28T17:50:00',
    status: 'open',
    evidence: { kind: 'listing', job: WAREHOUSE_JOB },
  },
  {
    id: 'rep-5',
    targetType: 'candidate',
    targetId: 'cand-spam',
    targetTitle: 'Promo Marketing SRL',
    targetSubtitle: 'Growth Hacker',
    ownerId: 'user-promo',
    reason: 'offensive',
    details: 'Trimite mesaje agresive recrutorilor după respingere.',
    reporterName: 'Vela Software',
    createdAt: '2026-11-26T09:15:00',
    status: 'resolved',
    action: 'suspended',
    resolvedAt: '2026-11-26T11:40:00',
    note: 'Suspendat 7 zile, avertizat anterior.',
    evidence: { kind: 'listing', job: PROMO_CANDIDATE },
  },
  {
    id: 'rep-6',
    targetType: 'job',
    targetId: 'novatech-1',
    targetTitle: 'Senior React Developer',
    targetSubtitle: 'NovaTech Solutions',
    ownerId: 'user-novatech',
    reason: 'other',
    details: 'Nu mi-au răspuns după interviu.',
    reporterName: 'Mihnea Pop',
    createdAt: '2026-11-25T20:11:00',
    status: 'dismissed',
    resolvedAt: '2026-11-26T08:30:00',
    note: 'Nu încalcă regulile platformei.',
  },
];

function user(
  user: Omit<AdminUser, 'history'> & {
    history?: AdminUser['history'];
  },
): AdminUser {
  return {
    ...user,
    history: [
      { date: user.joinedAt, action: 'joined' },
      ...(user.history ?? []),
    ],
  };
}

export const DEMO_USERS: AdminUser[] = [
  user({
    id: 'user-robert',
    name: 'Robert Ciobanu',
    email: 'robert.ciobanu@jobbreeze.app',
    role: 'seeker',
    location: 'București',
    status: 'active',
    joinedAt: '2026-02-11',
    lastActiveAt: '2026-11-30',
    activityCount: 14,
    reportsCount: 0,
  }),
  user({
    id: 'user-novatech',
    name: 'NovaTech Solutions',
    email: 'laura.vasile@novatech.example',
    role: 'company',
    location: 'București',
    status: 'active',
    joinedAt: '2026-03-02',
    lastActiveAt: '2026-11-30',
    activityCount: 2,
    reportsCount: 1,
  }),
  user({
    id: 'user-blueocean',
    name: 'BlueOcean Invest',
    email: 'jobs@blueocean-invest.example',
    role: 'company',
    location: 'Remote',
    status: 'active',
    joinedAt: '2026-11-24',
    lastActiveAt: '2026-11-29',
    activityCount: 4,
    reportsCount: 2,
  }),
  user({
    id: 'user-alex',
    name: 'Alex Ionescu',
    email: 'alex.ionescu.dev@gmail.com',
    role: 'seeker',
    location: 'Iași',
    status: 'active',
    joinedAt: '2026-10-19',
    lastActiveAt: '2026-11-29',
    activityCount: 37,
    reportsCount: 1,
  }),
  user({
    id: 'user-greenleaf',
    name: 'GreenLeaf Logistics',
    email: 'hr@greenleaf.example',
    role: 'company',
    location: 'Timișoara',
    status: 'warned',
    joinedAt: '2026-05-08',
    lastActiveAt: '2026-11-29',
    activityCount: 6,
    reportsCount: 1,
    history: [
      {
        date: '2026-09-14',
        action: 'warned',
        note: 'Salariu afișat diferit de oferta reală.',
      },
    ],
  }),
  user({
    id: 'user-promo',
    name: 'Promo Marketing SRL',
    email: 'office@promo-mkt.example',
    role: 'seeker',
    location: 'Brașov',
    status: 'suspended',
    joinedAt: '2026-08-30',
    lastActiveAt: '2026-11-26',
    activityCount: 52,
    reportsCount: 3,
    suspendedUntil: '2026-12-03',
    history: [
      {
        date: '2026-10-02',
        action: 'warned',
        note: 'Mesaje nesolicitate către recrutori.',
      },
      {
        date: '2026-11-26',
        action: 'suspended',
        note: 'Mesaje agresive după respingere.',
      },
    ],
  }),
  user({
    id: 'user-vela',
    name: 'Vela Software',
    email: 'talent@vela.example',
    role: 'company',
    location: 'Cluj-Napoca',
    status: 'active',
    joinedAt: '2026-01-20',
    lastActiveAt: '2026-11-29',
    activityCount: 9,
    reportsCount: 0,
  }),
  user({
    id: 'user-andreea',
    name: 'Andreea Stan',
    email: 'andreea.stan@yahoo.com',
    role: 'seeker',
    location: 'Cluj-Napoca',
    status: 'active',
    joinedAt: '2026-06-15',
    lastActiveAt: '2026-11-30',
    activityCount: 21,
    reportsCount: 0,
  }),
  user({
    id: 'user-fastcash',
    name: 'FastCash Partners',
    email: 'contact@fastcash.example',
    role: 'company',
    location: 'Remote',
    status: 'active',
    joinedAt: '2026-11-29',
    lastActiveAt: '2026-11-30',
    activityCount: 1,
    reportsCount: 0,
  }),
  user({
    id: 'user-spammer',
    name: 'Daniel Marin',
    email: 'dm.offers@proton.me',
    role: 'seeker',
    location: 'București',
    status: 'banned',
    joinedAt: '2026-07-03',
    lastActiveAt: '2026-09-21',
    activityCount: 140,
    reportsCount: 6,
    history: [
      {
        date: '2026-09-21',
        action: 'banned',
        note: 'Conturi multiple folosite pentru spam.',
      },
    ],
  }),
  user({
    id: 'user-ioana',
    name: 'Ioana Dobre',
    email: 'ioana.dobre@outlook.com',
    role: 'seeker',
    location: 'Timișoara',
    status: 'active',
    joinedAt: '2026-09-02',
    lastActiveAt: '2026-11-28',
    activityCount: 8,
    reportsCount: 0,
  }),
  user({
    id: 'user-northwind',
    name: 'Northwind Labs',
    email: 'people@northwind.example',
    role: 'company',
    location: 'Berlin · Remote',
    status: 'active',
    joinedAt: '2026-04-11',
    lastActiveAt: '2026-11-28',
    activityCount: 5,
    reportsCount: 0,
  }),
];

/** Deterministic pseudo-random numbers so the demo charts stay stable. */
function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

export function demoMetrics(days: number): DailyMetric[] {
  const random = seeded(42);
  const today = new Date();
  return Array.from({ length: days }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (days - 1 - index));
    const weekend = date.getDay() === 0 || date.getDay() === 6;
    const trend = 1 + index / days;
    const factor = (weekend ? 0.6 : 1) * trend;
    return {
      date: date.toISOString().slice(0, 10),
      seekers: Math.round((18 + random() * 14) * factor),
      companies: Math.round((2 + random() * 4) * factor),
      applications: Math.round((90 + random() * 60) * factor),
    };
  });
}
