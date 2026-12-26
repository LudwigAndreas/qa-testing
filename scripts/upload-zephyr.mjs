// Zephyr Scale Cloud only. Test one upload to confirm case keys are matched.
import { readFile } from 'node:fs/promises';

const { ZEPHYR_TOKEN, ZEPHYR_PROJECT_KEY } = process.env;
if (!ZEPHYR_TOKEN || !ZEPHYR_PROJECT_KEY) throw new Error('Set ZEPHYR_TOKEN and ZEPHYR_PROJECT_KEY');

const form = new FormData();
form.append('file', new Blob([await readFile('results/junit.xml')], { type: 'application/xml' }), 'junit.xml');

const url = new URL('https://api.zephyrscale.smartbear.com/v2/automations/executions/junit');
url.searchParams.set('projectKey', ZEPHYR_PROJECT_KEY);
url.searchParams.set('autoCreateTestCases', 'false');

const response = await fetch(url, { method: 'POST', headers: { Authorization: `Bearer ${ZEPHYR_TOKEN}` }, body: form });
const body = await response.text();
if (!response.ok) throw new Error(`Upload failed ${response.status}: ${body}`);
console.log(body);
