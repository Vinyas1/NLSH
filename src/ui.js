import * as clack from '@clack/prompts';
import chalk from 'chalk';

export function printBanner() {
  console.log(chalk.bold.cyan('\n  nlsh') + chalk.gray(' — natural language shell'));
  console.log(chalk.gray('  powered by Groq AI\n'));
}
