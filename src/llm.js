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
