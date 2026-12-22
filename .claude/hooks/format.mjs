// Formats the file Claude just edited, so `npm run format:check` passes in CI.
// Never blocks the edit: without node_modules, or on a syntax error, it does nothing.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const file = JSON.parse(readFileSync(0, 'utf8')).tool_input?.file_path;

if (file && /\.(jsx?|tsx?|json|md)$/.test(file)) {
  // The nearest package.json is the right root inside a git worktree too
  let root = dirname(file);
  while (!existsSync(join(root, 'package.json')) && root !== dirname(root)) root = dirname(root);

  const prettier = join(root, 'node_modules', 'prettier', 'bin', 'prettier.cjs');
  if (existsSync(prettier)) {
    spawnSync(process.execPath, [prettier, '--write', '--log-level', 'silent', file], {
      cwd: root,
    });
  }
}
