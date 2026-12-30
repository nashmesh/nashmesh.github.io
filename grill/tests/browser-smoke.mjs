// Run with a Playwright package and browser installed, against the local pilot.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const browser = await chromium.launch({headless: true});
try {
  const page = await browser.newPage({viewport: {width: 390, height: 844}});
  const errors = [];
  // The existing site loads map code twice on every page; only ignore that known baseline error.
  page.on('pageerror', error => {
    if (error.message !== "Identifier 'mallaURL' has already been declared") errors.push(error.message);
  });
  await page.route('**/api/grill', async route => {
    const input = route.request().postDataJSON();
    const result = input.turns.length ? {draft: {title: 'Map legend', problem: 'The colors for node types are confusing.'}} : {question: 'Which map legend entry is confusing?'};
    await route.fulfill({json: {...result, related: []}});
  });
  await page.goto(process.env.PILOT_URL || 'http://127.0.0.1:8364/suggest/');
  await page.getByLabel('What would you like NashMesh to change?').fill('The coverage map needs a better legend.');
  await page.getByRole('button', {name: 'Start interview'}).click();
  await page.getByLabel('Which map legend entry is confusing?').fill('The colors for node types.');
  await page.getByRole('button', {name: 'Continue'}).click();
  await page.getByLabel('Issue title').fill('Explain node colors in the map legend');
  const url = new URL(await page.getByRole('link', {name: 'Open draft on GitHub'}).getAttribute('href'));
  assert.equal(url.pathname, '/nashmesh/nashmesh.github.io/issues/new');
  assert.equal(url.searchParams.get('title'), 'Explain node colors in the map legend');
  assert.match(url.searchParams.get('body'), /node types/);
  await page.getByRole('button', {name: 'Start over'}).click();
  await page.unroute('**/api/grill');
  await page.route('**/api/grill', async route => {
    const {turns} = route.request().postDataJSON();
    if (turns.length === 2) await route.fulfill({status: 503, json: {error: 'Offline'}});
    else await route.fulfill({json: {question: `Follow-up ${turns.length + 1}?`}});
  });
  await page.getByLabel('What would you like NashMesh to change?').fill('a'.repeat(1000));
  await page.getByRole('button', {name: 'Start interview'}).click();
  await page.getByLabel('Follow-up 1?').fill('b'.repeat(600));
  await page.getByRole('button', {name: 'Continue'}).click();
  await page.getByLabel('Follow-up 2?').fill('c'.repeat(595) + 'END!!');
  await page.getByRole('button', {name: 'Continue'}).click();
  await page.getByText('Your text is still here.', {exact: false}).waitFor();
  await page.getByRole('button', {name: 'Write my own draft'}).click();
  assert.match(await page.getByLabel('Issue description (Markdown)').inputValue(), /c{595}END!!/);
  assert.deepEqual(errors, []);
  console.log('Mobile interview, editable draft and GitHub handoff verified.');
} finally { await browser.close(); }
