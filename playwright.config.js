import process from 'node:process';
import {defineConfig} from '@playwright/test';

const PORT = 3010;

export default defineConfig({
    testDir: './test-e2e',
    timeout: 30_000,
    forbidOnly: Boolean(process.env.CI),
    retries: process.env.CI ? 2 : 0,
    reporter: 'list',
    expect: {
        timeout: 10_000,
    },
    use: {
        baseURL: `http://localhost:${PORT}`,
        headless: true,
        video: 'retain-on-failure',
    },
    webServer: {
        command: 'node bin/console',
        env: {
            PORT: String(PORT),
        },
        url: `http://localhost:${PORT}`,
        reuseExistingServer: false,
        timeout: 15_000,
    },
});
