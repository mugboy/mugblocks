// @ts-check
const {test, expect} = require('@playwright/test');

test('the editor loads without website-only features', async ({page}) => {
    // Capture uncaught page exceptions so a broken bundle fails with
    // the actual error rather than a generic visibility timeout.
    const pageErrors = [];
    page.on('pageerror', err => pageErrors.push(err.stack || err.message || String(err)));

    await page.goto('index.html');

    await expect(page.getByText('Sprite1', {exact: true}).first()).toBeVisible();
    for (const text of ['Share', 'See Project Page', 'scratch-user', 'Backpack']) {
        await expect(page.getByText(text, {exact: true})).toHaveCount(0);
    }

    await page.getByTitle('Add Extension').click();
    await expect(page.getByText('Music', {exact: true}).last()).toBeVisible();
    await expect(page.getByText('Text to Speech', {exact: true})).toBeHidden();
    await expect(page.getByText('Translate', {exact: true})).toBeHidden();

    expect(pageErrors, 'uncaught exceptions during editor load').toEqual([]);
});
