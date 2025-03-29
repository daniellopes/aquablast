/**
 * PuppeteerTool - A reusable debugging tool for web applications
 */

import puppeteer from 'puppeteer';

class PuppeteerTool {
  constructor() {
    this.browser = null;
    this.page = null;
    this.initialized = false;
  }

  /**
   * Initialize the Puppeteer instance
   * @param {Object} options - Browser launch options
   * @returns {Promise<void>}
   */
  async initialize(options = {}) {
    if (this.initialized) return;

    const defaultOptions = {
      headless: false,
      defaultViewport: null,
      args: ['--start-maximized']
    };

    try {
      this.browser = await puppeteer.launch({
        ...defaultOptions,
        ...options
      });
      
      this.page = await this.browser.newPage();
      this.initialized = true;
      
      console.log('PuppeteerTool initialized successfully');
    } catch (error) {
      console.error('Failed to initialize PuppeteerTool:', error);
      throw error;
    }
  }

  /**
   * Navigate to a URL
   * @param {string} url - URL to navigate to
   * @returns {Promise<this>} - For method chaining
   */
  async goto(url) {
    if (!this.initialized) await this.initialize();
    await this.page.goto(url);
    return this;
  }

  /**
   * Fill a form with given data
   * @param {Object} formData - Object with selectors as keys and values to fill
   * @returns {Promise<this>} - For method chaining
   */
  async fillForm(formData) {
    if (!this.initialized) throw new Error('PuppeteerTool not initialized');
    
    for (const [selector, value] of Object.entries(formData)) {
      await this.page.type(selector, String(value));
    }
    
    return this;
  }

  /**
   * Click an element on the page
   * @param {string} selector - CSS selector for the element
   * @returns {Promise<this>} - For method chaining
   */
  async click(selector) {
    if (!this.initialized) throw new Error('PuppeteerTool not initialized');
    await this.page.click(selector);
    return this;
  }

  /**
   * Wait for navigation to complete
   * @param {Object} options - Navigation options
   * @returns {Promise<this>} - For method chaining
   */
  async waitForNavigation(options = {}) {
    if (!this.initialized) throw new Error('PuppeteerTool not initialized');
    await this.page.waitForNavigation(options);
    return this;
  }

  /**
   * Take a screenshot of the current page
   * @param {string} path - Path to save the screenshot
   * @param {Object} options - Screenshot options
   * @returns {Promise<this>} - For method chaining
   */
  async screenshot(path, options = {}) {
    if (!this.initialized) throw new Error('PuppeteerTool not initialized');
    await this.page.screenshot({ path, ...options });
    return this;
  }

  /**
   * Evaluate JavaScript in the context of the page
   * @param {Function} fn - Function to be evaluated in the browser context
   * @param {...any} args - Arguments to pass to the function
   * @returns {Promise<any>} - Result of the evaluation
   */
  async evaluate(fn, ...args) {
    if (!this.initialized) throw new Error('PuppeteerTool not initialized');
    return await this.page.evaluate(fn, ...args);
  }

  /**
   * Close the browser
   * @returns {Promise<void>}
   */
  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
      this.page = null;
      this.initialized = false;
      console.log('PuppeteerTool closed');
    }
  }

  /**
   * Get the page object for advanced operations
   * @returns {import('puppeteer').Page}
   */
  getPage() {
    if (!this.initialized) throw new Error('PuppeteerTool not initialized');
    return this.page;
  }

  /**
   * Get the browser object for advanced operations
   * @returns {import('puppeteer').Browser}
   */
  getBrowser() {
    if (!this.initialized) throw new Error('PuppeteerTool not initialized');
    return this.browser;
  }
}

export default PuppeteerTool; 