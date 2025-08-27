import { test, expect } from '@playwright/test';
import Tesseract from 'tesseract.js';
import fs from 'fs';
import path from 'path';

test('Validate that Nokia text is present on the image', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com');
await page.pause();
  // Locate the Nokia image
  const imageLocator = await page.locator('img[src*="qa_slide_new.png"]');
//<img src="assets/images/qa_slide_new.png" alt="First slide">


  // Take a screenshot of the image only
  const imageBuffer = await imageLocator.screenshot({ type: 'png' });

  // Save locally for debugging (optional)
  fs.writeFileSync('title_slide.png', imageBuffer);

  // Local tessdata folder
  const trainedDataPath = path.resolve('./tessdata'); 

  // Run OCR on the image
 const result = await Tesseract.recognize(imageBuffer, 'eng', {
    langPath: trainedDataPath,
  });

  const extractedText = result.data.text;
  console.log('Extracted text:', extractedText);

  // Assert that "Nokia" appears in the recognized text
  expect(extractedText.toLowerCase()).toContain('academy');
});