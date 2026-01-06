#!/usr/bin/env node

import { Command } from 'commander';
import { intro, outro } from '@clack/prompts';
import { translateToCommand, explainCommand } from './llm.js';
import { runCommand } from './executor.js';
import { setApiKey, getApiKey, clearApiKey, getConfigPath } from './config.js';
import { getHistory, addHistoryEntry, clearHistory } from './config.js';
import {
  printBanner,
  printCommand,
  printError,
  printSuccess,
  printInfo,
  askConfirm,
  askText,
  startSpinner,
} from './ui.js';

const program = new Command();

program
  .name('nlsh')
  .description('Natural language shell commands, powered by Groq AI')
  .version('0.1.0');
