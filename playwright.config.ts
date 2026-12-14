import { defineConfig } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';

const ENV = process.env.ENV || 'qa';
dotenv.config({ path: path.resolve(process.cwd(), `.env.${ENV}`) });

export default defineConfig({
  testDir: './tests',
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html', open: 'never' }],
  ],
  use: {
    baseURL: process.env.BASE_URL,
  },
  projects: [
    { name: 'api', testDir: './tests/api' },
  ],
});