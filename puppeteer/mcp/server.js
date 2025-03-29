/**
 * Puppeteer MCP Server Entry Point
 */

import MCPServer from './MCPServer.js';

// Create and start the server
const server = new MCPServer();
server.start();

// Export server for testing/programmatic use
export default server; 