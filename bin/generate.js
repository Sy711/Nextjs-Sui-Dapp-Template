#!/usr/bin/env node

import inquirer from 'inquirer';
import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import chalk from 'chalk';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function generateProject() {
  const questions = [
    {
      type: 'input',
      name: 'projectName',
      message: 'What is the name of your project?',
      default: 'my-sui-dapp'
    },
    {
      type: 'list',
      name: 'network',
      message: 'Which Sui network do you want to use? (default testnet)',
      choices: ['devnet', 'testnet', 'mainnet'],
      default: 'testnet'
    }
  ];

  const answers = await inquirer.prompt(questions);

  const templateDir = path.join(__dirname, '..', 'template');
  const targetDir = path.join(process.cwd(), answers.projectName);

  try {
    if (await fs.pathExists(targetDir)) {
      console.error(chalk.red(`Error: Directory ${answers.projectName} already exists.`));
      process.exit(1);
    }

    await fs.copy(templateDir, targetDir);
    console.log(chalk.green(`Created project directory: ${targetDir}`));

    const rootPackageJsonPath = path.join(targetDir, 'package.json');
    const rootPackageJson = await fs.readJson(rootPackageJsonPath);
    rootPackageJson.name = answers.projectName;
    await fs.writeJson(rootPackageJsonPath, rootPackageJson, { spaces: 2 });

    const webPackageJsonPath = path.join(targetDir, 'web', 'package.json');
    const webPackageJson = await fs.readJson(webPackageJsonPath);
    webPackageJson.name = `${answers.projectName}-web`;
    await fs.writeJson(webPackageJsonPath, webPackageJson, { spaces: 2 });
    console.log(chalk.green('Updated package.json'));

    const envExamplePath = path.join(targetDir, 'web', 'env.example');
    const envPath = path.join(targetDir, 'web', '.env');
    let envContent = await fs.readFile(envExamplePath, 'utf8');
    envContent = envContent.replace(/^NEXT_PUBLIC_NETWORK=.*$/m, `NEXT_PUBLIC_NETWORK=${answers.network}`);
    await fs.writeFile(envPath, envContent);
    console.log(chalk.green('Created web/.env file'));

    const readmePath = path.join(targetDir, 'README.md');
    let readmeContent = await fs.readFile(readmePath, 'utf8');
    readmeContent = readmeContent.replace(/\{\{PROJECT_NAME\}\}/g, answers.projectName);
    await fs.writeFile(readmePath, readmeContent);

    try {
      execSync('git init', { cwd: targetDir, stdio: 'ignore' });
      console.log(chalk.green('Initialized a new Git repository'));
    } catch {
      console.warn(chalk.yellow('⚠️ Git init failed. You can initialize it manually.'));
    }

    console.log(chalk.green(`\nProject ${answers.projectName} has been created successfully!`));
    console.log(chalk.yellow('\nTo get started, run the following commands:'));
    console.log(chalk.cyan(`\ncd ${answers.projectName}`));
    console.log(chalk.cyan('npm install --prefix web'));
    console.log(chalk.cyan('npm run contract:build   # optional: build Move contracts'));
    console.log(chalk.cyan('npm run dev'));

  } catch (err) {
    console.error(chalk.red('Error creating project:'), err);
    process.exit(1);
  }
}

generateProject();
