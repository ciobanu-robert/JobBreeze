import { AdminJobbyChat } from '../core/models/admin';
import { ChatMessage } from '../core/models/conversation';
import { ro } from '../i18n/ro';

const FALLBACK_REPLY = ro['jobby.reply.fallback'];

type Line = [ChatMessage['sender'], string, string];

function chat(
  base: Omit<AdminJobbyChat, 'messages'>,
  lines: Line[],
): AdminJobbyChat {
  return {
    ...base,
    messages: lines.map(([sender, text, sentAt], index) => ({
      id: `${base.id}-msg-${index + 1}`,
      sender,
      text,
      sentAt,
    })),
  };
}

export const DEMO_ADMIN_JOBBY_CHATS: AdminJobbyChat[] = [
  chat(
    {
      id: 'jobby-alex-1',
      title: 'Negociere salariu Backend',
      startedAt: '2026-11-29T16:02:00Z',
      userId: 'user-alex',
      userName: 'Alex Ionescu',
      role: 'seeker',
    },
    [
      ['me', 'Am primit o ofertă de 9.000 RON net. Cum negociez salariul?', '2026-11-29T16:02:40Z'],
      [
        'jobby',
        'Pornește de la intervalul din anunț și de la ofertele ' +
          'similare din piață. Cere cu 10-15% peste ofertă și ' +
          'argumentează cu proiectele tale recente.',
        '2026-11-29T16:03:00Z',
      ],
      ['me', 'Pot cere și o zi în plus de concediu?', '2026-11-29T16:05:12Z'],
      ['jobby', FALLBACK_REPLY, '2026-11-29T16:05:30Z'],
    ],
  ),
  chat(
    {
      id: 'jobby-novatech-1',
      title: 'Descriere job QA Engineer',
      startedAt: '2026-11-28T10:15:00Z',
      userId: 'user-novatech',
      userName: 'NovaTech Solutions',
      role: 'company',
    },
    [
      ['me', 'Ce ar trebui să conțină un anunț de job pentru un QA Engineer?', '2026-11-28T10:15:30Z'],
      [
        'jobby',
        'Un anunț bun spune clar responsabilitățile, ' +
          'tehnologiile și intervalul salarial. Anunțurile ' +
          'cu salariu primesc de obicei mai multe aplicații.',
        '2026-11-28T10:15:50Z',
      ],
      ['me', 'Cum export lista de candidați în Excel?', '2026-11-28T10:18:02Z'],
      ['jobby', FALLBACK_REPLY, '2026-11-28T10:18:20Z'],
    ],
  ),
  chat(
    {
      id: 'jobby-andreea-1',
      title: 'Primul interviu după facultate',
      startedAt: '2026-11-27T19:40:00Z',
      userId: 'user-andreea',
      userName: 'Andreea Stan',
      role: 'seeker',
    },
    [
      ['me', 'Am primul interviu săptămâna viitoare și am emoții. Ce mă pot întreba?', '2026-11-27T19:40:20Z'],
      [
        'jobby',
        'La primul interviu se pun des întrebări despre ' +
          'proiectele din facultate și despre cum lucrezi în ' +
          'echipă. Pregătește 2-3 exemple concrete.',
        '2026-11-27T19:40:45Z',
      ],
      ['me', 'Mersi! Și dacă nu știu un răspuns?', '2026-11-27T19:42:10Z'],
      ['jobby', FALLBACK_REPLY, '2026-11-27T19:42:30Z'],
    ],
  ),
  chat(
    {
      id: 'jobby-ioana-1',
      title: 'Joburi remote în marketing',
      startedAt: '2026-11-26T08:55:00Z',
      userId: 'user-ioana',
      userName: 'Ioana Dobre',
      role: 'seeker',
    },
    [
      ['me', 'Ce joburi remote mi se potrivesc în marketing?', '2026-11-26T08:55:30Z'],
      [
        'jobby',
        'Pe baza profilului tău, ți se potrivesc rolurile de ' +
          'Content Marketing și Social Media. Am găsit 4 ' +
          'anunțuri remote deschise săptămâna asta.',
        '2026-11-26T08:55:55Z',
      ],
      ['me', 'Poți să-mi actualizezi CV-ul pentru Content Marketing?', '2026-11-26T08:58:00Z'],
      [
        'jobby',
        'Sigur! Pune primele rezultatele măsurabile: creșterea ' +
          'traficului, campaniile lansate și instrumentele ' +
          'folosite.',
        '2026-11-26T08:58:20Z',
      ],
    ],
  ),
  chat(
    {
      id: 'jobby-vela-1',
      title: 'Cont și facturare',
      startedAt: '2026-11-24T13:20:00Z',
      userId: 'user-vela',
      userName: 'Vela Software',
      role: 'company',
    },
    [
      ['me', 'Unde găsesc factura pentru luna trecută?', '2026-11-24T13:20:15Z'],
      ['jobby', FALLBACK_REPLY, '2026-11-24T13:20:35Z'],
      ['me', 'Cum adaug un coleg ca recrutor?', '2026-11-24T13:21:40Z'],
      ['jobby', FALLBACK_REPLY, '2026-11-24T13:22:00Z'],
    ],
  ),
  chat(
    {
      id: 'jobby-northwind-1',
      title: 'Filtrare candidați',
      startedAt: '2026-11-21T11:05:00Z',
      userId: 'user-northwind',
      userName: 'Northwind Labs',
      role: 'company',
    },
    [
      ['me', 'Care candidați se potrivesc cel mai bine pe rolul de Data Engineer?', '2026-11-21T11:05:30Z'],
      [
        'jobby',
        'Trei candidați au peste 80% potrivire: experiență cu ' +
          'Python, SQL și pipeline-uri de date. Îi găsești ' +
          'primii în lista de candidați.',
        '2026-11-21T11:05:55Z',
      ],
    ],
  ),
  chat(
    {
      id: 'jobby-alex-2',
      title: 'Ștergere cont',
      startedAt: '2026-11-18T21:10:00Z',
      userId: 'user-alex',
      userName: 'Alex Ionescu',
      role: 'seeker',
    },
    [
      ['me', 'Cum îmi șterg contul?', '2026-11-18T21:10:20Z'],
      ['jobby', FALLBACK_REPLY, '2026-11-18T21:10:40Z'],
    ],
  ),
];
