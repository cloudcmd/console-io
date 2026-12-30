import {
    devices,
    test,
    expect,
} from '@playwright/test';
import {
    open,
    getPromptPoint,
    getTagAt,
} from './helper.js';

test.use(devices['Pixel 7']);

// Android Chrome shows the soft keyboard when a tap lands on an input.

// The input of jq-console is 2px wide and hidden in a container with zero

// height, so a tap on the prompt hits a <span> and the keyboard depends on

// a script that calls focus(). The real input should lie over the prompt

// line, while the prompt text and the block cursor are still drawn by jq-console.
test('CNS-01: mobile: the prompt line is covered by the real input', async ({page}) => {
    await open(page);
    
    const point = await getPromptPoint(page);
    const tag = await getTagAt(point, page);
    
    expect(tag).toBe('INPUT');
});

test('CNS-02: mobile: a tap on the prompt starts on the input and focuses it', async ({page}) => {
    await open(page);
    
    await page.evaluate(() => {
        document.activeElement.blur();
        globalThis.__events = [];
        
        for (const type of ['touchstart', 'focus'])
            globalThis.addEventListener(type, ({target}) => {
                globalThis.__events.push(`${type}@${target.tagName}`);
            }, true);
    });
    
    const {x, y} = await getPromptPoint(page);
    await page.touchscreen.tap(x, y);
    
    const events = await page.evaluate(() => globalThis.__events);
    
    expect(events).toEqual([
        'touchstart@INPUT',
        'focus@INPUT',
    ]);
});

test('CNS-03: mobile: text typed after a tap is shown in the prompt', async ({page}) => {
    await open(page);
    
    const {x, y} = await getPromptPoint(page);
    await page.touchscreen.tap(x, y);
    await page.keyboard.type('ls -la');
    
    await expect(page.locator('.jqconsole-prompt-text')).toHaveText('ls -la');
});

test('CNS-04: mobile: the cursor is still the gray block', async ({page}) => {
    await open(page);
    
    const {x, y} = await getPromptPoint(page);
    await page.touchscreen.tap(x, y);
    
    const cursor = page.locator('.jqconsole-cursor');
    
    await expect(cursor).toHaveCSS('background-color', 'rgb(153, 153, 153)');
});
