import {expect} from '@playwright/test';

export const open = async (page) => {
    await page.goto('/');
    
    // the server sends the path for the prompt label after the connection,
    
    // and the prompt is redrawn: text typed before that can be lost
    await expect(page.locator('.jqconsole-prompt')).toContainText(/\/\S*> /);
};

export const getPromptPoint = async (page) => {
    const box = await page
        .locator('.jqconsole-prompt')
        .boundingBox();
    
    return {
        x: box.x + 40,
        y: box.y + box.height / 2,
    };
};

export const getTagAt = ({x, y}, page) => page.evaluate(
    ({x, y}) => document.elementFromPoint(x, y).tagName,
    {
        x,
        y,
    },
);
