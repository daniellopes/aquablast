/**
 * Basic Puppeteer Example
 * 
 * This example demonstrates how to use the core PuppeteerTool
 * to automate a simple web browsing task.
 */

import puppeteerTool from '../core/index.js';

async function runBasicExample() {
  try {
    // Initialize Puppeteer
    await puppeteerTool.initialize({ headless: false });
    console.log('Puppeteer initialized');
    
    // Navigate to a website
    await puppeteerTool.goto('https://example.com');
    console.log('Navigated to example.com');
    
    // Take a screenshot
    await puppeteerTool.screenshot('example.png');
    console.log('Screenshot saved to example.png');
    
    // Extract page title
    const title = await puppeteerTool.evaluate(() => document.title);
    console.log('Page title:', title);
    
    // Close browser
    await puppeteerTool.close();
    console.log('Browser closed');
  } catch (error) {
    console.error('Error:', error);
    await puppeteerTool.close();
  }
}

// Run the example
runBasicExample(); 