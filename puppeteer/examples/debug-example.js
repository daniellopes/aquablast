/**
 * Puppeteer Debug Tools Example
 * 
 * This example demonstrates how to use the debug extensions
 * for enhanced debugging capabilities.
 */

import debugTools from '../utils/index.js';

async function runDebugExample() {
  try {
    // Initialize Puppeteer
    await debugTools.initialize({ headless: false });
    console.log('Debug tools initialized');
    
    // Enable network monitoring
    debugTools.monitorNetwork();
    console.log('Network monitoring enabled');
    
    // Navigate to a website
    await debugTools.goto('https://example.com');
    console.log('Navigated to example.com');
    
    // Inject debug console
    await debugTools.injectConsole();
    console.log('Debug console injected');
    
    // Take responsive screenshots
    await debugTools.takeScreenshots('example-responsive');
    console.log('Responsive screenshots taken');
    
    // Start performance tracing
    const stopTracing = await debugTools.startTracing('performance-trace.json');
    
    // Perform some actions
    await debugTools.evaluate(() => {
      console.log('Running in browser context');
      // Trigger some actions to trace
      for (let i = 0; i < 10; i++) {
        document.body.style.backgroundColor = i % 2 ? 'lightblue' : 'white';
      }
    });
    
    // Stop tracing
    await stopTracing();
    
    // Close browser
    await debugTools.close();
    console.log('Browser closed');
  } catch (error) {
    console.error('Error:', error);
    await debugTools.close();
  }
}

// Run the example
runDebugExample(); 