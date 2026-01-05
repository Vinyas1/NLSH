import * as clack from '@clack/prompts';
import chalk from 'chalk';

export function printBanner() {
  console.log(chalk.bold.cyan('\n  nlsh') + chalk.gray(' — natural language shell'));
  console.log(chalk.gray('  powered by Groq AI\n'));
}

export function printCommand(command) {
  console.log(
    chalk.gray('  ❯ ') + chalk.bold.greenBright(command)
  );
  console.log();
}

export function printError(msg) {
  console.log(chalk.red('  ✖ ') + chalk.red(msg));
}

export function printSuccess(msg) {
  console.log(chalk.green('\n  ✔ ') + chalk.gray(msg));
}

export function printInfo(msg) {
  console.log(chalk.cyan('  ℹ ') + chalk.gray(msg));
}
