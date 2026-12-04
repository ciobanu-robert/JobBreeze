import { Job } from '../../../core/models/job';

export interface CardFact {
  icon: string;
  labelKey: string;
  value: string;
  highlight?: boolean;
}

const ESSENTIAL: string[] = [
  'profile.location',
  'browse.filtersRemoteModeLabel',
  'company.salary',
];

export function cardFacts(
  job: Job,
  essentialOnly = false,
): CardFact[] {
  const facts: CardFact[] = job.candidateProfile
    ? [
        {
          icon: '/assets/jobs/briefcase.svg',
          labelKey: 'cardProfile.appliedFor',
          value: job.workType,
        },
        {
          icon: '/assets/navigation/map-pin.svg',
          labelKey: 'profile.location',
          value: job.location,
        },
        {
          icon: '/assets/jobs/award.svg',
          labelKey: 'profile.experience',
          value: job.salary,
          highlight: true,
        },
      ]
    : [
        {
          icon: '/assets/navigation/map-pin.svg',
          labelKey: 'profile.location',
          value: job.location,
        },
        {
          icon: '/assets/jobs/briefcase.svg',
          labelKey: 'browse.filtersRemoteModeLabel',
          value: job.workType,
        },
        {
          icon: '/assets/ui/file-text.svg',
          labelKey: 'browse.filtersContractLabel',
          value: job.contract,
        },
        {
          icon: '/assets/ui/layers.svg',
          labelKey: 'browse.filtersSeniorityLabel',
          value: job.seniority,
        },
        {
          icon: '/assets/jobs/award.svg',
          labelKey: 'company.salary',
          value: job.salary,
          highlight: true,
        },
      ];
  return facts.filter(
    (fact) =>
      fact.value &&
      (!essentialOnly || ESSENTIAL.includes(fact.labelKey)),
  );
}
