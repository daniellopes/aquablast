/**
 * DebugTools - Extended debugging capabilities for PuppeteerTool
 */

import { PuppeteerTool } from '../core/index.js';
import {
  takeResponsiveScreenshots,
  monitorNetworkActivity,
  injectDebugConsole,
  tracePerformance
} from './debugUtils.js';

class DebugTools extends PuppeteerTool {
  /**
   * Enable monitoring of network activity
   * @returns {this} - For method chaining
   */
  monitorNetwork() {
    if (!this.initialized) throw new Error('PuppeteerTool not initialized');
    monitorNetworkActivity(this.page);
    return this;
  }

  /**
   * Inject debug console into the page
   * @returns {Promise<this>} - For method chaining
   */
  async injectConsole() {
    if (!this.initialized) throw new Error('PuppeteerTool not initialized');
    await injectDebugConsole(this.page);
    return this;
  }

  /**
   * Take screenshots at various viewport sizes
   * @param {string} baseFilename - Base filename for screenshots
   * @returns {Promise<this>} - For method chaining
   */
  async takeScreenshots(baseFilename) {
    if (!this.initialized) throw new Error('PuppeteerTool not initialized');
    await takeResponsiveScreenshots(this.page, baseFilename);
    return this;
  }

  /**
   * Start performance tracing
   * @param {string} outputPath - Path to save the trace file
   * @returns {Promise<Function>} - Function to stop tracing
   */
  async startTracing(outputPath) {
    if (!this.initialized) throw new Error('PuppeteerTool not initialized');
    return await tracePerformance(this.page, outputPath);
  }
}

// Export a singleton instance
const debugTools = new DebugTools();

export default debugTools;
export { DebugTools }; 