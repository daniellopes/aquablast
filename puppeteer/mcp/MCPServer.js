/**
 * Puppeteer MCP Server
 * Model Control Plane server that provides a REST API for Puppeteer operations
 */

import express from 'express';
import bodyParser from 'body-parser';
import puppeteerTool from '../core/index.js';

class MCPServer {
  constructor(port = 3333) {
    this.port = port;
    this.app = express();
    this.puppeteerInitialized = false;
    this.setupMiddleware();
    this.setupRoutes();
    this.setupShutdown();
  }

  /**
   * Set up Express middleware
   */
  setupMiddleware() {
    this.app.use(bodyParser.json());
  }

  /**
   * Set up Express routes
   */
  setupRoutes() {
    // Health check endpoint
    this.app.get('/health', (req, res) => {
      res.status(200).json({ status: 'ok', puppeteerInitialized: this.puppeteerInitialized });
    });

    // Web search endpoint
    this.app.post('/search', this.handleSearch.bind(this));

    // Screenshot endpoint
    this.app.post('/screenshot', this.handleScreenshot.bind(this));

    // Content extraction endpoint
    this.app.post('/extract', this.handleExtract.bind(this));

    // API testing endpoint
    this.app.post('/test-api', this.handleTestApi.bind(this));
  }

  /**
   * Set up shutdown handlers
   */
  setupShutdown() {
    process.on('SIGINT', async () => {
      console.log('Shutting down MCP server...');
      if (this.puppeteerInitialized) {
        await puppeteerTool.close();
      }
      process.exit(0);
    });
  }

  /**
   * Ensure Puppeteer is initialized
   */
  async ensurePuppeteerInitialized() {
    if (!this.puppeteerInitialized) {
      try {
        await puppeteerTool.initialize({
          headless: 'new', // Use headless mode for server environment
        });
        this.puppeteerInitialized = true;
        console.log('Puppeteer initialized for MCP server');
      } catch (error) {
        console.error('Failed to initialize Puppeteer:', error);
        throw error;
      }
    }
  }

  /**
   * Start the server
   */
  start() {
    this.app.listen(this.port, () => {
      console.log(`Puppeteer MCP server running on port ${this.port}`);
      console.log('Available endpoints:');
      console.log('- GET  /health');
      console.log('- POST /search');
      console.log('- POST /screenshot');
      console.log('- POST /extract');
      console.log('- POST /test-api');
    });
  }

  /**
   * Handle search requests
   */
  async handleSearch(req, res) {
    try {
      const { query, options = {} } = req.body;
      
      if (!query) {
        return res.status(400).json({ error: 'Search query is required' });
      }
      
      await this.ensurePuppeteerInitialized();
      
      // Navigate to search engine
      await puppeteerTool.goto(`https://www.google.com/search?q=${encodeURIComponent(query)}`);
      
      // Wait for search results to load
      await puppeteerTool.getPage().waitForSelector('#search', { timeout: 5000 });
      
      // Extract search results
      const searchResults = await puppeteerTool.evaluate(() => {
        const results = [];
        const elements = document.querySelectorAll('#search .g');
        
        elements.forEach(element => {
          const titleElement = element.querySelector('h3');
          const linkElement = element.querySelector('a');
          const snippetElement = element.querySelector('.VwiC3b');
          
          if (titleElement && linkElement) {
            results.push({
              title: titleElement.textContent,
              url: linkElement.href,
              snippet: snippetElement ? snippetElement.textContent : ''
            });
          }
        });
        
        return results.slice(0, 5); // Return top 5 results
      });
      
      res.json({ results: searchResults });
    } catch (error) {
      console.error('Search error:', error);
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Handle screenshot requests
   */
  async handleScreenshot(req, res) {
    try {
      const { url, selector, fullPage = false } = req.body;
      
      if (!url) {
        return res.status(400).json({ error: 'URL is required' });
      }
      
      await this.ensurePuppeteerInitialized();
      
      // Navigate to URL
      await puppeteerTool.goto(url);
      
      // Wait for selector if provided
      if (selector) {
        await puppeteerTool.getPage().waitForSelector(selector, { timeout: 5000 });
      }
      
      // Take screenshot
      const screenshot = await puppeteerTool.getPage().screenshot({ 
        encoding: 'base64',
        fullPage
      });
      
      res.json({ 
        screenshot: `data:image/png;base64,${screenshot}`,
        url
      });
    } catch (error) {
      console.error('Screenshot error:', error);
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Handle content extraction requests
   */
  async handleExtract(req, res) {
    try {
      const { url, selectors = {} } = req.body;
      
      if (!url) {
        return res.status(400).json({ error: 'URL is required' });
      }
      
      await this.ensurePuppeteerInitialized();
      
      // Navigate to URL
      await puppeteerTool.goto(url);
      
      // Extract content based on selectors
      const content = await puppeteerTool.evaluate((selectors) => {
        const result = {};
        
        // Process each selector
        Object.entries(selectors).forEach(([key, selector]) => {
          const elements = document.querySelectorAll(selector);
          if (elements.length === 1) {
            // Single element
            result[key] = elements[0].textContent.trim();
          } else if (elements.length > 1) {
            // Multiple elements
            result[key] = Array.from(elements).map(el => el.textContent.trim());
          }
        });
        
        // If no selectors provided, extract main content
        if (Object.keys(selectors).length === 0) {
          const mainContent = document.querySelector('main') || 
                             document.querySelector('article') || 
                             document.querySelector('#content') ||
                             document.querySelector('.content');
          
          if (mainContent) {
            result.mainContent = mainContent.textContent.trim();
          } else {
            result.body = document.body.textContent.trim();
          }
          
          // Get meta information
          const title = document.querySelector('title');
          if (title) result.title = title.textContent.trim();
          
          const metaDescription = document.querySelector('meta[name="description"]');
          if (metaDescription) result.description = metaDescription.getAttribute('content');
        }
        
        return result;
      }, selectors);
      
      res.json({ url, content });
    } catch (error) {
      console.error('Content extraction error:', error);
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * Handle API test requests
   */
  async handleTestApi(req, res) {
    try {
      const { url, method = 'GET', headers = {}, body = null } = req.body;
      
      if (!url) {
        return res.status(400).json({ error: 'URL is required' });
      }
      
      await this.ensurePuppeteerInitialized();
      
      // Use Puppeteer to make API call
      const response = await puppeteerTool.evaluate(
        async (url, method, headers, body) => {
          try {
            const options = {
              method,
              headers: {
                'Content-Type': 'application/json',
                ...headers
              }
            };
            
            if (body && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
              options.body = JSON.stringify(body);
            }
            
            const response = await fetch(url, options);
            const contentType = response.headers.get('content-type') || '';
            
            let data;
            if (contentType.includes('application/json')) {
              data = await response.json();
            } else {
              data = await response.text();
            }
            
            return {
              status: response.status,
              statusText: response.statusText,
              headers: Object.fromEntries([...response.headers]),
              data
            };
          } catch (error) {
            return { error: error.message };
          }
        },
        url, method, headers, body
      );
      
      res.json(response);
    } catch (error) {
      console.error('API test error:', error);
      res.status(500).json({ error: error.message });
    }
  }
}

export default MCPServer; 