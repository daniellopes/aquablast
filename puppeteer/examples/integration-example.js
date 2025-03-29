/**
 * Application Integration Example
 * 
 * This example demonstrates how you can integrate Puppeteer
 * into your application code for debugging and testing.
 */

import puppeteerTool from '../core/index.js';

// Example API client with Puppeteer debugging
class APIClient {
  constructor(baseURL, options = {}) {
    this.baseURL = baseURL;
    this.options = options;
    this.debug = options.debug || false;
  }

  /**
   * Initialize the client
   */
  async initialize() {
    // Initialize Puppeteer if in debug mode
    if (this.debug) {
      try {
        await puppeteerTool.initialize();
        await puppeteerTool.monitorNetwork();
        console.log('API Client debug mode enabled with Puppeteer');
      } catch (error) {
        console.error('Failed to initialize Puppeteer for debugging:', error);
        this.debug = false;
      }
    }
  }

  /**
   * Send a request to the API
   */
  async request(method, endpoint, data = null) {
    const requestId = Math.random().toString(36).substring(2, 9);
    const url = `${this.baseURL}${endpoint}`;
    
    // Debug request with Puppeteer
    if (this.debug && puppeteerTool.initialized) {
      const currentUrl = await puppeteerTool.evaluate(() => window.location.href);
      
      await puppeteerTool.goto('data:text/html,<html><body><h1>API Debug Console</h1><div id="content"></div></body></html>');
      
      // Show request details
      await puppeteerTool.evaluate((method, endpoint, data) => {
        const content = document.getElementById('content');
        
        // Create request card
        const card = document.createElement('div');
        card.style.cssText = 'margin: 10px; padding: 15px; border: 1px solid #ccc; border-radius: 5px; font-family: monospace;';
        
        // Request header
        const header = document.createElement('div');
        header.style.cssText = 'margin-bottom: 10px; padding-bottom: 10px; border-bottom: 1px solid #eee;';
        header.innerHTML = `<strong>${method} ${endpoint}</strong>`;
        card.appendChild(header);
        
        // Request body
        if (data) {
          const body = document.createElement('div');
          body.style.cssText = 'margin-bottom: 10px; padding: 10px; background: #f5f5f5; border-radius: 3px; overflow: auto;';
          body.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
          card.appendChild(body);
        }
        
        content.appendChild(card);
        console.log(`Debug: Sending ${method} request to ${endpoint}`);
      }, method, endpoint, data);
    }
    
    // Prepare request options
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...this.options.headers
      }
    };
    
    if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
      options.body = JSON.stringify(data);
    }
    
    try {
      // Send the request
      const response = await fetch(url, options);
      const contentType = response.headers.get('content-type') || '';
      let responseData;
      
      if (contentType.includes('application/json')) {
        responseData = await response.json();
      } else {
        responseData = await response.text();
      }
      
      // Debug response with Puppeteer
      if (this.debug && puppeteerTool.initialized) {
        await puppeteerTool.evaluate((requestId, response, error) => {
          const content = document.getElementById('content');
          const cards = content.querySelectorAll('div');
          const card = cards[cards.length - 1]; // Get the last card
          
          // Response section
          const responseDiv = document.createElement('div');
          responseDiv.style.cssText = 'margin-top: 15px; padding-top: 10px; border-top: 1px dashed #ccc;';
          
          // Response status
          const status = document.createElement('div');
          status.style.cssText = `padding: 5px; border-radius: 3px; margin-bottom: 10px; 
            background-color: ${response.status >= 200 && response.status < 300 ? '#dff0d8' : '#f2dede'};
            color: ${response.status >= 200 && response.status < 300 ? '#3c763d' : '#a94442'};`;
          status.textContent = `Status: ${response.status} ${response.statusText || ''}`;
          responseDiv.appendChild(status);
          
          // Response data
          const data = document.createElement('div');
          data.style.cssText = 'padding: 10px; background: #f5f5f5; border-radius: 3px; overflow: auto;';
          data.innerHTML = `<pre>${typeof response.data === 'object' ? 
            JSON.stringify(response.data, null, 2) : response.data}</pre>`;
          responseDiv.appendChild(data);
          
          card.appendChild(responseDiv);
          console.log(`Debug: Received response with status ${response.status}`);
        }, requestId, {
          status: response.status,
          statusText: response.statusText,
          data: responseData
        });
      }
      
      // Handle error responses
      if (!response.ok) {
        throw new Error(`API error (${response.status}): ${
          typeof responseData === 'object' ? JSON.stringify(responseData) : responseData
        }`);
      }
      
      return responseData;
    } catch (error) {
      // Debug error with Puppeteer
      if (this.debug && puppeteerTool.initialized) {
        await puppeteerTool.evaluate((requestId, error) => {
          const content = document.getElementById('content');
          const cards = content.querySelectorAll('div');
          const card = cards[cards.length - 1]; // Get the last card
          
          // Error section
          const errorDiv = document.createElement('div');
          errorDiv.style.cssText = 'margin-top: 15px; padding: 10px; border-radius: 3px; background-color: #f2dede; color: #a94442;';
          errorDiv.innerHTML = `<strong>Error:</strong> ${error}`;
          card.appendChild(errorDiv);
          
          console.error(`Debug: Request failed with error: ${error}`);
        }, requestId, error.message);
      }
      
      throw error;
    }
  }

  /**
   * Close the debug tools
   */
  async close() {
    if (this.debug && puppeteerTool.initialized) {
      await puppeteerTool.close();
    }
  }
}

// Example usage
async function runExample() {
  // Initialize API client with debug mode
  const client = new APIClient('https://jsonplaceholder.typicode.com', { debug: true });
  await client.initialize();
  
  try {
    // GET request example
    console.log('Fetching posts...');
    const posts = await client.request('GET', '/posts');
    console.log(`Received ${posts.length} posts`);
    
    // POST request example
    console.log('Creating a new post...');
    const newPost = await client.request('POST', '/posts', {
      title: 'New Post',
      body: 'This is a test post created with Puppeteer debugging',
      userId: 1
    });
    console.log('New post created:', newPost);
    
    // Clean up
    await client.close();
  } catch (error) {
    console.error('Example failed:', error.message);
    await client.close();
  }
}

// Run the example
runExample(); 