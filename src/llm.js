import Groq from 'groq-sdk';
import os from 'os';
import fs from 'fs';
import path from 'path';
import { getApiKey } from './config.js';

const MODEL = 'llama-3.3-70b-versatile';

function getShellName() {
  const shell = process.env.SHELL || process.env.ComSpec || '/bin/bash';
  return shell.split('/').pop().split('\\').pop();
}

function resolveKnownFolder(name) {
  const home = os.homedir();
  const oneDriveCandidate = process.env.OneDrive
    ? path.join(process.env.OneDrive, name)
    : path.join(home, 'OneDrive', name);
  const plainCandidate = path.join(home, name);

  if (fs.existsSync(oneDriveCandidate)) return oneDriveCandidate;
  if (fs.existsSync(plainCandidate)) return plainCandidate;
  return plainCandidate;
}

function buildSystemPrompt(history = []) {
  const folders = ['Desktop', 'Documents', 'Downloads', 'Pictures']
    .map((f) => `  - ${f}: ${resolveKnownFolder(f)}`)
    .join('\n');

  const recent = history.length
    ? '\nRecent commands in this session (for context):\n' +
      history
        .map(
          (h, i) =>
            `${i + 1}. User asked: "${h.query}"\n   Ran: ${h.command}\n   Output:\n   ${h.output || '(no output captured)'}`
        )
        .join('\n')
    : '';

  return `You are a shell command expert assistant.\nYour job is to convert natural language requests into shell commands.\n\nEnvironment:\n- OS: ${process.platform} (${os.release()})\n- Shell: ${getShellName()}\n- Home: ${os.homedir()}\n- Known folders:\n${folders}\n${recent}`;
}
