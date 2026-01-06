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

program
  .argument('[query...]', 'Natural language query')
  .option('-d, --dry', 'Show command without running it')
  .option('-e, --explain', 'Explain what the command does before running')
  .option('-y, --yes', 'Skip confirmation and run immediately')
  .action(async (queryParts, opts) => {
    printBanner();

    let query = queryParts.join(' ');
    if (!query) {
      query = await askText('What do you want to do?', 'e.g. list all .js files modified today');
    }
  });
