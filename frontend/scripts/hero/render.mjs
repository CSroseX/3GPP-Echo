/**
 * Render the hero pictures (static/hero/*.webp) from scene.html with three.js in headless Chrome.
 *
 *   npm install --no-save three@0.170.0 playwright-core@1.66.1
 *   node scripts/hero/render.mjs [outDir]        (default static/hero; set CHROME if Chrome is elsewhere)
 *
 * Needs a GPU. If the index changes, update `blocks` in scene.html (passages per spec, then columns)
 * and the counts in src/lib/content/. The lifted clause's text is drawn in `sheetTex`.
 */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.argv[2] ?? join(here, '../../static/hero');
const three = dirname(fileURLToPath(import.meta.resolve('three')));
const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';

// name, width, height, light samples, scene flags
const pictures = [
	['day', 2560, 1600, 256, ''],
	['night', 2560, 1600, 256, '&night'],
	['day-phone', 1080, 1560, 256, '&phone'],
	['night-phone', 1080, 1560, 200, '&phone&night']
];

mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
	executablePath: chrome,
	args: ['--enable-gpu', '--ignore-gpu-blocklist', ...(process.platform === 'win32' ? ['--use-angle=d3d11'] : [])]
});
try {
	for (const [name, w, h, samples, flags] of pictures) {
		for (const layer of ['base', 'sheet']) {
			const page = await browser.newPage();
			page.on('pageerror', (e) => console.error(e.message));
			// Served from a made-up address so the scene can import three.js as a module.
			await page.route('http://scene.local/**', (route) => {
				const path = new URL(route.request().url()).pathname;
				if (path === '/') return route.fulfill({ contentType: 'text/html', body: readFileSync(join(here, 'scene.html')) });
				const file = path === '/three.js' ? 'three.module.min.js' : path.slice(1);
				try {
					return route.fulfill({ contentType: 'text/javascript', body: readFileSync(join(three, file)) });
				} catch {
					return route.abort();
				}
			});
			await page.goto(`http://scene.local/?w=${w}&h=${h}&n=${samples}${flags}&layer=${layer}`);
			await page.waitForFunction('window.done', null, { timeout: 120_000 });
			const data = await page.evaluate(() => document.querySelector('canvas').toDataURL('image/webp', 0.9));
			writeFileSync(join(out, `${name}-${layer}.webp`), Buffer.from(data.split(',')[1], 'base64'));
			console.log(`${name}-${layer}: ${await page.evaluate('window.total')} sheets`);
			await page.close();
		}
	}
} finally {
	await browser.close();
}
