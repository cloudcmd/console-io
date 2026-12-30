import {test, expect} from '@playwright/test';
import {
    open,
    getPromptPoint,
    getTagAt,
} from './helper.js';

test('CNS-05: a command runs and the output is shown', async ({page}) => {
    await open(page);
    
    // the shell computes the result, so it is not the echo of the typed command
    await page.keyboard.type('echo e2e-$((40 + 2))');
    await page.keyboard.press('Enter');
    
    await expect(page.locator('.log-msg', {
        hasText: 'e2e-42',
    })).toBeVisible();
});

test('CNS-06: desktop: the prompt is not covered by the input', async ({page}) => {
    await open(page);
    
    const point = await getPromptPoint(page);
    const tag = await getTagAt(point, page);
    
    expect(tag).not.toBe('INPUT');
    expect(tag).not.toBe('TEXTAREA');
});
