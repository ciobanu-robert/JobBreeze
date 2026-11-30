export type LanguageCode = 'en' | 'ro';

export interface LanguageDefinition {
  code: LanguageCode;
  label: string;
  flagCode: string;
  flag: string;
}

export const LANGUAGES: LanguageDefinition[] = [
  {
    code: 'en',
    label: 'English',
    flagCode: 'GB',
    flag: '/assets/flags/gb.svg',
  },
  {
    code: 'ro',
    label: 'Română',
    flagCode: 'RO',
    flag: '/assets/flags/ro.svg',
  },
];

export const DEFAULT_LANGUAGE: LanguageCode = 'en';

type TranslationDictionary = Record<string, string>;

export const TRANSLATIONS: Record<
  LanguageCode,
  TranslationDictionary
> = {
  en: {
    'header.chooseLanguage': 'Choose language',
    'header.toggleTheme': 'Toggle theme',

    'home.heroTitlePlain': 'Find the dream job more',
    'home.heroTitleHighlight': 'easily',
    'home.heroDescription':
      'Looking for a new job takes time and energy. ' +
      'JobBreeze helps you find roles that fit your ' +
      'skills, your interests, and the life you want ' +
      'to build.',

    'home.benefitsTitle': 'Why choose JobBreeze',
    'home.benefitsSubtitle':
      'A faster, friendlier way to find your next role',
    'home.benefits.matching.title': "Swipe, don't scroll",
    'home.benefits.matching.description':
      'Skip endless job boards. Swipe through roles ' +
      'picked for your skills and preferences in ' +
      'seconds.',
    'home.benefits.ai.title': 'Jobby AI on your side',
    'home.benefits.ai.description':
      'Get smart, personalized recommendations that ' +
      "learn what you're actually looking for.",
    'home.benefits.verified.title': 'Verified companies',
    'home.benefits.verified.description':
      'Every employer on JobBreeze is reviewed, so ' +
      "you always know who you're talking to.",
    'home.benefits.chat.title':
      'Talk directly, no middleman',
    'home.benefits.chat.description':
      'Match with a company and start chatting right ' +
      'away with no recruiters, no waiting.',
    'home.benefits.tracking.title':
      'Save and track everything',
    'home.benefits.tracking.description':
      'Bookmark jobs you love and follow every ' +
      'application from one simple dashboard.',
    'home.benefits.bothSides.title': 'Built for both sides',
    'home.benefits.bothSides.description':
      'One platform, two experiences: effortless ' +
      'swiping for seekers, powerful tools for ' +
      'companies.',

    'home.howItWorksTitle': 'How JobBreeze works',
    'home.howItWorksSubtitle':
      "Whether you're looking for work or looking to " +
      "hire, you'll be up and running in minutes.",
    'home.howItWorks.seekersLabel': 'For job seekers',
    'home.howItWorks.companiesLabel': 'For companies',
    'home.howItWorks.seekers.step1.title':
      'Create your profile',
    'home.howItWorks.seekers.step1.description':
      'Add your skills, experience, and what you are ' +
      'looking for. It takes just a few minutes.',
    'home.howItWorks.seekers.step2.title':
      'Swipe through curated jobs',
    'home.howItWorks.seekers.step2.description':
      'Browse roles matched to you and swipe right ' +
      'on the ones that catch your eye.',
    'home.howItWorks.seekers.step3.title': 'Match and chat',
    'home.howItWorks.seekers.step3.description':
      'When a company likes you back, start chatting ' +
      'directly inside JobBreeze.',
    'home.howItWorks.seekers.step4.title': 'Get hired',
    'home.howItWorks.seekers.step4.description':
      'Move from conversation to offer without ever ' +
      'leaving the app.',
    'home.howItWorks.companies.step1.title':
      'Set up your company profile',
    'home.howItWorks.companies.step1.description':
      'Showcase your team, culture, and open roles ' +
      'in a profile candidates can trust.',
    'home.howItWorks.companies.step2.title':
      'Post your openings',
    'home.howItWorks.companies.step2.description':
      'Publish a role in minutes and reach job ' +
      'seekers who match what you need.',
    'home.howItWorks.companies.step3.title':
      'Review matched candidates',
    'home.howItWorks.companies.step3.description':
      'See a curated stream of candidates who fit with' +
      'no sorting through hundreds of resumes.',
    'home.howItWorks.companies.step4.title':
      'Hire the right fit',
    'home.howItWorks.companies.step4.description':
      'Chat, interview, and hire directly, all from ' +
      'one dashboard.',

    'cta.login': 'Log in',
    'cta.register': 'Register',

    'jobCard.ariaLabel': 'Example job card',
    'jobCard.title': 'Product Designer',
    'jobCard.description':
      'Join a small team building tools people use ' +
      'every day. You will have room to do thoughtful ' +
      'work and make a visible difference.',
    'jobCard.company': 'Lumen Studio',
    'jobCard.location': 'Bucharest',
    'jobCard.workType': 'Hybrid',
    'jobCard.seniority': 'Mid-level',

    'auth.emailLabel': 'Email',
    'auth.passwordLabel': 'Password',
    'auth.showPassword': 'Show password',
    'auth.hidePassword': 'Hide password',

    'auth.login.title': 'Nice to see you back',
    'auth.login.subtitle': 'We are glad to see you return.',
    'auth.forgotPassword': 'Forgot password?',
    'auth.signIn': 'Sign in',
    'auth.noAccount': "Don't have an account?",
    'auth.signUp': 'Sign up',

    'auth.register.title': 'Welcome to JobBreeze',
    'auth.register.subtitle': 'The future of job hunting.',
    'auth.fullNameLabel': 'Full name',
    'auth.roleLabel': 'I am a',
    'auth.roleSeeker': 'Job seeker',
    'auth.roleCompany': 'Hiring company',
    'auth.roleAdmin': 'Admin',
    'auth.demoRoleLabel': 'Sign in as (demo)',
    'auth.demoRoleSeeker': 'Seeker',
    'auth.demoRoleCompany': 'Company',
    'auth.createAccount': 'Create account',
    'auth.haveAccount': 'Already have an account?',

    'auth.forgot.title': 'Reset your password',
    'auth.forgot.subtitle': "We'll email you a reset link.",
    'auth.sendResetLink': 'Send reset link',
    'auth.rememberPassword': 'Remember your password?',

    'auth.reset.title': 'Reset your password',
    'auth.reset.subtitle':
      'Choose a new password for your account.',
    'auth.newPasswordLabel': 'New password',
    'auth.updatePassword': 'Update password',
    'auth.backToSignIn': 'Back to sign in',

    'social.orContinueWith': 'or continue with',
    'social.google': 'Google',
    'social.apple': 'Apple',
    'social.facebook': 'Facebook',

    'nav.browse': 'Browse',
    'nav.applications': 'Applications',
    'nav.messages': 'Messages',
    'nav.jobbyAi': 'Jobby AI',
    'nav.profile': 'Profile',
    'nav.settings': 'Settings',
    'nav.signOut': 'Sign out',
    'nav.collapseSidebar': 'Collapse sidebar',
    'nav.expandSidebar': 'Expand sidebar',
    'nav.candidates': 'Candidates',
    'nav.shortlisted': 'Shortlisted',
    'nav.adminDashboard': 'Dashboard',
    'nav.adminModeration': 'Moderation',
    'nav.adminReports': 'Reports',
    'nav.adminUsers': 'Users',
    'nav.adminSettings': 'Settings',
    'job.moderationPending': 'Awaiting approval',
    'job.moderationRejected': 'Rejected',
    'admin.dashboardTitle': 'Dashboard',
    'admin.dashboardSubtitle': 'How JobBreeze is doing and what needs your attention.',
    'admin.days': 'days',
    'admin.kpiNewUsers': 'New users',
    'admin.kpiApplications': 'Applications',
    'admin.kpiPendingJobs': 'Jobs to review',
    'admin.kpiOpenReports': 'Open reports',
    'admin.viewQueue': 'Open queue',
    'admin.vsPrevious': 'vs previous period',
    'admin.chartSignups': 'New sign-ups',
    'admin.chartApplicationsDaily': 'Applications per day',
    'admin.chartApplicationsWeekly': 'Applications per week',
    'admin.seriesSeekers': 'Candidates',
    'admin.seriesCompanies': 'Companies',
    'admin.seriesApplications': 'Applications',
    'admin.attentionJobs': 'Waiting for approval',
    'admin.attentionReports': 'Latest reports',
    'admin.viewAll': 'View all',
    'admin.flags': 'flags',
    'admin.queueEmpty': 'All caught up, no jobs waiting for review.',
    'admin.reportsEmpty': 'No open reports. Nice!',
    'admin.nothingHere': 'Nothing here yet.',
    'admin.reason.spam': 'Spam',
    'admin.reason.fraud': 'Fraud',
    'admin.reason.inaccurate': 'Inaccurate',
    'admin.reason.offensive': 'Offensive',
    'admin.reason.other': 'Other',
    'admin.reason.harassment': 'Harassment',
    'admin.moderationTitle': 'Job moderation',
    'admin.moderationSubtitle': 'New and edited jobs go live only after you approve them.',
    'admin.moderation.pending': 'Pending',
    'admin.moderation.approved': 'Approved',
    'admin.moderation.rejected': 'Rejected',
    'admin.searchJobs': 'Search by title or company',
    'admin.submittedBy': 'Submitted by',
    'admin.flag.noSalary': 'No salary range, so candidates are less likely to apply.',
    'admin.flag.shortDescription': 'Very short description.',
    'admin.flag.externalContact': 'Asks candidates to get in touch outside JobBreeze.',
    'admin.flag.bannedKeyword': 'Contains a banned keyword.',
    'admin.rejectReasonPlaceholder': 'Why is it rejected?',
    'admin.rejection.misleading': 'Misleading information',
    'admin.rejection.scam': 'Scam or upfront payment',
    'admin.rejection.discriminatory': 'Discriminatory requirements',
    'admin.rejection.incomplete': 'Incomplete posting',
    'admin.rejection.duplicate': 'Duplicate posting',
    'admin.rejection.other': 'Other',
    'admin.notePlaceholder': 'Note for the company (optional)',
    'admin.confirmReject': 'Reject job',
    'admin.approve': 'Approve',
    'admin.reject': 'Reject',
    'admin.reopen': 'Back to queue',
    'admin.reportsTitle': 'Reports',
    'admin.reportsSubtitle': 'Reports from candidates and companies, grouped by the reported content.',
    'admin.reportStatus.open': 'Open',
    'admin.reportStatus.resolved': 'Resolved',
    'admin.reportStatus.dismissed': 'Dismissed',
    'admin.searchReports': 'Search content or reporter',
    'admin.targetFilter.all': 'All',
    'admin.targetFilter.job': 'Jobs',
    'admin.targetFilter.candidate': 'Candidates',
    'admin.target.job': 'Job',
    'admin.target.candidate': 'Candidate',
    'admin.targetFilter.conversation': 'Conversations',
    'admin.target.conversation': 'Conversation',
    'admin.view.job': 'View job',
    'admin.view.candidate': 'View profile',
    'admin.view.conversation': 'View conversation',
    'admin.evidenceSnapshot': 'Copy of the conversation from the moment it was reported. Messages from the reported account are highlighted.',
    'admin.evidenceEmpty': 'No messages.',
    'admin.evidenceExperience': 'Experience',
    'admin.evidenceEducation': 'Education',
    'admin.evidenceSkills': 'Skills',
    'admin.evidenceBenefits': 'Benefits',
    'admin.reportsCount': 'reports',
    'admin.decision.dismissed': 'Dismiss',
    'admin.decision.removed': 'Remove content',
    'admin.decision.warned': 'Warn owner',
    'admin.decision.suspended': 'Suspend owner',
    'admin.decisionHint.dismissed': 'Closes the reports without action. The content stays up.',
    'admin.decisionHint.removed': 'Takes the content offline and closes every open report about it.',
    'admin.decisionHint.warned': 'Sends a warning to the account owner and closes the reports.',
    'admin.decisionHint.suspended': 'Suspends the owner for 7 days and closes the reports.',
    'admin.confirm': 'Confirm',
    'admin.viewUser': 'View in users',
    'admin.usersTitle': 'Users',
    'admin.usersSubtitle': 'Every candidate and company account on JobBreeze.',
    'admin.roleFilter.all': 'All',
    'admin.roleFilter.seeker': 'Candidates',
    'admin.roleFilter.company': 'Companies',
    'admin.searchUsers': 'Search by name or email',
    'admin.userStatus.all': 'Any status',
    'admin.userStatus.active': 'Active',
    'admin.userStatus.warned': 'Warned',
    'admin.userStatus.suspended': 'Suspended',
    'admin.userStatus.banned': 'Banned',
    'admin.role.seeker': 'Candidate',
    'admin.role.company': 'Company',
    'admin.joined': 'Joined',
    'admin.lastActive': 'Last active',
    'admin.jobsPublished': 'Jobs published',
    'admin.applicationsSent': 'Applications sent',
    'admin.suspendedUntil': 'Suspended until',
    'admin.history': 'Account history',
    'admin.historyAction.joined': 'Joined JobBreeze',
    'admin.historyAction.warned': 'Warned',
    'admin.historyAction.suspended': 'Suspended',
    'admin.historyAction.banned': 'Banned',
    'admin.historyAction.reactivated': 'Reactivated',
    'admin.historyAction.contentRemoved': 'Content removed',
    'admin.userAction.warn': 'Warn',
    'admin.userAction.suspend7': 'Suspend 7 days',
    'admin.userAction.suspend30': 'Suspend 30 days',
    'admin.userAction.ban': 'Ban permanently',
    'admin.reasonPlaceholder': 'Reason (visible in the account history)',
    'admin.reactivate': 'Reactivate account',
    'admin.noUsers': 'No users match these filters.',
    'admin.settingsTitle': 'Settings',
    'admin.settingsHint.account': 'How you appear to the team and where you get emails.',
    'admin.settingsHint.notifications': 'Choose what JobBreeze emails you about.',
    'admin.accountName': 'Display name',
    'admin.saveChanges': 'Save changes',
    'admin.setting.notifyNewReports': 'Email me about new reports',

    'browse.title': 'Browse jobs',
    'browse.filters': 'Filters',
    'browse.filtersCloseAria': 'Close filters',
    'browse.filtersLocationLabel': 'Location',
    'browse.filtersLocationPlaceholder': 'City or country',
    'browse.filtersRemoteModeLabel': 'Remote mode',
    'browse.filtersContractLabel': 'Contract',
    'browse.filtersSeniorityLabel': 'Seniority',
    'browse.filtersSalaryMinLabel': 'Salary min (€)',
    'browse.filtersAny': 'Any',
    'browse.filtersClear': 'Clear',
    'browse.filtersApply': 'Apply',
    'browse.remoteModeRemote': 'Remote',
    'browse.remoteModeHybrid': 'Hybrid',
    'browse.remoteModeOnSite': 'On-site',
    'browse.contractFullTime': 'Full-time',
    'browse.contractPartTime': 'Part-time',
    'browse.contractContract': 'Contract',
    'browse.contractInternship': 'Internship',
    'browse.seniorityJunior': 'Junior',
    'browse.seniorityMid': 'Mid-level',
    'browse.senioritySenior': 'Senior',
    'browse.seniorityLead': 'Lead',
    'browse.emptyTitle': 'No more jobs. Come back soon!',
    'browse.refresh': 'Refresh',

    'candidates.title': 'Discover candidates',
    'candidates.applications': 'applications',
    'candidates.shortlist': 'Shortlist',
    'candidates.reject': 'Reject',
    'candidates.yearsExperience': 'years experience',
    'candidates.emptySwipe':
      "You've reviewed every candidate.",
    'candidates.filtersTitle': 'Candidate filters',
    'candidates.filtersJobLabel': 'Job',
    'candidates.filtersAllJobs': 'All jobs',
    'candidates.filtersStatusLabel': 'Status',
    'candidates.filtersAnyStatus': 'Any status',
    'candidates.filtersExperienceLabel': 'Experience',
    'candidates.filtersAnyExperience': 'Any experience',
    'candidates.experienceEntry': '0–1 years',
    'candidates.experienceMid': '2–4 years',
    'candidates.experienceSenior': '5+ years',
    'candidates.filtersSkillLabel': 'Skill',
    'candidates.filtersSkillPlaceholder': 'e.g. React',

    'applications.title': 'Applications',
    'applications.statTotal': 'Total',
    'applications.statPending': 'Pending',
    'applications.statShortlisted': 'Shortlisted',
    'applications.statAccepted': 'Accepted',
    'applications.statusPending': 'pending',
    'applications.statusShortlisted': 'shortlisted',
    'applications.statusRejected': 'rejected',
    'applications.statusAccepted': 'accepted',
    'applications.openChat': 'Open chat',
    'applications.appliedOn': 'Applied on',
    'applications.emptyTitle':
      'You have no applications yet.',
    'shortlisted.title': 'Shortlisted candidates',
    'shortlisted.statShortlisted': 'Shortlisted',
    'shortlisted.statJobs': 'Open roles',
    'shortlisted.statPending': 'To review',
    'shortlisted.statRejected': 'Rejected',
    'shortlisted.emptyTitle':
      'No shortlisted candidates yet. Swipe right on the candidates you like.',

    'swipeCard.like': 'Like',
    'swipeCard.nope': 'Nope',
    'swipeCard.save': 'Saved',
    'swipeCard.rejectAria': 'Skip this job',
    'swipeCard.bookmarkAria': 'Save this job',
    'swipeCard.likeAria': 'Like this job',
    'swipeCard.flagAria': 'Report this job',
    'swipeCard.undoAria': 'Undo last swipe',
    'swipeCard.viewProfile': 'More',
    'swipeCard.backToCard': 'Back',
    'job.applicantsOne': '1 applicant',
    'job.publishedOn': 'Published on',
    'job.applicantsFew': '{count} applicants',
    'job.applicantsMany': '{count} applicants',
    'cardProfile.about': 'About',
    'cardProfile.aboutJob': 'About the job',
    'cardProfile.founded': 'Founded in',
    'cardProfile.languages': 'Languages',
    'cardProfile.benefits': 'Benefits',
    'cardProfile.contact': 'Contact & links',
    'cardProfile.employees': 'employees',
    'cardProfile.details': 'Details',
    'cardProfile.appliedFor': 'Applied for',

    'report.title': 'Report job',
    'report.closeAria': 'Close',
    'report.reasonLabel': 'Reason',
    'report.reasonPlaceholder': 'Choose a reason',
    'report.reasonSpam': 'Spam or duplicate',
    'report.reasonFraud': 'Scam or fraud',
    'report.reasonInaccurate': 'Misleading information',
    'report.reasonOffensive': 'Offensive or discriminatory',
    'report.reasonOther': 'Other',
    'report.reasonHarassment': 'Harassment or abusive behavior',
    'report.titleConversation': 'Report conversation',
    'report.detailsPlaceholderConversation': 'Tell us what happened in this conversation',
    'report.successTextConversation': 'Our team will review this conversation. Thanks for helping keep JobBreeze safe.',
    'report.detailsLabel': 'Details (optional)',
    'report.detailsPlaceholder':
      "Tell us what's wrong with this job",
    'report.submit': 'Submit',
    'report.successTitle': 'Thanks for letting us know',
    'report.successText':
      'Our team will review this job. We apologize for the inconvenience.',
    'report.done': 'Done',
    'report.titleCandidate': 'Report candidate',
    'report.detailsPlaceholderCandidate':
      "Tell us what's wrong with this profile",
    'report.successTextCandidate':
      'Our team will review this profile. We apologize for the inconvenience.',

    'messages.title': 'Messages',
    'messages.reportAria': 'Report conversation',
    'messages.reported': 'Reported',
    'messages.subtitle': 'Your opportunity conversations',
    'messages.searchPlaceholder': 'Search companies...',
    'messages.noResults': 'No conversations found',
    'messages.you': 'You',
    'messages.emptyThread':
      'Select a conversation to start chatting',
    'messages.inputPlaceholder': 'Write a message...',
    'messages.sendAria': 'Send message',
    'messages.backAria': 'Back to conversations',
    'messages.attachAria': 'Attach files',
    'messages.removeAttachmentAria': 'Remove attachment',
    'messages.attachment': 'Attachment',
    'messages.attachTooLarge':
      'Each file must be smaller than 10 MB.',
    'messages.attachTooMany':
      'You can attach up to 5 files at a time.',

    'jobby.title': 'Jobby AI',
    'jobby.subtitle': 'Your AI career sidekick',
    'jobby.newChat': 'New chat',
    'jobby.searchPlaceholder': 'Search chats...',
    'jobby.emptyList':
      'Start chatting with Jobby and your conversations will show up here.',
    'jobby.greeting':
      "Hi! I'm Jobby. I already know your profile, so how can I help?",
    'jobby.inputPlaceholder': 'Ask Jobby anything...',
    'jobby.typing': 'Jobby is typing',
    'jobby.backAria': 'Back to chats',
    'jobby.suggestionCv': 'Can you review my CV?',
    'jobby.suggestionInterview':
      'Help me prepare for an interview',
    'jobby.suggestionJobs': 'Which jobs fit me best?',

    'footer.contact': 'Contact',
    'footer.rightsReserved': 'All rights reserved.',

    'legal.backHome': 'Back to home',

    'contact.title': 'Contact',
    'contact.intro':
      'Have a question, feedback, or a partnership ' +
      "idea? We'd love to hear from you.",
    'contact.s1Heading': 'Get in touch',
    'contact.s1Body':
      'Email us at hello@jobbreeze.app and we will ' +
      'get back to you within one business day.',



    'profile.title': 'Profile',
    'profile.save': 'Save profile',
    'profile.changePhoto': 'Change photo',
    'profile.tabPersonal': 'Personal details',
    'profile.tabCareer': 'Career & skills',
    'profile.tabDocuments': 'CV & documents',
    'profile.add': 'Add',
    'profile.basicInfo': 'Basic info',
    'profile.fullName': 'Full name',
    'profile.headline': 'Headline',
    'profile.location': 'Location',
    'profile.phone': 'Phone',
    'profile.years': 'Years of experience',
    'profile.about': 'About',
    'profile.links': 'Links',
    'profile.experience': 'Experience',
    'profile.education': 'Education',
    'profile.projects': 'Projects',
    'profile.certifications': 'Certifications',
    'profile.skills': 'Skills',
    'profile.experienceHint':
      'Add the roles you have worked in.',
    'profile.educationHint':
      'Add your studies, from high school to university.',
    'profile.projectsHint':
      "Show what you've built. Personal or " +
      'academic projects count too.',
    'profile.certificationsHint':
      'Optional: add diplomas or online certificates.',
    'profile.role': 'Role',
    'profile.company': 'Company',
    'profile.school': 'School',
    'profile.degree': 'Degree & field',
    'profile.projectName': 'Project name',
    'profile.technologies': 'Technologies',
    'profile.certificationName': 'Certification',
    'profile.issuer': 'Issued by',
    'profile.startDate': 'Start date',
    'profile.endDate': 'End date',
    'profile.current': 'Ongoing',
    'profile.present': 'Present',
    'profile.description': 'Description',
    'profile.cancel': 'Cancel',
    'profile.saveEntry': 'Save',
    'profile.edit': 'Edit',
    'profile.delete': 'Delete',
    'profile.skillPlaceholder':
      'Add a skill and press Enter',
    'profile.addSkill': 'Add skill',
    'profile.languages': 'Languages',
    'profile.languagePlaceholder':
      'e.g. English C1, then press Enter',
    'profile.addLanguage': 'Add language',
    'profile.removeSkill': 'Remove',
    'profile.cv': 'CV',
    'profile.cvDropTitle':
      'Drag your CV here or click to upload',
    'profile.cvDropHint': 'PDF, DOC or DOCX · max 5 MB',
    'profile.cvUploaded':
      'Recruiters will see this file when you apply.',
    'profile.cvReplace': 'Replace',
    'profile.cvInvalidType':
      'Only PDF, DOC or DOCX files are allowed.',
    'profile.cvTooLarge': 'The file is larger than 5 MB.',
    'profile.coverLetter': 'Cover letter',
    'profile.coverLetterHint':
      'A default letter sent with your applications.',
    'profile.tabCompany': 'Company details',
    'profile.tabJobs': 'Job postings',
    'profile.tabTeam': 'Team & access',
    'team.title': 'Team members',
    'team.hint':
      'Create accounts for HR, hiring managers and ' +
      'recruiters and choose exactly what each one can do.',
    'team.search': 'Search by name, email or title',
    'team.status.all': 'All',
    'team.status.active': 'Active',
    'team.status.invited': 'Invited',
    'team.status.suspended': 'Suspended',
    'team.you': '(you)',
    'team.invitedOn': 'Invitation sent on',
    'team.lastActive': 'Last active on',
    'team.allJobs': 'All jobs',
    'team.selectedJobs': 'Only selected jobs',
    'team.noJobsAssigned': 'No jobs assigned',
    'team.resend': 'Resend invitation',
    'team.suspend': 'Suspend access',
    'team.reactivate': 'Restore access',
    'team.confirmRemove': 'Remove this member?',
    'team.empty': 'No members match your search.',
    'team.noticeInvited': 'Invitation sent to {value}.',
    'team.noticeUpdated': "{value}'s access was updated.",
    'team.noticeSuspended': "{value}'s access was suspended.",
    'team.noticeReactivated': "{value}'s access was restored.",
    'team.noticeResent': 'Invitation resent to {value}.',
    'team.noticeRemoved': '{value} was removed from the team.',
    'team.inviteTitle': 'Invite a team member',
    'team.inviteHint':
      "They'll get an email to set a password and join " +
      'your company account.',
    'team.editTitle': 'Edit access',
    'team.editHint':
      'Changes apply the next time they open JobBreeze.',
    'team.jobTitle': 'Job title',
    'team.jobTitleHint': 'e.g. Engineering Manager',
    'team.email': 'Work email',
    'team.emailInvalid': 'Enter a valid email address.',
    'team.emailTaken': 'This person is already on your team.',
    'team.externalDomain':
      "This email isn't on your company domain. Make sure " +
      'you trust this person before inviting them.',
    'team.permissions': 'Permissions',
    'team.owner': 'Owner',
    'team.fullAccess': 'Full access',
    'team.permissionCount': '{count} permissions',
    'team.selectAll': 'Select all',
    'team.clearAll': 'Clear all',
    'team.noPermissions': 'Pick at least one permission.',
    'team.group.jobs': 'Jobs',
    'team.group.candidates': 'Candidates',
    'team.group.company': 'Company',
    'team.perm.jobs.create': 'Publish jobs',
    'team.perm.jobs.edit': 'Edit jobs',
    'team.perm.jobs.delete': 'Close & delete jobs',
    'team.perm.candidates.view': 'See candidates',
    'team.perm.candidates.message': 'Message candidates',
    'team.perm.candidates.decide': 'Accept & reject',
    'team.perm.company.edit': 'Edit company profile',
    'team.perm.team.manage': 'Manage team',
    'team.permHint.jobs.create': 'Create new job postings.',
    'team.permHint.jobs.edit':
      'Change title, salary, description and benefits.',
    'team.permHint.jobs.delete':
      'Take a job offline or remove it for good.',
    'team.permHint.candidates.view':
      'Open profiles, CVs and applications.',
    'team.permHint.candidates.message':
      'Start and reply to chats with candidates.',
    'team.permHint.candidates.decide':
      'Move candidates forward or reject them.',
    'team.permHint.company.edit':
      'Update company details, links and perks.',
    'team.permHint.team.manage':
      'Invite, edit, suspend and remove members.',
    'team.jobAccess': 'Job access',
    'team.untitledJob': 'Untitled job',
    'team.noJobs': 'You have no job postings yet.',
    'team.save': 'Save changes',
    'team.sendInvite': 'Send invitation',
    'company.info': 'Company info',
    'company.name': 'Company name',
    'company.industry': 'Industry',
    'company.location': 'Headquarters',
    'company.size': 'Company size',
    'company.about': 'About the company',
    'company.openJobs': 'open positions',
    'company.jobs': 'Open positions',
    'company.jobsHint':
      'No jobs yet. Add your first posting to start receiving candidates.',
    'company.jobTitle': 'Job title',
    'company.salary': 'Salary range',
    'company.tags': 'Required skills',
    'company.publish': 'Publish job',
    'company.founded': 'Founded in',
    'company.benefits': 'Benefits',
    'company.benefitPlaceholder':
      'Add a benefit and press Enter',
    'company.addBenefit': 'Add benefit',

    'settings.title': 'Settings',
    'settings.backToProfile': 'Back to profile',
    'settings.subtitle':
      'Manage your account, security and data.',
    'settings.navAccount': 'Account',
    'settings.navAppearance': 'Appearance',
    'settings.navSecurity': 'Security',
    'settings.navNotifications': 'Notifications',
    'settings.navPrivacy': 'Privacy',
    'settings.navData': 'Your data',
    'settings.accountHint': 'Your sign-in details.',
    'settings.email': 'Email address',
    'settings.changeEmail': 'Change email',
    'settings.appearanceHint':
      'Theme and language preferences.',
    'settings.theme': 'Theme',
    'settings.light': 'Light',
    'settings.dark': 'Dark',
    'settings.language': 'Language',
    'settings.passwordTitle': 'Change password',
    'settings.passwordHint': 'Keep your account protected.',
    'settings.newPassword': 'New password',
    'settings.changePassword': 'Change password',
    'settings.sessionsHint':
      'Sign out of devices you no longer use.',
    'settings.signOutAll': 'Sign out of all devices',
    'settings.notificationsHint':
      'Choose what we send you.',
    'settings.newMatches': 'New matches',
    'settings.applicationUpdates': 'Application updates',
    'settings.jobRecommendations': 'Job recommendations',
    'settings.productNews': 'Product news',
    'settings.privacyHint':
      'Control how you appear to companies.',
    'settings.discoverable':
      'Let companies discover my profile',
    'settings.showPhone':
      'Show my phone number to companies',
    'settings.dataHint':
      'Download or remove everything we store.',
    'settings.downloadData': 'Download my data',
    'settings.deleteTitle': 'Delete account',
    'settings.deleteHint':
      'This removes your profile, applications and ' +
      'chats forever.',
    'settings.deleteAccount': 'Delete my account',

    'onboarding.step': 'Step',
    'onboarding.of': 'of',
    'onboarding.cvTitle': 'Upload your CV',
    'onboarding.personalTitle': 'Personal info',
    'onboarding.backgroundTitle': 'Background',
    'onboarding.coverTitle': 'Cover letter',
    'onboarding.extract': 'Extract data with Jobby',
    'onboarding.extracting': 'Jobby is reading your CV…',
    'onboarding.extracted':
      'Done! Jobby filled in your profile. ' +
      'Check the next steps.',
    'onboarding.coverPlaceholder':
      "Write about who you are, what drives you, what you're " +
      'looking for…',
    'onboarding.back': 'Back',
    'onboarding.skip': 'Skip',
    'onboarding.next': 'Next',
    'onboarding.finish': 'Finish',

    'companyOnboarding.verifyTitle': 'Verify your company',
    'companyOnboarding.profileTitle': 'Company profile',
    'companyOnboarding.recruiterTitle': 'About you',
    'companyOnboarding.cultureTitle': 'Culture & perks',
    'companyOnboarding.verifyIntro':
      'To keep JobBreeze free of fake listings, every ' +
      'company is checked against the official ANAF ' +
      'registry before it can post jobs.',
    'companyOnboarding.cuiLabel': 'Tax ID (CUI / CIF)',
    'companyOnboarding.verify': 'Verify',
    'companyOnboarding.verifying': 'Checking…',
    'companyOnboarding.verifyHint':
      'You can enter it with or without the RO prefix. ' +
      'We only read public data: legal name, address ' +
      'and registration status.',
    'companyOnboarding.error.invalid':
      "This doesn't look like a valid CUI. Check the " +
      'digits and try again.',
    'companyOnboarding.error.notFound':
      'No company with this CUI was found in the ANAF ' +
      'registry.',
    'companyOnboarding.error.unavailable':
      "We couldn't reach the ANAF registry right now. " +
      'Please try again in a moment.',
    'companyOnboarding.status.active': 'Active',
    'companyOnboarding.status.inactive': 'Inactive',
    'companyOnboarding.status.deregistered': 'Deregistered',
    'companyOnboarding.notActive':
      'Only active companies can recruit on JobBreeze.',
    'companyOnboarding.regNo': 'Trade register no.',
    'companyOnboarding.registered': 'Registered on',
    'companyOnboarding.address': 'Registered address',
    'companyOnboarding.change': 'Use a different CUI',
    'companyOnboarding.profileIntro':
      'We pre-filled what we found in the registry. ' +
      'Change the name to the brand candidates know you by.',
    'companyOnboarding.recruiterIntro':
      'Candidates will see who they are talking to. ' +
      'Use your work email so we can link you to the company.',
    'companyOnboarding.jobRole': 'Your role',
    'companyOnboarding.jobRoleHint': 'e.g. HR Manager',
    'companyOnboarding.workEmail': 'Work email',
    'companyOnboarding.emailMatch':
      "Your email domain matches the company's website.",
    'companyOnboarding.emailFree':
      'Personal email addresses (Gmail, Yahoo…) make it ' +
      'harder for us to confirm you work here. Use your ' +
      'company email if you can.',
    'companyOnboarding.emailOther':
      "Your email domain differs from the company's " +
      'website. We may ask for extra confirmation.',
    'companyOnboarding.authorized':
      'I confirm that I work for',
    'companyOnboarding.authorizedSuffix':
      'and I am authorized to recruit on its behalf.',
    'companyOnboarding.cultureIntro':
      'Help candidates picture what working with you ' +
      'looks like. You can change this later.',
    'companyOnboarding.workModel': 'Main work model',
    'companyOnboarding.workModel.On-site': 'On-site',
    'companyOnboarding.workModel.Hybrid': 'Hybrid',
    'companyOnboarding.workModel.Remote': 'Remote',
    'companyOnboarding.perks': 'Company-wide perks',
  },
  ro: {
    'header.chooseLanguage': 'Alege limba',
    'header.toggleTheme': 'Schimbă tema',

    'home.heroTitlePlain': 'Găsește jobul de vis mai',
    'home.heroTitleHighlight': 'ușor',
    'home.heroDescription':
      'Căutarea unui job nou necesită timp și energie. ' +
      'JobBreeze te ajută să găsești roluri potrivite ' +
      'abilităților, intereselor tale și vieții pe care ' +
      'vrei să o construiești.',

    'home.benefitsTitle': 'De ce să alegi JobBreeze',
    'home.benefitsSubtitle':
      'Un mod mai rapid și mai prietenos de a-ți ' +
      'găsi următorul job.',
    'home.benefits.matching.title':
      'Dă swipe, nu mai derula',
    'home.benefits.matching.description':
      'Uită de joburile fără sfârșit. Vezi roluri ' +
      'alese după abilitățile și preferințele tale, ' +
      'în câteva secunde.',
    'home.benefits.ai.title': 'Jobby AI de partea ta',
    'home.benefits.ai.description':
      'Primești recomandări inteligente și ' +
      'personalizate, care învață ce cauți cu ' +
      'adevărat.',
    'home.benefits.verified.title': 'Companii verificate',
    'home.benefits.verified.description':
      'Fiecare angajator de pe JobBreeze este ' +
      'verificat, ca să știi mereu cu cine vorbești.',
    'home.benefits.chat.title':
      'Vorbești direct, fără intermediari',
    'home.benefits.chat.description':
      'Te potrivești cu o companie și poți începe ' +
      'conversația imediat. Fără recrutori, fără ' +
      'așteptare.',
    'home.benefits.tracking.title':
      'Salvezi și urmărești totul',
    'home.benefits.tracking.description':
      'Salvează joburile care îți plac și urmărește ' +
      'fiecare candidatură dintr-un singur loc.',
    'home.benefits.bothSides.title':
      'Gândit pentru ambele părți',
    'home.benefits.bothSides.description':
      'O singură platformă, două experiențe: swipe ' +
      'simplu pentru candidați, instrumente ' +
      'puternice pentru companii.',

    'home.howItWorksTitle': 'Cum funcționează JobBreeze',
    'home.howItWorksSubtitle':
      'Fie că cauți un job sau vrei să angajezi, ' +
      'ești gata în câteva minute.',
    'home.howItWorks.seekersLabel': 'Pentru candidați',
    'home.howItWorks.companiesLabel': 'Pentru companii',
    'home.howItWorks.seekers.step1.title':
      'Creează-ți profilul',
    'home.howItWorks.seekers.step1.description':
      'Adaugă-ți abilitățile, experiența și ce ' +
      'anume cauți. Durează doar câteva minute.',
    'home.howItWorks.seekers.step2.title':
      'Vezi joburi alese pentru tine',
    'home.howItWorks.seekers.step2.description':
      'Explorează roluri potrivite ție și dă swipe ' +
      'la dreapta celor care îți plac.',
    'home.howItWorks.seekers.step3.title':
      'Te potrivești și discuți',
    'home.howItWorks.seekers.step3.description':
      'Când o companie te apreciază și ea, poți ' +
      'începe o conversație direct în JobBreeze.',
    'home.howItWorks.seekers.step4.title': 'Fii angajat',
    'home.howItWorks.seekers.step4.description':
      'Treci de la conversație la ofertă fără să ' +
      'părăsești aplicația.',
    'home.howItWorks.companies.step1.title':
      'Configurează profilul companiei',
    'home.howItWorks.companies.step1.description':
      'Prezintă-ți echipa, cultura și rolurile ' +
      'deschise într-un profil de încredere pentru ' +
      'candidați.',
    'home.howItWorks.companies.step2.title':
      'Publică rolurile deschise',
    'home.howItWorks.companies.step2.description':
      'Publică un rol în câteva minute și ajungi la ' +
      'candidați potriviți nevoilor tale.',
    'home.howItWorks.companies.step3.title':
      'Analizează candidații potriviți',
    'home.howItWorks.companies.step3.description':
      'Vezi un flux de candidați deja filtrați. ' +
      'Fără să treci prin sute de CV-uri.',
    'home.howItWorks.companies.step4.title':
      'Angajează persoana potrivită',
    'home.howItWorks.companies.step4.description':
      'Discută, intervievează și angajează direct, ' +
      'dintr-un singur loc.',

    'cta.login': 'Autentificare',
    'cta.register': 'Înregistrare',

    'jobCard.ariaLabel': 'Exemplu de anunț de job',
    'jobCard.title': 'Product Designer',
    'jobCard.description':
      'Alătură-te unei echipe mici care construiește ' +
      'instrumente folosite zilnic. Vei avea spațiu ' +
      'pentru muncă atentă și pentru a face o diferență ' +
      'vizibilă.',
    'jobCard.company': 'Lumen Studio',
    'jobCard.location': 'București',
    'jobCard.workType': 'Hibrid',
    'jobCard.seniority': 'Mid-level',

    'auth.emailLabel': 'Email',
    'auth.passwordLabel': 'Parolă',
    'auth.showPassword': 'Arată parola',
    'auth.hidePassword': 'Ascunde parola',

    'auth.login.title': 'Bine ai revenit',
    'auth.login.subtitle': 'Ne bucurăm că te-ai întors.',
    'auth.forgotPassword': 'Ai uitat parola?',
    'auth.signIn': 'Autentificare',
    'auth.noAccount': 'Nu ai cont?',
    'auth.signUp': 'Înregistrează-te',

    'auth.register.title': 'Bun venit pe JobBreeze',
    'auth.register.subtitle':
      'Viitorul căutării unui loc de muncă.',
    'auth.fullNameLabel': 'Nume complet',
    'auth.roleLabel': 'Sunt',
    'auth.roleSeeker': 'Căutător de job',
    'auth.roleCompany': 'Companie angajatoare',
    'auth.roleAdmin': 'Admin',
    'auth.demoRoleLabel': 'Intră ca (demo)',
    'auth.demoRoleSeeker': 'Candidat',
    'auth.demoRoleCompany': 'Companie',
    'auth.createAccount': 'Creează cont',
    'auth.haveAccount': 'Ai deja un cont?',

    'auth.forgot.title': 'Resetează-ți parola',
    'auth.forgot.subtitle':
      'Îți vom trimite un link de resetare pe email.',
    'auth.sendResetLink': 'Trimite link de resetare',
    'auth.rememberPassword': 'Îți amintești parola?',

    'auth.reset.title': 'Resetează-ți parola',
    'auth.reset.subtitle':
      'Alege o parolă nouă pentru contul tău.',
    'auth.newPasswordLabel': 'Parolă nouă',
    'auth.updatePassword': 'Actualizează parola',
    'auth.backToSignIn': 'Înapoi la autentificare',

    'social.orContinueWith': 'sau continuă cu',
    'social.google': 'Google',
    'social.apple': 'Apple',
    'social.facebook': 'Facebook',

    'nav.browse': 'Explorează',
    'nav.applications': 'Candidaturi',
    'nav.messages': 'Mesaje',
    'nav.jobbyAi': 'Jobby AI',
    'nav.profile': 'Profil',
    'nav.settings': 'Setări',
    'nav.signOut': 'Deconectare',
    'nav.collapseSidebar': 'Restrânge meniul',
    'nav.expandSidebar': 'Extinde meniul',
    'nav.candidates': 'Candidați',
    'nav.shortlisted': 'Preselectați',
    'nav.adminDashboard': 'Dashboard',
    'nav.adminModeration': 'Moderare',
    'nav.adminReports': 'Rapoarte',
    'nav.adminUsers': 'Utilizatori',
    'nav.adminSettings': 'Setări',
    'job.moderationPending': 'În așteptarea aprobării',
    'job.moderationRejected': 'Respins',
    'admin.dashboardTitle': 'Dashboard',
    'admin.dashboardSubtitle': 'Cum merge JobBreeze și ce are nevoie de atenția ta.',
    'admin.days': 'zile',
    'admin.kpiNewUsers': 'Utilizatori noi',
    'admin.kpiApplications': 'Aplicări',
    'admin.kpiPendingJobs': 'Joburi de verificat',
    'admin.kpiOpenReports': 'Rapoarte deschise',
    'admin.viewQueue': 'Deschide coada',
    'admin.vsPrevious': 'față de perioada anterioară',
    'admin.chartSignups': 'Înregistrări noi',
    'admin.chartApplicationsDaily': 'Aplicări pe zi',
    'admin.chartApplicationsWeekly': 'Aplicări pe săptămână',
    'admin.seriesSeekers': 'Candidați',
    'admin.seriesCompanies': 'Companii',
    'admin.seriesApplications': 'Aplicări',
    'admin.attentionJobs': 'Așteaptă aprobare',
    'admin.attentionReports': 'Ultimele rapoarte',
    'admin.viewAll': 'Vezi tot',
    'admin.flags': 'semnale',
    'admin.queueEmpty': 'Totul e la zi, niciun job nu așteaptă verificare.',
    'admin.reportsEmpty': 'Niciun raport deschis. Super!',
    'admin.nothingHere': 'Nimic aici încă.',
    'admin.reason.spam': 'Spam',
    'admin.reason.fraud': 'Fraudă',
    'admin.reason.inaccurate': 'Informații false',
    'admin.reason.offensive': 'Ofensator',
    'admin.reason.other': 'Altceva',
    'admin.reason.harassment': 'Hărțuire',
    'admin.moderationTitle': 'Moderare joburi',
    'admin.moderationSubtitle': 'Joburile noi și cele editate apar public doar după ce le aprobi.',
    'admin.moderation.pending': 'În așteptare',
    'admin.moderation.approved': 'Aprobate',
    'admin.moderation.rejected': 'Respinse',
    'admin.searchJobs': 'Caută după titlu sau companie',
    'admin.submittedBy': 'Trimis de',
    'admin.flag.noSalary': 'Fără interval salarial, așa că candidații aplică mai rar.',
    'admin.flag.shortDescription': 'Descriere foarte scurtă.',
    'admin.flag.externalContact': 'Cere candidaților să ia legătura în afara JobBreeze.',
    'admin.flag.bannedKeyword': 'Conține un cuvânt interzis.',
    'admin.rejectReasonPlaceholder': 'De ce îl respingi?',
    'admin.rejection.misleading': 'Informații înșelătoare',
    'admin.rejection.scam': 'Țeapă sau plată în avans',
    'admin.rejection.discriminatory': 'Cerințe discriminatorii',
    'admin.rejection.incomplete': 'Anunț incomplet',
    'admin.rejection.duplicate': 'Anunț duplicat',
    'admin.rejection.other': 'Altceva',
    'admin.notePlaceholder': 'Notă pentru companie (opțional)',
    'admin.confirmReject': 'Respinge jobul',
    'admin.approve': 'Aprobă',
    'admin.reject': 'Respinge',
    'admin.reopen': 'Înapoi în coadă',
    'admin.reportsTitle': 'Rapoarte',
    'admin.reportsSubtitle': 'Rapoartele candidaților și companiilor, grupate după conținutul raportat.',
    'admin.reportStatus.open': 'Deschise',
    'admin.reportStatus.resolved': 'Rezolvate',
    'admin.reportStatus.dismissed': 'Respinse',
    'admin.searchReports': 'Caută conținut sau autor',
    'admin.targetFilter.all': 'Toate',
    'admin.targetFilter.job': 'Joburi',
    'admin.targetFilter.candidate': 'Candidați',
    'admin.target.job': 'Job',
    'admin.target.candidate': 'Candidat',
    'admin.targetFilter.conversation': 'Conversații',
    'admin.target.conversation': 'Conversație',
    'admin.view.job': 'Vezi jobul',
    'admin.view.candidate': 'Vezi profilul',
    'admin.view.conversation': 'Vezi conversația',
    'admin.evidenceSnapshot': 'Copie a conversației din momentul raportării. Mesajele contului raportat sunt evidențiate.',
    'admin.evidenceEmpty': 'Niciun mesaj.',
    'admin.evidenceExperience': 'Experiență',
    'admin.evidenceEducation': 'Educație',
    'admin.evidenceSkills': 'Competențe',
    'admin.evidenceBenefits': 'Beneficii',
    'admin.reportsCount': 'rapoarte',
    'admin.decision.dismissed': 'Respinge raportul',
    'admin.decision.removed': 'Elimină conținutul',
    'admin.decision.warned': 'Avertizează autorul',
    'admin.decision.suspended': 'Suspendă autorul',
    'admin.decisionHint.dismissed': 'Închide rapoartele fără acțiune. Conținutul rămâne publicat.',
    'admin.decisionHint.removed': 'Scoate conținutul offline și închide toate rapoartele despre el.',
    'admin.decisionHint.warned': 'Trimite un avertisment contului și închide rapoartele.',
    'admin.decisionHint.suspended': 'Suspendă contul pentru 7 zile și închide rapoartele.',
    'admin.confirm': 'Confirmă',
    'admin.viewUser': 'Vezi la utilizatori',
    'admin.usersTitle': 'Utilizatori',
    'admin.usersSubtitle': 'Toate conturile de candidați și companii de pe JobBreeze.',
    'admin.roleFilter.all': 'Toți',
    'admin.roleFilter.seeker': 'Candidați',
    'admin.roleFilter.company': 'Companii',
    'admin.searchUsers': 'Caută după nume sau email',
    'admin.userStatus.all': 'Orice status',
    'admin.userStatus.active': 'Activ',
    'admin.userStatus.warned': 'Avertizat',
    'admin.userStatus.suspended': 'Suspendat',
    'admin.userStatus.banned': 'Blocat',
    'admin.role.seeker': 'Candidat',
    'admin.role.company': 'Companie',
    'admin.joined': 'Înscris pe',
    'admin.lastActive': 'Activ ultima dată',
    'admin.jobsPublished': 'Joburi publicate',
    'admin.applicationsSent': 'Aplicări trimise',
    'admin.suspendedUntil': 'Suspendat până pe',
    'admin.history': 'Istoricul contului',
    'admin.historyAction.joined': 'S-a înscris pe JobBreeze',
    'admin.historyAction.warned': 'Avertizat',
    'admin.historyAction.suspended': 'Suspendat',
    'admin.historyAction.banned': 'Blocat',
    'admin.historyAction.reactivated': 'Reactivat',
    'admin.historyAction.contentRemoved': 'Conținut eliminat',
    'admin.userAction.warn': 'Avertizează',
    'admin.userAction.suspend7': 'Suspendă 7 zile',
    'admin.userAction.suspend30': 'Suspendă 30 de zile',
    'admin.userAction.ban': 'Blochează definitiv',
    'admin.reasonPlaceholder': 'Motiv (apare în istoricul contului)',
    'admin.reactivate': 'Reactivează contul',
    'admin.noUsers': 'Niciun utilizator nu corespunde filtrelor.',
    'admin.settingsTitle': 'Setări',
    'admin.settingsHint.account': 'Cum apari în echipă și unde primești emailuri.',
    'admin.settingsHint.notifications': 'Alege despre ce te anunță JobBreeze pe email.',
    'admin.accountName': 'Nume afișat',
    'admin.saveChanges': 'Salvează modificările',
    'admin.setting.notifyNewReports': 'Trimite-mi email la rapoarte noi',

    'browse.title': 'Explorează joburi',
    'browse.filters': 'Filtre',
    'browse.filtersCloseAria': 'Închide filtrele',
    'browse.filtersLocationLabel': 'Locație',
    'browse.filtersLocationPlaceholder': 'Oraș sau țară',
    'browse.filtersRemoteModeLabel': 'Mod de lucru',
    'browse.filtersContractLabel': 'Tip de contract',
    'browse.filtersSeniorityLabel': 'Senioritate',
    'browse.filtersSalaryMinLabel': 'Salariu minim (€)',
    'browse.filtersAny': 'Oricare',
    'browse.filtersClear': 'Resetează',
    'browse.filtersApply': 'Aplică',
    'browse.remoteModeRemote': 'Remote',
    'browse.remoteModeHybrid': 'Hibrid',
    'browse.remoteModeOnSite': 'La birou',
    'browse.contractFullTime': 'Full-time',
    'browse.contractPartTime': 'Part-time',
    'browse.contractContract': 'Colaborare',
    'browse.contractInternship': 'Internship',
    'browse.seniorityJunior': 'Junior',
    'browse.seniorityMid': 'Mid-level',
    'browse.senioritySenior': 'Senior',
    'browse.seniorityLead': 'Lead',
    'browse.emptyTitle':
      'Nu mai sunt joburi. Revino curând!',
    'browse.refresh': 'Reîncearcă',

    'candidates.title': 'Descoperă candidați',
    'candidates.applications': 'candidaturi',
    'candidates.shortlist': 'Preselectează',
    'candidates.reject': 'Respinge',
    'candidates.yearsExperience': 'ani experiență',
    'candidates.emptySwipe': 'Ai evaluat toți candidații.',
    'candidates.filtersTitle': 'Filtre candidați',
    'candidates.filtersJobLabel': 'Job',
    'candidates.filtersAllJobs': 'Toate joburile',
    'candidates.filtersStatusLabel': 'Status',
    'candidates.filtersAnyStatus': 'Orice status',
    'candidates.filtersExperienceLabel': 'Experiență',
    'candidates.filtersAnyExperience': 'Orice experiență',
    'candidates.experienceEntry': '0–1 ani',
    'candidates.experienceMid': '2–4 ani',
    'candidates.experienceSenior': '5+ ani',
    'candidates.filtersSkillLabel': 'Competență',
    'candidates.filtersSkillPlaceholder': 'ex. React',

    'applications.title': 'Candidaturi',
    'applications.statTotal': 'Total',
    'applications.statPending': 'În așteptare',
    'applications.statShortlisted': 'Preselectate',
    'applications.statAccepted': 'Acceptat',
    'applications.statusPending': 'în așteptare',
    'applications.statusShortlisted': 'preselectat',
    'applications.statusRejected': 'respins',
    'applications.statusAccepted': 'acceptat',
    'applications.openChat': 'Deschide chat',
    'applications.appliedOn': 'Aplicat pe',
    'applications.emptyTitle':
      'Nu ai încă nicio candidatură.',
    'shortlisted.title': 'Candidați preselectați',
    'shortlisted.statShortlisted': 'Preselectați',
    'shortlisted.statJobs': 'Posturi',
    'shortlisted.statPending': 'De evaluat',
    'shortlisted.statRejected': 'Respinși',
    'shortlisted.emptyTitle':
      'Niciun candidat preselectat încă. Dă swipe la dreapta pe candidații care îți plac.',

    'swipeCard.like': 'Îmi place',
    'swipeCard.nope': 'Respins',
    'swipeCard.save': 'Salvat',
    'swipeCard.rejectAria': 'Respinge acest job',
    'swipeCard.bookmarkAria': 'Salvează acest job',
    'swipeCard.likeAria': 'Apreciază acest job',
    'swipeCard.flagAria': 'Raportează acest job',
    'swipeCard.undoAria': 'Anulează ultimul swipe',
    'swipeCard.viewProfile': 'Mai mult',
    'swipeCard.backToCard': 'Înapoi',
    'job.applicantsOne': '1 aplicant',
    'job.publishedOn': 'Publicat pe',
    'job.applicantsFew': '{count} aplicanți',
    'job.applicantsMany': '{count} de aplicanți',
    'cardProfile.about': 'Despre',
    'cardProfile.aboutJob': 'Despre job',
    'cardProfile.founded': 'Fondată în',
    'cardProfile.languages': 'Limbi străine',
    'cardProfile.benefits': 'Beneficii',
    'cardProfile.contact': 'Contact și linkuri',
    'cardProfile.employees': 'angajați',
    'cardProfile.details': 'Detalii',
    'cardProfile.appliedFor': 'A aplicat pentru',

    'report.title': 'Raportează jobul',
    'report.closeAria': 'Închide',
    'report.reasonLabel': 'Motiv',
    'report.reasonPlaceholder': 'Alege un motiv',
    'report.reasonSpam': 'Spam sau duplicat',
    'report.reasonFraud': 'Înșelătorie sau fraudă',
    'report.reasonInaccurate': 'Informații înșelătoare',
    'report.reasonOffensive':
      'Conținut ofensator sau discriminatoriu',
    'report.reasonOther': 'Altceva',
    'report.reasonHarassment': 'Hărțuire sau comportament abuziv',
    'report.titleConversation': 'Raportează conversația',
    'report.detailsPlaceholderConversation': 'Spune-ne ce s-a întâmplat în această conversație',
    'report.successTextConversation': 'Echipa noastră va analiza această conversație. Mulțumim că ne ajuți să păstrăm JobBreeze sigur.',
    'report.detailsLabel': 'Detalii (opțional)',
    'report.detailsPlaceholder':
      'Spune-ne ce nu e în regulă cu acest job',
    'report.submit': 'Trimite',
    'report.successTitle': 'Mulțumim că ne-ai anunțat',
    'report.successText':
      'Echipa noastră va verifica acest job. ' +
      'Ne cerem scuze pentru inconvenientul cauzat.',
    'report.done': 'Gata',
    'report.titleCandidate': 'Raportează candidatul',
    'report.detailsPlaceholderCandidate':
      'Spune-ne ce nu e în regulă cu acest profil',
    'report.successTextCandidate':
      'Echipa noastră va analiza acest profil. Ne cerem scuze pentru neplăcere.',

    'messages.title': 'Mesaje',
    'messages.reportAria': 'Raportează conversația',
    'messages.reported': 'Raportată',
    'messages.subtitle':
      'Conversațiile tale despre oportunități',
    'messages.searchPlaceholder': 'Caută companii...',
    'messages.noResults': 'Nu am găsit conversații',
    'messages.you': 'Tu',
    'messages.emptyThread':
      'Alege o conversație ca să începi',
    'messages.inputPlaceholder': 'Scrie un mesaj...',
    'messages.sendAria': 'Trimite mesajul',
    'messages.backAria': 'Înapoi la conversații',
    'messages.attachAria': 'Atașează fișiere',
    'messages.removeAttachmentAria': 'Elimină atașamentul',
    'messages.attachment': 'Atașament',
    'messages.attachTooLarge':
      'Fiecare fișier trebuie să aibă sub 10 MB.',
    'messages.attachTooMany':
      'Poți atașa cel mult 5 fișiere odată.',

    'jobby.title': 'Jobby AI',
    'jobby.subtitle': 'Asistentul tău AI pentru carieră',
    'jobby.newChat': 'Conversație nouă',
    'jobby.searchPlaceholder': 'Caută conversații...',
    'jobby.emptyList':
      'Începe să vorbești cu Jobby și conversațiile tale vor apărea aici.',
    'jobby.greeting':
      'Salut! Sunt Jobby. Îți cunosc deja profilul. Cu ce te pot ajuta?',
    'jobby.inputPlaceholder':
      'Întreabă-l pe Jobby orice...',
    'jobby.typing': 'Jobby scrie',
    'jobby.backAria': 'Înapoi la conversații',
    'jobby.suggestionCv': 'Poți să te uiți pe CV-ul meu?',
    'jobby.suggestionInterview':
      'Ajută-mă să mă pregătesc de interviu',
    'jobby.suggestionJobs': 'Ce joburi mi se potrivesc?',

    'footer.contact': 'Contact',
    'footer.rightsReserved': 'Toate drepturile rezervate.',

    'legal.backHome': 'Înapoi acasă',

    'contact.title': 'Contact',
    'contact.intro':
      'Ai o întrebare, un feedback sau o idee de ' +
      'parteneriat? Ne-ar plăcea să auzim de la tine.',
    'contact.s1Heading': 'Ia legătura cu noi',
    'contact.s1Body':
      'Scrie-ne la hello@jobbreeze.app și îți vom ' +
      'răspunde în cel mult o zi lucrătoare.',



    'profile.title': 'Profil',
    'profile.save': 'Salvează profilul',
    'profile.changePhoto': 'Schimbă fotografia',
    'profile.tabPersonal': 'Date personale',
    'profile.tabCareer': 'Carieră și competențe',
    'profile.tabDocuments': 'CV și documente',
    'profile.add': 'Adaugă',
    'profile.basicInfo': 'Informații de bază',
    'profile.fullName': 'Nume complet',
    'profile.headline': 'Titlu profesional',
    'profile.location': 'Locație',
    'profile.phone': 'Telefon',
    'profile.years': 'Ani de experiență',
    'profile.about': 'Despre mine',
    'profile.links': 'Linkuri',
    'profile.experience': 'Experiență',
    'profile.education': 'Educație',
    'profile.projects': 'Proiecte',
    'profile.certifications': 'Certificări',
    'profile.skills': 'Competențe',
    'profile.experienceHint':
      'Adaugă rolurile în care ai lucrat.',
    'profile.educationHint':
      'Adaugă studiile tale, de la liceu la facultate.',
    'profile.projectsHint':
      'Arată ce ai construit. Contează și ' +
      'proiectele personale sau academice.',
    'profile.certificationsHint':
      'Opțional: adaugă diplome sau certificate online.',
    'profile.role': 'Rol',
    'profile.company': 'Companie',
    'profile.school': 'Instituție',
    'profile.degree': 'Diplomă și specializare',
    'profile.projectName': 'Numele proiectului',
    'profile.technologies': 'Tehnologii',
    'profile.certificationName': 'Certificare',
    'profile.issuer': 'Emisă de',
    'profile.startDate': 'Data începerii',
    'profile.endDate': 'Data încheierii',
    'profile.current': 'În desfășurare',
    'profile.present': 'Prezent',
    'profile.description': 'Descriere',
    'profile.cancel': 'Anulează',
    'profile.saveEntry': 'Salvează',
    'profile.edit': 'Editează',
    'profile.delete': 'Șterge',
    'profile.skillPlaceholder':
      'Adaugă o competență și apasă Enter',
    'profile.addSkill': 'Adaugă competența',
    'profile.languages': 'Limbi străine',
    'profile.languagePlaceholder':
      'ex. Engleză C1, apoi apasă Enter',
    'profile.addLanguage': 'Adaugă limbă',
    'profile.removeSkill': 'Elimină',
    'profile.cv': 'CV',
    'profile.cvDropTitle':
      'Trage CV-ul aici sau apasă pentru a-l încărca',
    'profile.cvDropHint': 'PDF, DOC sau DOCX · max 5 MB',
    'profile.cvUploaded':
      'Recrutorii vor vedea acest fișier când aplici.',
    'profile.cvReplace': 'Înlocuiește',
    'profile.cvInvalidType':
      'Sunt acceptate doar fișiere PDF, DOC sau DOCX.',
    'profile.cvTooLarge': 'Fișierul depășește 5 MB.',
    'profile.coverLetter': 'Scrisoare de intenție',
    'profile.coverLetterHint':
      'O scrisoare implicită trimisă odată cu aplicările tale.',
    'profile.tabCompany': 'Detalii companie',
    'profile.tabJobs': 'Joburi publicate',
    'profile.tabTeam': 'Echipă și acces',
    'team.title': 'Membrii echipei',
    'team.hint':
      'Creează conturi pentru HR, hiring manageri și ' +
      'recrutori și alege exact ce poate face fiecare.',
    'team.search': 'Caută după nume, email sau funcție',
    'team.status.all': 'Toți',
    'team.status.active': 'Activi',
    'team.status.invited': 'Invitați',
    'team.status.suspended': 'Suspendați',
    'team.you': '(tu)',
    'team.invitedOn': 'Invitație trimisă pe',
    'team.lastActive': 'Activ ultima dată pe',
    'team.allJobs': 'Toate joburile',
    'team.selectedJobs': 'Doar joburile alese',
    'team.noJobsAssigned': 'Niciun job alocat',
    'team.resend': 'Retrimite invitația',
    'team.suspend': 'Suspendă accesul',
    'team.reactivate': 'Restabilește accesul',
    'team.confirmRemove': 'Elimini acest membru?',
    'team.empty': 'Niciun membru nu corespunde căutării.',
    'team.noticeInvited': 'Invitație trimisă către {value}.',
    'team.noticeUpdated': 'Accesul lui {value} a fost actualizat.',
    'team.noticeSuspended': 'Accesul lui {value} a fost suspendat.',
    'team.noticeReactivated':
      'Accesul lui {value} a fost restabilit.',
    'team.noticeResent': 'Invitație retrimisă către {value}.',
    'team.noticeRemoved': '{value} a fost eliminat din echipă.',
    'team.inviteTitle': 'Invită un membru',
    'team.inviteHint':
      'Va primi un email ca să-și seteze parola și să ' +
      'intre în contul companiei.',
    'team.editTitle': 'Editează accesul',
    'team.editHint':
      'Modificările se aplică la următoarea deschidere ' +
      'a JobBreeze.',
    'team.jobTitle': 'Funcție',
    'team.jobTitleHint': 'ex. Engineering Manager',
    'team.email': 'Email de serviciu',
    'team.emailInvalid': 'Introdu o adresă de email validă.',
    'team.emailTaken': 'Această persoană face deja parte din echipă.',
    'team.externalDomain':
      'Emailul nu este pe domeniul companiei. Asigură-te ' +
      'că ai încredere în persoană înainte s-o inviți.',
    'team.permissions': 'Permisiuni',
    'team.owner': 'Proprietar',
    'team.fullAccess': 'Acces complet',
    'team.permissionCount': '{count} permisiuni',
    'team.selectAll': 'Selectează tot',
    'team.clearAll': 'Debifează tot',
    'team.noPermissions': 'Alege cel puțin o permisiune.',
    'team.group.jobs': 'Joburi',
    'team.group.candidates': 'Candidați',
    'team.group.company': 'Companie',
    'team.perm.jobs.create': 'Publică joburi',
    'team.perm.jobs.edit': 'Editează joburi',
    'team.perm.jobs.delete': 'Închide și șterge joburi',
    'team.perm.candidates.view': 'Vede candidații',
    'team.perm.candidates.message': 'Scrie candidaților',
    'team.perm.candidates.decide': 'Acceptă și respinge',
    'team.perm.company.edit': 'Editează profilul companiei',
    'team.perm.team.manage': 'Gestionează echipa',
    'team.permHint.jobs.create': 'Creează anunțuri noi.',
    'team.permHint.jobs.edit':
      'Modifică titlul, salariul, descrierea și beneficiile.',
    'team.permHint.jobs.delete':
      'Scoate un job offline sau îl șterge definitiv.',
    'team.permHint.candidates.view':
      'Deschide profiluri, CV-uri și aplicări.',
    'team.permHint.candidates.message':
      'Inițiază și răspunde la conversații cu candidații.',
    'team.permHint.candidates.decide':
      'Avansează sau respinge candidați.',
    'team.permHint.company.edit':
      'Actualizează detaliile, linkurile și beneficiile.',
    'team.permHint.team.manage':
      'Invită, editează, suspendă și elimină membri.',
    'team.jobAccess': 'Acces la joburi',
    'team.untitledJob': 'Job fără titlu',
    'team.noJobs': 'Nu ai încă joburi publicate.',
    'team.save': 'Salvează modificările',
    'team.sendInvite': 'Trimite invitația',
    'company.info': 'Informații companie',
    'company.name': 'Numele companiei',
    'company.industry': 'Domeniu de activitate',
    'company.location': 'Sediu',
    'company.size': 'Număr de angajați',
    'company.about': 'Despre companie',
    'company.openJobs': 'posturi deschise',
    'company.jobs': 'Posturi deschise',
    'company.jobsHint':
      'Niciun job încă. Adaugă primul anunț ca să începi să primești candidați.',
    'company.jobTitle': 'Titlul postului',
    'company.salary': 'Interval salarial',
    'company.tags': 'Competențe cerute',
    'company.publish': 'Publică jobul',
    'company.founded': 'Anul fondării',
    'company.benefits': 'Beneficii',
    'company.benefitPlaceholder':
      'Adaugă un beneficiu și apasă Enter',
    'company.addBenefit': 'Adaugă beneficiu',

    'settings.title': 'Setări',
    'settings.backToProfile': 'Înapoi la profil',
    'settings.subtitle':
      'Gestionează contul, securitatea și datele tale.',
    'settings.navAccount': 'Cont',
    'settings.navAppearance': 'Aspect',
    'settings.navSecurity': 'Securitate',
    'settings.navNotifications': 'Notificări',
    'settings.navPrivacy': 'Confidențialitate',
    'settings.navData': 'Datele tale',
    'settings.accountHint': 'Datele tale de autentificare.',
    'settings.email': 'Adresă de email',
    'settings.changeEmail': 'Schimbă emailul',
    'settings.appearanceHint':
      'Preferințe pentru temă și limbă.',
    'settings.theme': 'Temă',
    'settings.light': 'Luminoasă',
    'settings.dark': 'Întunecată',
    'settings.language': 'Limbă',
    'settings.passwordTitle': 'Schimbă parola',
    'settings.passwordHint': 'Ține-ți contul în siguranță.',
    'settings.newPassword': 'Parola nouă',
    'settings.changePassword': 'Schimbă parola',
    'settings.sessionsHint':
      'Deconectează-te de pe dispozitivele pe care nu ' +
      'le mai folosești.',
    'settings.signOutAll':
      'Deconectează-te de pe toate dispozitivele',
    'settings.notificationsHint': 'Alege ce îți trimitem.',
    'settings.newMatches': 'Potriviri noi',
    'settings.applicationUpdates':
      'Actualizări ale aplicărilor',
    'settings.jobRecommendations': 'Recomandări de joburi',
    'settings.productNews': 'Noutăți despre produs',
    'settings.privacyHint':
      'Controlează cum te văd companiile.',
    'settings.discoverable':
      'Permite companiilor să-mi găsească profilul',
    'settings.showPhone':
      'Arată numărul meu de telefon companiilor',
    'settings.dataHint':
      'Descarcă sau șterge tot ce stocăm despre tine.',
    'settings.downloadData': 'Descarcă datele mele',
    'settings.deleteTitle': 'Șterge contul',
    'settings.deleteHint':
      'Îți elimină definitiv profilul, aplicările și ' +
      'conversațiile.',
    'settings.deleteAccount': 'Șterge-mi contul',

    'onboarding.step': 'Pasul',
    'onboarding.of': 'din',
    'onboarding.cvTitle': 'Încarcă-ți CV-ul',
    'onboarding.personalTitle': 'Date personale',
    'onboarding.backgroundTitle': 'Experiență',
    'onboarding.coverTitle': 'Scrisoare de intenție',
    'onboarding.extract': 'Extrage datele cu Jobby',
    'onboarding.extracting': 'Jobby îți citește CV-ul…',
    'onboarding.extracted':
      'Gata! Jobby ți-a completat profilul. ' +
      'Verifică pașii următori.',
    'onboarding.coverPlaceholder':
      'Scrie cine ești, ce te motivează și ce cauți…',
    'onboarding.back': 'Înapoi',
    'onboarding.skip': 'Sari peste',
    'onboarding.next': 'Continuă',
    'onboarding.finish': 'Finalizează',

    'companyOnboarding.verifyTitle': 'Verifică-ți compania',
    'companyOnboarding.profileTitle': 'Profilul companiei',
    'companyOnboarding.recruiterTitle': 'Despre tine',
    'companyOnboarding.cultureTitle': 'Cultură și beneficii',
    'companyOnboarding.verifyIntro':
      'Ca să ținem JobBreeze curat de anunțuri false, ' +
      'fiecare companie este verificată în registrul ' +
      'oficial ANAF înainte de a putea publica joburi.',
    'companyOnboarding.cuiLabel': 'Cod fiscal (CUI / CIF)',
    'companyOnboarding.verify': 'Verifică',
    'companyOnboarding.verifying': 'Se verifică…',
    'companyOnboarding.verifyHint':
      'Îl poți introduce cu sau fără prefixul RO. ' +
      'Citim doar date publice: denumire, adresă ' +
      'și starea înregistrării.',
    'companyOnboarding.error.invalid':
      'Acesta nu pare un CUI valid. Verifică cifrele ' +
      'și încearcă din nou.',
    'companyOnboarding.error.notFound':
      'Nu am găsit nicio companie cu acest CUI în ' +
      'registrul ANAF.',
    'companyOnboarding.error.unavailable':
      'Registrul ANAF nu răspunde momentan. ' +
      'Încearcă din nou în câteva clipe.',
    'companyOnboarding.status.active': 'Activă',
    'companyOnboarding.status.inactive': 'Inactivă',
    'companyOnboarding.status.deregistered': 'Radiată',
    'companyOnboarding.notActive':
      'Doar companiile active pot recruta pe JobBreeze.',
    'companyOnboarding.regNo': 'Nr. Registrul Comerțului',
    'companyOnboarding.registered': 'Înregistrată la',
    'companyOnboarding.address': 'Sediul social',
    'companyOnboarding.change': 'Folosește alt CUI',
    'companyOnboarding.profileIntro':
      'Am precompletat ce am găsit în registru. ' +
      'Schimbă numele în cel sub care te știu candidații.',
    'companyOnboarding.recruiterIntro':
      'Candidații vor vedea cu cine vorbesc. Folosește ' +
      'emailul de serviciu ca să te putem asocia companiei.',
    'companyOnboarding.jobRole': 'Funcția ta',
    'companyOnboarding.jobRoleHint': 'ex. HR Manager',
    'companyOnboarding.workEmail': 'Email de serviciu',
    'companyOnboarding.emailMatch':
      'Domeniul emailului corespunde site-ului companiei.',
    'companyOnboarding.emailFree':
      'Adresele personale (Gmail, Yahoo…) ne îngreunează ' +
      'confirmarea că lucrezi aici. Folosește emailul ' +
      'companiei dacă poți.',
    'companyOnboarding.emailOther':
      'Domeniul emailului diferă de site-ul companiei. ' +
      'Este posibil să-ți cerem o confirmare suplimentară.',
    'companyOnboarding.authorized': 'Confirm că lucrez la',
    'companyOnboarding.authorizedSuffix':
      'și am dreptul să recrutez în numele ei.',
    'companyOnboarding.cultureIntro':
      'Ajută candidații să-și imagineze cum e să lucreze ' +
      'cu voi. Poți modifica oricând.',
    'companyOnboarding.workModel': 'Modelul principal de lucru',
    'companyOnboarding.workModel.On-site': 'La birou',
    'companyOnboarding.workModel.Hybrid': 'Hibrid',
    'companyOnboarding.workModel.Remote': 'Remote',
    'companyOnboarding.perks': 'Beneficii pentru toți angajații',
  },
};
