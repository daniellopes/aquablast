/**
 * MCP Server Integration Example
 * 
 * This example demonstrates how to use the Puppeteer MCP (Model Control Plane)
 * for enhancing your application with real-time web data.
 * 
 * The MCP server needs to be running before executing this example.
 * Start it with: node puppeteer/mcp/start-server.js
 */

import { spawn } from 'child_process';
import { MCPClient } from '../mcp/index.js';

// Example usage of the MCP client
async function runMCPExample() {
  console.log('Starting Puppeteer MCP server...');
  
  // Automatically start the server if not already running
  const serverProcess = spawn('node', ['../mcp/start-server.js'], {
    stdio: 'inherit'
  });

  // Wait for server to start
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  console.log('Initializing MCP client...');
  const client = new MCPClient();

  try {
    // Check if server is responding
    const isHealthy = await client.checkHealth();
    if (!isHealthy) {
      throw new Error('MCP server is not responding. Please check if it started properly.');
    }
    console.log('Server health check passed');

    // EXAMPLE 1: Web search
    console.log('\n==== WEB SEARCH EXAMPLE ====');
    const searchResults = await client.search('puppeteer headless browser automation');
    console.log('Search results:');
    searchResults.forEach((result, i) => {
      console.log(`\n${i+1}. ${result.title}`);
      console.log(`   URL: ${result.url}`);
      console.log(`   ${result.snippet}`);
    });

    // EXAMPLE 2: Screenshots
    console.log('\n==== SCREENSHOT EXAMPLE ====');
    const screenshotURL = 'https://example.com';
    console.log(`Taking screenshot of ${screenshotURL}...`);
    const screenshot = await client.screenshot(screenshotURL, null, true);
    console.log(`Screenshot taken (data length: ${screenshot.length} chars)`);
    
    // Save screenshot to a file if needed (requires fs module)
    // const fs = require('fs');
    // const imageData = screenshot.replace(/^data:image\/png;base64,/, '');
    // fs.writeFileSync('example-screenshot.png', Buffer.from(imageData, 'base64'));
    // console.log('Screenshot saved to example-screenshot.png');

    // EXAMPLE 3: Content extraction
    console.log('\n==== CONTENT EXTRACTION EXAMPLE ====');
    const contentURL = 'https://news.ycombinator.com/';
    console.log(`Extracting content from ${contentURL}...`);
    const content = await client.extract(contentURL, {
      stories: '.athing .title a',
      scores: '.score',
      siteInfo: '.hnname'
    });
    
    if (content.stories && Array.isArray(content.stories)) {
      console.log('Top stories:');
      content.stories.slice(0, 3).forEach((title, i) => {
        console.log(`${i+1}. ${title}`);
      });
    }

    // EXAMPLE 4: API Testing
    console.log('\n==== API TESTING EXAMPLE ====');
    const apiURL = 'https://jsonplaceholder.typicode.com/posts/1';
    console.log(`Testing API endpoint: ${apiURL}`);
    const apiResponse = await client.testApi(apiURL);
    console.log('API Response:');
    console.log(apiResponse.data);

    console.log('\nAll examples completed successfully!');
    console.log('The MCP server is still running in the background.');
    console.log('To stop it, run: node puppeteer/mcp/stop-server.js');
  } catch (error) {
    console.error('Error in MCP example:', error.message);
  }
}

// Run the example
runMCPExample(); 