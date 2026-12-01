import { Application } from '../../core/models/application';
import { Candidate } from '../../core/models/candidate';
import { Job } from '../../core/models/job';
import { CandidateProfile } from '../../core/models/profile';

export function candidateToProfile(
  candidate: Candidate,
): CandidateProfile {
  return {
    fullName: candidate.name,
    headline: candidate.headline,
    location: candidate.location,
    phone: candidate.phone,
    yearsOfExperience: candidate.experienceYears,
    about: candidate.summary,
    avatarUrl: null,
    links: candidate.links,
    experience: candidate.experience,
    education: candidate.education,
    projects: candidate.projects,
    certifications: candidate.certifications,
    skills: candidate.skills,
    languages: candidate.languages,
    cvFileName: candidate.cvFileName,
    coverLetter: candidate.coverLetter,
  };
}

export function candidateToJob(
  candidate: Candidate,
  experienceLabel: string,
): Job {
  return {
    id: candidate.id,
    avatarInitial: candidate.avatarInitial,
    title: candidate.name,
    company: candidate.headline,
    location: candidate.location,
    workType: candidate.jobTitle,
    contract: '',
    seniority: '',
    salary: `${candidate.experienceYears} ${experienceLabel}`,
    description: candidate.summary,
    tags: candidate.skills,
    benefits: [],
    appliedAt: candidate.appliedAt,
    candidateProfile: candidateToProfile(candidate),
  };
}

export function candidateToApplication(
  candidate: Candidate,
): Application {
  return {
    id: candidate.id,
    title: candidate.name,
    company: candidate.jobTitle,
    location: candidate.location,
    status: candidate.status,
    appliedAt: candidate.appliedAt,
  };
}
