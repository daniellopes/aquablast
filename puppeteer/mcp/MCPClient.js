/**
 * Puppeteer MCP Client
 * Client for interacting with the Puppeteer Model Control Plane server
 */

class MCPClient {
  /**
   * Create a new MCP client
   * @param {string} serverUrl - URL of the MCP server
   */
  constructor(serverUrl = 'http://localhost:3333') {
    this.serverUrl = serverUrl;
  }

  /**
   * Check if the MCP server is running
   * @returns {Promise<boolean>} True if server is available
   */
  async checkHealth() {
    try {
      const response = await fetch(`${this.serverUrl}/health`);
      const data = await response.json();
      return data.status === 'ok';
    } catch (error) {
      console.error('MCP server health check failed:', error.message);
      return false;
    }
  }

  /**
   * Perform a web search using the MCP server
   * @param {string} query - Search query
   * @param {Object} options - Search options
   * @returns {Promise<Array>} Search results
   */
  async search(query, options = {}) {
    try {
      const response = await fetch(`${this.serverUrl}/search`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ query, options })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        return data.results;
      } else {
        throw new Error(data.error || 'Failed to perform search');
      }
    } catch (error) {
      console.error('MCP search failed:', error.message);
      throw error;
    }
  }

  /**
   * Take a screenshot of a webpage
   * @param {string} url - URL to capture
   * @param {string} selector - Optional CSS selector to wait for
   * @param {boolean} fullPage - Whether to capture the full page
   * @returns {Promise<string>} Base64 encoded screenshot
   */
  async screenshot(url, selector = null, fullPage = false) {
    try {
      const response = await fetch(`${this.serverUrl}/screenshot`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url, selector, fullPage })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        return data.screenshot;
      } else {
        throw new Error(data.error || 'Failed to take screenshot');
      }
    } catch (error) {
      console.error('MCP screenshot failed:', error.message);
      throw error;
    }
  }

  /**
   * Extract content from a webpage
   * @param {string} url - URL to extract content from
   * @param {Object} selectors - Map of name to CSS selector
   * @returns {Promise<Object>} Extracted content
   */
  async extract(url, selectors = {}) {
    try {
      const response = await fetch(`${this.serverUrl}/extract`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url, selectors })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        return data.content;
      } else {
        throw new Error(data.error || 'Failed to extract content');
      }
    } catch (error) {
      console.error('MCP content extraction failed:', error.message);
      throw error;
    }
  }

  /**
   * Test an API endpoint using the MCP server
   * @param {string} url - API URL to test
   * @param {string} method - HTTP method
   * @param {Object} headers - HTTP headers
   * @param {Object} body - Request body
   * @returns {Promise<Object>} API response
   */
  async testApi(url, method = 'GET', headers = {}, body = null) {
    try {
      const response = await fetch(`${this.serverUrl}/test-api`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url, method, headers, body })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        return data;
      } else {
        throw new Error(data.error || 'Failed to test API');
      }
    } catch (error) {
      console.error('MCP API test failed:', error.message);
      throw error;
    }
  }
}

export default MCPClient; 