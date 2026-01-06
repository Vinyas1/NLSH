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

    if (!getApiKey()) {
      printError('No API key found. Run: nlsh login (or set GROQ_API_KEY)');
      process.exit(1);
    }

    const spinner = startSpinner('Thinking...');

    let command;
    try {
      command = await translateToCommand(query, getHistory());
    } catch (err) {
      spinner.stop('Failed.');
      printError(err.message);
      process.exit(1);
    }

    spinner.stop('Done.');

    if (command === 'UNSAFE') {
      printError('That request looks dangerous. Refusing to generate a command.');
      process.exit(1);
    }
    if (command === 'UNKNOWN') {
      printError("Couldn't figure out a command for that. Try rephrasing.");
      process.exit(1);
    }

    printCommand(command);

    if (opts.explain) {
      const explainSpinner = startSpinner('Explaining...');
      const explanation = await explainCommand(command);
      explainSpinner.stop('');
      printInfo(explanation);
      console.log();
    }

    if (opts.dry) {
      printInfo('Dry run — command not executed.');
      process.exit(0);
    }

    const shouldRun = opts.yes || await askConfirm('Run this command?');

    if (!shouldRun) {
      printInfo('Skipped.');
      process.exit(0);
    }

    console.log();

    const { success, exitCode, output } = await runCommand(command);

    addHistoryEntry({
      query,
      command,
      cwd: process.cwd(),
      output: (output || '').slice(0, 2000),
    });

    if (success) {
      printSuccess(`Done (exit ${exitCode})`);
    } else {
      printError(`Command exited with code ${exitCode}`);
    }
  });

program
  .command('login')
  .description('Save your Groq API key')
  .action(async () => {
    printBanner();
    intro('Set up your Groq API key');
    const key = await askText('Enter your Groq API key', 'gsk_...');
    if (!key || key.trim().length < 10) {
      printError('Invalid key.');
      process.exit(1);
    }
    setApiKey(key.trim());
    printSuccess(`Key saved to: ${getConfigPath()}`);
    outro("You're all set! Try: nlsh \"list files modified today\"");
  });

program
  .command('logout')
  .description('Remove your saved Groq API key')
  .action(() => {
    clearApiKey();
    printSuccess('API key removed.');
  });

program
  .command('config')
  .description('Show config file location')
  .action(() => {
    printInfo(`Config file: ${getConfigPath()}`);
  });

program
  .command('forget')
  .description('Clear nlsh session history/memory')
  .action(() => {
    clearHistory();
    printSuccess('History cleared.');
  });

program.parse();
