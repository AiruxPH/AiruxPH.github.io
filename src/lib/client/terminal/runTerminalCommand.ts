import { applyTheme } from '@/lib/client/theme/applyTheme';
import { playIntroSplash } from '@/lib/client/intro/playIntroSplash';
import type { TerminalCommandResult, TerminalData } from './terminalTypes';

const ROUTES: Record<string, string> = {
  home: '/',
  about: '/about',
  projects: '/projects',
  gallery: '/gallery',
  contact: '/contact',
};

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Evaluates a terminal command against the portfolio's serialized data. */
export function runTerminalCommand(raw: string, data: TerminalData): TerminalCommandResult {
  const trimmed = raw.trim();
  if (!trimmed) return { lines: [] };

  const [cmd, ...args] = trimmed.split(/\s+/);
  const command = cmd.toLowerCase();
  const arg = args.join(' ').toLowerCase();

  switch (command) {
    case 'clear':
      return { clear: true, lines: [] };

    case 'help':
      return {
        lines: [
          { text: 'Available commands:', tone: 'accent' },
          { text: '  whoami / about   — Bio, course, location & motto' },
          { text: '  skills           — Technical skills by category' },
          { text: '  projects         — List all projects with links' },
          { text: '  pubs             — Published research papers' },
          { text: '  certs            — Cisco CCNA certifications' },
          { text: '  contact          — Email addresses & social handles' },
          { text: '  theme [dark|light] — Switch colour theme' },
          { text: '  intro            — Replay the opening boot animation' },
          { text: '  open <page>      — Navigate (home, about, projects, gallery, contact)' },
          { text: '  clear            — Clear terminal output' },
        ],
      };

    case 'whoami':
    case 'about':
      return {
        lines: [
          { text: `${data.name} (${data.handle})`, tone: 'accent' },
          { text: `${data.role} · ${data.course} (${data.year})` },
          { text: `Location: ${data.location}`, tone: 'muted' },
          { text: `Motto: "${data.motto}"`, tone: 'muted' },
        ],
      };

    case 'skills':
      return {
        lines: [
          { text: 'Technical Skills:', tone: 'accent' },
          ...data.skills.map((group) => ({ text: `  ${group.name}: ${group.items.join(', ')}` })),
        ],
      };

    case 'projects':
      return {
        lines: [
          { text: `Projects (${data.projects.length}):`, tone: 'accent' },
          ...data.projects.map((p) => ({
            html: `  <a href="/projects/${escapeHtml(p.id)}">${escapeHtml(p.title)}</a> <span class="term-muted">[${escapeHtml(p.category)}]</span> — ${escapeHtml(p.summary)}`,
          })),
        ],
      };

    case 'pubs':
    case 'papers':
      return {
        lines: [
          { text: `Publications (${data.pubs.length}):`, tone: 'accent' },
          ...data.pubs.flatMap((pub) => [
            { text: `  • ${pub.title}` },
            {
              html: `    <span class="term-muted">${escapeHtml(pub.venueShort)} · ${escapeHtml(pub.volumeIssue)}</span> · <a href="${escapeHtml(pub.articleUrl)}" target="_blank" rel="noopener noreferrer">Article</a> · <a href="${escapeHtml(pub.doiUrl)}" target="_blank" rel="noopener noreferrer">DOI</a>`,
            },
          ]),
        ],
      };

    case 'certs':
      return {
        lines: [
          { text: 'Certifications:', tone: 'accent' },
          ...data.certs.map((c) => ({ text: `  • ${c.title} (${c.date}) — ${c.issuer}` })),
          { html: `  View full certificates on <a href="/about#certifications">/about#certifications</a>.`, tone: 'muted' },
        ],
      };

    case 'contact':
      return {
        lines: [
          { text: 'Contact:', tone: 'accent' },
          ...data.emails.map((email) => ({ html: `  Email: <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>` })),
          { text: `  Socials: ${data.socials.map((s) => `${s.label} (${s.handle})`).join(' · ')}`, tone: 'muted' },
        ],
      };

    case 'theme': {
      const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
      const next = arg === 'dark' || arg === 'light' ? arg : current === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
      return { lines: [{ text: `Theme set to ${next}.`, tone: 'accent' }] };
    }

    case 'intro':
      playIntroSplash(true);
      return { lines: [{ text: 'Replaying boot sequence...', tone: 'accent' }] };

    case 'open': {
      const target = ROUTES[arg];
      if (!target) {
        return {
          lines: [{ text: `Unknown page "${arg || '(empty)'}". Try: ${Object.keys(ROUTES).join(', ')}`, tone: 'error' }],
        };
      }
      return {
        navigateTo: target,
        lines: [{ text: `Opening ${target}...`, tone: 'accent' }],
      };
    }

    default:
      return {
        lines: [{ text: `Command not found: ${command}. Type "help" for available commands.`, tone: 'error' }],
      };
  }
}
