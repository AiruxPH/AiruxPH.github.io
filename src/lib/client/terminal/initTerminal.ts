import { autocompleteCommand } from './autocompleteCommand';
import { runTerminalCommand } from './runTerminalCommand';
import type { TerminalData, TerminalLine } from './terminalTypes';

const COMMANDS = ['help', 'whoami', 'about', 'skills', 'projects', 'pubs', 'papers', 'certs', 'contact', 'theme', 'intro', 'open', 'clear'];

function appendLines(output: HTMLElement, lines: TerminalLine[]): void {
  for (const line of lines) {
    const p = document.createElement('p');
    p.className = line.tone ? `term-line term-${line.tone}` : 'term-line';
    if (line.html) p.innerHTML = line.html;
    else p.textContent = line.text ?? '';
    output.appendChild(p);
  }
  output.scrollTop = output.scrollHeight;
}

/** Wires the interactive Home terminal widget (chips, input, Tab autocomplete, Up/Down history). */
export function initTerminal(): void {
  const root = document.querySelector<HTMLElement>('[data-terminal]');
  const dataEl = document.querySelector<HTMLScriptElement>('[data-terminal-data]');
  if (!root || !dataEl || root.dataset.terminalBound === 'true') return;
  root.dataset.terminalBound = 'true';

  const data = JSON.parse(dataEl.textContent ?? '{}') as TerminalData;
  const output = root.querySelector<HTMLElement>('[data-terminal-output]');
  const form = root.querySelector<HTMLFormElement>('[data-terminal-form]');
  const input = root.querySelector<HTMLInputElement>('[data-terminal-input]');
  const chips = root.querySelectorAll<HTMLButtonElement>('[data-terminal-chip]');
  if (!output || !form || !input) return;

  const history: string[] = [];
  let historyIndex = -1;

  const execute = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    history.push(cmd);
    historyIndex = history.length;

    appendLines(output, [{ text: `visitor@airuxph:~$ ${cmd}`, tone: 'muted' }]);
    const result = runTerminalCommand(cmd, data);
    if (result.clear) {
      output.innerHTML = '';
      return;
    }
    appendLines(output, result.lines);
    if (result.navigateTo) {
      const link = document.querySelector<HTMLAnchorElement>(`header nav a[href="${result.navigateTo}"]`);
      if (link) link.click();
      else window.location.href = result.navigateTo;
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    execute(input.value);
    input.value = '';
  });

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      execute(chip.dataset.terminalChip ?? '');
      input.focus();
    });
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      const completed = autocompleteCommand(input.value, COMMANDS);
      if (completed) {
        event.preventDefault();
        input.value = completed;
      }
    } else if (event.key === 'ArrowUp') {
      if (history.length === 0) return;
      event.preventDefault();
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = history[historyIndex] ?? '';
    } else if (event.key === 'ArrowDown') {
      if (history.length === 0) return;
      event.preventDefault();
      historyIndex = Math.min(history.length, historyIndex + 1);
      input.value = history[historyIndex] ?? '';
    }
  });
}
