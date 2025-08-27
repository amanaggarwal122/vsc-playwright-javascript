// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig
({
  testDir: './tests/',
  reporter: 'html',

  use: 
  {
   browserName: 'chromium',
   headless: false,
   screenshot: 'on',
   trace: 'on',

  },

  
});

