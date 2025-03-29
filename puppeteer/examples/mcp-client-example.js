/**
 * MCP Client Example
 * 
 * This example demonstrates how to use the MCP client
 * to interact with the MCP server for remote Puppeteer operations.
 * 
 * Note: Ensure the MCP server is running before executing this example.
 */

import { MCPClient } from '../mcp/index.js';

async function runMCPClientExample() {
  // Create a new MCP client
  const client = new MCPClient();
  
  try {
    // Check server health
    const isHealthy = await client.checkHealth();
    console.log('Server health check:', isHealthy ? 'OK' : 'Not available');
    
    if (!isHealthy) {
      console.error('MCP server is not running. Please start it first with `node puppeteer/mcp/server.js`');
      return;
    }
    
    // Perform a web search
    console.log('Performing web search...');
    const searchResults = await client.search('puppeteer automation');
    console.log('Search results:', searchResults.slice(0, 2));
    
    // Take a screenshot
    console.log('Taking a screenshot...');
    const screenshot = await client.screenshot('https://example.com');
    console.log('Screenshot taken, base64 data length:', screenshot.length);
    
    // Extract content
    console.log('Extracting content...');
    const content = await client.extract('https://example.com', {
      title: 'h1',
      paragraphs: 'p'
    });
    console.log('Extracted content:', content);
    
    // Test an API
    console.log('Testing API...');
    const apiResponse = await client.testApi('https://jsonplaceholder.typicode.com/posts/1');
    console.log('API response:', apiResponse);
    
    console.log('MCP client example completed successfully');
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Run the example
runMCPClientExample(); 