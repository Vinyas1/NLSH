import { execa } from 'execa';
import { writeFile, unlink } from 'fs/promises';
import { tmpdir } from 'os';
import { join } from 'path';
import { randomUUID } from 'crypto';

export async function runCommand(command) {
  try {
    let result;

    if (process.platform === 'win32') {
      // Windows: write to a temp .cmd file and execute it
    } else {
      const shell = process.env.SHELL || '/bin/bash';
      result = await execa(shell, ['-c', command], {
        stdio: ['inherit', 'pipe', 'pipe'],
        reject: false,
      });
    }

    return { success: true, exitCode: 0, output: '' };
  } catch (err) {
    return { success: false, error: err.message, output: '' };
  }
}
