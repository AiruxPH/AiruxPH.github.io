/** Returns the first matching command name for `partial`, or null if none/ambiguous. */
export function autocompleteCommand(partial: string, commands: string[]): string | null {
  const clean = partial.trim().toLowerCase();
  if (!clean) return null;
  const matches = commands.filter((cmd) => cmd.startsWith(clean));
  return matches.length === 1 ? matches[0] : null;
}
