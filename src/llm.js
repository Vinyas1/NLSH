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
