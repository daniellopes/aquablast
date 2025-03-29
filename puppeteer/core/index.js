/**
 * Puppeteer Tool Instance
 * Exports a singleton instance of the PuppeteerTool
 */

import PuppeteerTool from './PuppeteerTool.js';

// Create and export a singleton instance
const puppeteerTool = new PuppeteerTool();

export default puppeteerTool;
export { PuppeteerTool }; 