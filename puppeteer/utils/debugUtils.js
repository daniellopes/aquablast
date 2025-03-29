/**
 * Debug Utilities for Puppeteer
 * A collection of helper functions for debugging with Puppeteer
 */

/**
 * Takes multiple screenshots at different screen sizes
 * @param {import('puppeteer').Page} page - Puppeteer page object
 * @param {string} baseFilename - Base filename for screenshots
 */
export async function takeResponsiveScreenshots(page, baseFilename) {
  const viewports = [
    { width: 375, height: 667, name: 'mobile' },
    { width: 768, height: 1024, name: 'tablet' },
    { width: 1280, height: 800, name: 'desktop' },
    { width: 1920, height: 1080, name: 'large-desktop' }
  ];

  for (const viewport of viewports) {
    await page.setViewport(viewport);
    await page.screenshot({ 
      path: `${baseFilename}-${viewport.name}.png`,
      fullPage: true 
    });
    console.log(`Screenshot taken for ${viewport.name} viewport`);
  }
}

/**
 * Monitors network requests and logs them
 * @param {import('puppeteer').Page} page - Puppeteer page object
 */
export function monitorNetworkActivity(page) {
  page.on('request', request => {
    console.log(`➡️ Request: ${request.method()} ${request.url()}`);
  });
  
  page.on('response', response => {
    console.log(`⬅️ Response: ${response.status()} ${response.url()}`);
  });
  
  page.on('requestfailed', request => {
    console.error(`❌ Request failed: ${request.url()}`);
  });
}

/**
 * Injects a debugging console into the page
 * @param {import('puppeteer').Page} page - Puppeteer page object
 */
export async function injectDebugConsole(page) {
  await page.evaluate(() => {
    const debugDiv = document.createElement('div');
    debugDiv.id = 'puppeteer-debug-console';
    debugDiv.style.cssText = `
      position: fixed;
      bottom: 0;
      right: 0;
      width: 400px;
      height: 200px;
      background: rgba(0, 0, 0, 0.8);
      color: #0f0;
      font-family: monospace;
      padding: 10px;
      overflow: auto;
      z-index: 10000;
    `;
    document.body.appendChild(debugDiv);
    
    const originalConsole = window.console;
    
    function logToDiv(message, type = 'log') {
      const debugDiv = document.getElementById('puppeteer-debug-console');
      if (debugDiv) {
        const logLine = document.createElement('div');
        logLine.style.color = type === 'error' ? '#f00' : type === 'warn' ? '#ff0' : '#0f0';
        logLine.textContent = `[${type}] ${typeof message === 'object' ? JSON.stringify(message) : message}`;
        debugDiv.appendChild(logLine);
        debugDiv.scrollTop = debugDiv.scrollHeight;
      }
    }
    
    window.console.log = (...args) => {
      originalConsole.log(...args);
      args.forEach(arg => logToDiv(arg, 'log'));
    };
    
    window.console.error = (...args) => {
      originalConsole.error(...args);
      args.forEach(arg => logToDiv(arg, 'error'));
    };
    
    window.console.warn = (...args) => {
      originalConsole.warn(...args);
      args.forEach(arg => logToDiv(arg, 'warn'));
    };
    
    console.log('Debug console injected');
  });
}

/**
 * Traces page performance
 * @param {import('puppeteer').Page} page - Puppeteer page object
 * @param {string} outputPath - Path to save the trace file
 * @returns {Function} - Function to stop tracing
 */
export async function tracePerformance(page, outputPath) {
  await page.tracing.start({ path: outputPath, screenshots: true });
  console.log(`Performance tracing started. Will save to ${outputPath}`);
  
  // Return a function to stop tracing
  return async () => {
    await page.tracing.stop();
    console.log(`Performance tracing completed and saved to ${outputPath}`);
  };
} 