const { test, expect } = require('@playwright/test');
const fs = require('fs');
const { PNG } = require('pngjs');
const pixelmatch = require('pixelmatch').default;
const path = require('path');

test('Validate Nokia image matches baseline', async ({ page }, testInfo) => {
  await page.goto('https://rahulshettyacademy.com');
await page.pause();
  // Screenshot the target image
  const imageLocator = page.locator('img[src*="qa_slide_new.png"]');
  const currentImagePath = path.join(testInfo.outputDir, 'current-image.png');
  await imageLocator.screenshot({ path: currentImagePath });

  // Paths
  const baselinePath = path.resolve('baseline-image.png');
  const diffPath = path.join(testInfo.outputDir, 'diff.png');

  // Read images
  const img1 = PNG.sync.read(fs.readFileSync(baselinePath));
  const img2 = PNG.sync.read(fs.readFileSync(currentImagePath));
  const { width, height } = img1;

  // Create diff
  const diff = new PNG({ width, height });
  const mismatchedPixels = pixelmatch(
    img1.data,
    img2.data,
    diff.data,
    width,
    height,
    { threshold: 0.1 }
  );

  // Save diff
  fs.writeFileSync(diffPath, PNG.sync.write(diff));

  // Attach current, baseline, and diff images to the report
  await testInfo.attach('Baseline Image', {
    path: baselinePath,
    contentType: 'image/png'
  });

  await testInfo.attach('Current Image', {
    path: currentImagePath,
    contentType: 'image/png'
  });

  await testInfo.attach('Diff Image', {
    path: diffPath,
    contentType: 'image/png'
  });

  // Fail test if mismatch found
  expect(mismatchedPixels, `Found ${mismatchedPixels} pixel differences`).toBe(0);
});