import {
  JobbyChat,
  JobbyReply,
} from '../core/models/jobby';

export const DEMO_JOBBY_CHATS: JobbyChat[] = [
  {
    id: 'jobby-1',
    title: 'Pregătire interviu Frontend',
    startedAt: '2026-10-06T18:20:00Z',
    messages: [
      {
        id: 'jobby-msg-1',
        sender: 'jobby',
        text:
          'Salut, Robert! Sunt Jobby. Îți cunosc deja ' +
          'profilul. Cu ce te pot ajuta?',
        sentAt: '2026-10-06T18:20:00Z',
      },
      {
        id: 'jobby-msg-2',
        sender: 'me',
        text:
          'Am un interviu tehnic pentru Frontend ' +
          'Engineer la Vela Software. Cum mă pregătesc?',
        sentAt: '2026-10-06T18:21:12Z',
      },
      {
        id: 'jobby-msg-3',
        sender: 'jobby',
        text:
          'Pe baza anunțului, m-aș concentra pe:\n' +
          '1. Angular: componente, signals, change ' +
          'detection\n' +
          '2. TypeScript: tipuri generice și strict mode\n' +
          '3. Un mic exercițiu live, de obicei un ' +
          'formular sau o listă cu filtrare\n\n' +
          'Vrei să facem o simulare de interviu?',
        sentAt: '2026-10-06T18:21:30Z',
      },
      {
        id: 'jobby-msg-4',
        sender: 'me',
        text: 'Da, pune-mi prima întrebare.',
        sentAt: '2026-10-06T18:23:05Z',
      },
      {
        id: 'jobby-msg-5',
        sender: 'jobby',
        text:
          'Perfect! Prima întrebare: care este ' +
          'diferența dintre un signal și un Observable ' +
          'și când ai folosi fiecare?',
        sentAt: '2026-10-06T18:23:20Z',
      },
    ],
  },
  {
    id: 'jobby-2',
    title: 'CV pentru roluri de design',
    startedAt: '2026-10-02T09:10:00Z',
    messages: [
      {
        id: 'jobby-msg-6',
        sender: 'jobby',
        text:
          'Salut, Robert! Sunt Jobby. Îți cunosc deja ' +
          'profilul. Cu ce te pot ajuta?',
        sentAt: '2026-10-02T09:10:00Z',
      },
      {
        id: 'jobby-msg-7',
        sender: 'me',
        text:
          'Vreau să aplic la roluri de UI/UX. Ce ar ' +
          'trebui să schimb în CV?',
        sentAt: '2026-10-02T09:11:40Z',
      },
      {
        id: 'jobby-msg-8',
        sender: 'jobby',
        text:
          'Pentru design, recrutorii se uită întâi la ' +
          'portofoliu. Ți-aș recomanda:\n' +
          '• un link spre portofoliu chiar sub nume\n' +
          '• 2-3 proiecte descrise ca studii de caz: ' +
          'problemă, proces, rezultat\n' +
          '• mai puțin accent pe tehnologii, mai mult ' +
          'pe impact și pe colaborarea cu echipa',
        sentAt: '2026-10-02T09:12:05Z',
      },
    ],
  },
];

export const JOBBY_REPLIES: JobbyReply[] = [
  {
    keywords: ['cv', 'resume', 'curriculum'],
    key: 'jobby.reply.cv',
  },
  {
    keywords: ['interview', 'interviu'],
    key: 'jobby.reply.interview',
  },
  {
    keywords: ['salary', 'salariu', 'negoci', 'negotiat'],
    key: 'jobby.reply.salary',
  },
  {
    keywords: ['job', 'role', 'rol', 'fit', 'potriv'],
    key: 'jobby.reply.jobs',
  },
  { keywords: [], key: 'jobby.reply.fallback' },
];
