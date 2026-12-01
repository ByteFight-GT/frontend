import type { NotificationDto } from '@/api/model';
import type { Fixture } from '../fixtures';

const MIN = 60_000;
const ago = (m: number) => new Date(Date.now() - m * MIN).toISOString();
const ahead = (m: number) => new Date(Date.now() + m * MIN).toISOString();

const LONG_BODY = `## Scrimmage rules update

Please read **carefully**:

- Bots must respond within \`500ms\`
- Submissions close at *midnight*
- See the [rules page](https://example.com/rules)

\`\`\`
make submit
\`\`\`

${'This is a deliberately long paragraph to test wrapping and line clamping in previews. '.repeat(6)}`;

function makeFakeNotifs(): NotificationDto[] {
  const items: NotificationDto[] = [
    { id: 1000, title: 'Servers restarting soon', body: 'Brief **downtime** expected.', priority: 'URGENT', createdAt: ago(2), unread: true },
    { id: 999, title: 'Expiring urgent notice (5 min)', body: 'This banner should disappear after 5 minutes.', priority: 'URGENT', createdAt: ago(3), expireAt: ahead(5), unread: true },
    { id: 998, title: 'Competition-scoped urgent', body: 'Only for your competition.', priority: 'URGENT', competitionId: 1, competitionName: 'ByteFight 2026', competitionSlug: 'bf2026', createdAt: ago(10), unread: true },
    { id: 997, title: 'Long markdown announcement', body: LONG_BODY, priority: 'NORMAL', competitionId: 1, competitionName: 'ByteFight 2026', competitionSlug: 'bf2026', createdAt: ago(60), unread: true },
    { id: 996, title: 'Welcome to ByteFight', body: 'Thanks for joining!', priority: 'NORMAL', createdAt: ago(60 * 24), unread: false },
  ];
  for (let i = 0; i < 30; i++) {
    items.push({
      id: 900 - i,
      title: `Filler notification #${i + 1}`,
      body: `Body of filler notification ${i + 1}.`,
      priority: 'NORMAL',
      competitionId: i % 3 === 0 ? 2 : undefined,
      competitionName: i % 3 === 0 ? 'Connect 4 Open' : undefined,
      competitionSlug: i % 3 === 0 ? 'connect4' : undefined,
      createdAt: ago(60 * 24 * (i + 2)),
      unread: i < 3,
    });
  }
  return items;
}

function _makeFixture(notifs: NotificationDto[]): Fixture {
  const all = notifs;
  return (url, init) => {
    const [path, query = ''] = url.split('?');
    if (path === '/api/v1/notification/mark-read' && init.method === 'POST') {
      all.forEach((n) => (n.unread = false));
      return null;
    }
    if (path === '/api/v1/notification/unread-count') {
      return { count: all.filter((n) => n.unread).length };
    }
    if (path === '/api/v1/notification/urgent' || path === '/api/v1/public/notification/urgent') {
      return all.filter(
        (n) => n.priority === 'URGENT' && (!n.expireAt || new Date(n.expireAt).getTime() > Date.now()),
      );
    }
    if (path === '/api/v1/notification') {
      const p = new URLSearchParams(query);
      const page = Number(p.get('page') ?? 0);
      const size = Number(p.get('size') ?? 20);
      return {
        content: all.slice(page * size, (page + 1) * size).map((n) => ({ ...n })),
        page: { size, number: page, totalElements: all.length, totalPages: Math.ceil(all.length / size) },
      };
    }
    return undefined;
  };
}


export const notifications = _makeFixture(makeFakeNotifs());
