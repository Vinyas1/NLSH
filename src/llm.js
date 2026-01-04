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

  return `You are a shell command expert assistant.
Your job is to convert natural language requests into shell commands.

Environment:
- OS: ${process.platform} (${os.release()})
- Shell: ${getShellName()}
- Home: ${os.homedir()}
- Known folders (use these EXACT paths, they may be redirected e.g. into OneDrive):
${folders}
${recent}

Rules:
- Return ONLY the raw shell command — nothing else
- No markdown, no backticks, no explanations, no newlines
- Always use the exact known-folder paths given above when the user refers to Desktop, Documents, Downloads, or Pictures
- Use the recent command history above to resolve references like "that file", "the one I just listed", "the 3rd item"
- If the request is ambiguous, pick the most common interpretation
- If the request is clearly dangerous (e.g., wipes the disk, deletes system files, rm -rf /), return exactly: UNSAFE
- If you truly cannot determine a command, return exactly: UNKNOWN`;
}

function getClient() {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('No API key found. Run: nlsh login  (or set GROQ_API_KEY env var)');
  }
  return new Groq({ apiKey });
}

export async function translateToCommand(naturalLanguage, history = []) {
  const groq = getClient();

  const completion = await groq.chat.completions.create({
    model: MODEL,
    temperature: 0.1,
    messages: [
      { role: 'system', content: buildSystemPrompt(history) },
      { role: 'user', content: naturalLanguage },
    ],
  });

  return completion.choices[0].message.content.trim();
}

export async function explainCommand(command) {
  const groq = getClient();

  const completion = await groq.chat.completions.create({
    model: MODEL,
    messages: [
      {
        role: 'user',
        content: `Explain this shell command in plain English in 1-2 short sentences. Be concise.\n\nCommand: ${command}`,
      },
    ],
  });

  return completion.choices[0].message.content.trim();
}
