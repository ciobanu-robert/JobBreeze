export type ProfileTab =
  | 'personal'
  | 'career'
  | 'documents'
  | 'company'
  | 'jobs'
  | 'team';

export type ProfileEntryKind =
  | 'experience'
  | 'education'
  | 'projects'
  | 'certifications';

export interface ProfileEntry {
  id: string;
  title: string;
  subtitle: string;
  startDate: string;
  endDate: string | null;
  description: string;
}

export interface ProfileLinks {
  linkedin: string;
  github: string;
  website: string;
}

export interface CandidateProfile {
  fullName: string;
  headline: string;
  location: string;
  phone: string;
  yearsOfExperience: number;
  about: string;
  avatarUrl: string | null;
  links: ProfileLinks;
  experience: ProfileEntry[];
  education: ProfileEntry[];
  projects: ProfileEntry[];
  certifications: ProfileEntry[];
  skills: string[];
  languages: string[];
  cvFileName: string | null;
  coverLetter: string;
}

export interface EntrySection {
  kind: ProfileEntryKind;
  icon: string;
  titleKey: string;
  hintKey: string;
  titleLabelKey: string;
  subtitleLabelKey: string;
}

export const PROFILE_ENTRY_SECTIONS: EntrySection[] = [
  {
    kind: 'experience',
    icon: '/assets/jobs/briefcase.svg',
    titleKey: 'profile.experience',
    hintKey: 'profile.experienceHint',
    titleLabelKey: 'profile.role',
    subtitleLabelKey: 'profile.company',
  },
  {
    kind: 'education',
    icon: '/assets/jobs/graduation-cap.svg',
    titleKey: 'profile.education',
    hintKey: 'profile.educationHint',
    titleLabelKey: 'profile.school',
    subtitleLabelKey: 'profile.degree',
  },
  {
    kind: 'projects',
    icon: '/assets/jobs/folder-code.svg',
    titleKey: 'profile.projects',
    hintKey: 'profile.projectsHint',
    titleLabelKey: 'profile.projectName',
    subtitleLabelKey: 'profile.technologies',
  },
  {
    kind: 'certifications',
    icon: '/assets/jobs/award.svg',
    titleKey: 'profile.certifications',
    hintKey: 'profile.certificationsHint',
    titleLabelKey: 'profile.certificationName',
    subtitleLabelKey: 'profile.issuer',
  },
];

export const EMPTY_PROFILE: CandidateProfile = {
  fullName: '',
  headline: '',
  location: '',
  phone: '',
  yearsOfExperience: 0,
  about: '',
  avatarUrl: null,
  links: {
    linkedin: '',
    github: '',
    website: '',
  },
  experience: [],
  education: [],
  projects: [],
  certifications: [],
  skills: [],
  languages: [],
  cvFileName: null,
  coverLetter: '',
};
