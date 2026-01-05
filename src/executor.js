import { execa } from 'execa';
import { writeFile, unlink } from 'fs/promises';
import { tmpdir } from 'os';
import { join } from 'path';
import { randomUUID } from 'crypto';

export async function runCommand(command) {
  try {
    let result;

    if (process.platform === 'win32') {
      const scriptPath = join(tmpdir(), `nlsh-${randomUUID()}.cmd`);
      await writeFile(scriptPath, command, 'utf8');

      try {
        result = await execa(scriptPath, {
          stdio: ['inherit', 'pipe', 'pipe'],
          reject: false,
          shell: true,
        });
      } finally {
        await unlink(scriptPath).catch(() => {});
      }
    } else {
      const shell = process.env.SHELL || '/bin/bash';
      result = await execa(shell, ['-c', command], {
        stdio: ['inherit', 'pipe', 'pipe'],
        reject: false,
      });
    }

    if (result.stdout) process.stdout.write(result.stdout + '\n');
    if (result.stderr) process.stderr.write(result.stderr + '\n');

    return {
      success: result.exitCode === 0,
      exitCode: result.exitCode,
      output: (result.stdout || '') + (result.stderr ? '\n' + result.stderr : ''),
    };
  } catch (err) {
    return { success: false, error: err.message, output: '' };
  }
}
