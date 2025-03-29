/**
 * AquaBlast Innovations Puppeteer Module
 * 
 * This module provides a comprehensive set of tools for web automation,
 * debugging, and web data extraction using Puppeteer.
 */

// Core Puppeteer tool
import puppeteerTool, { PuppeteerTool } from './core/index.js';

// Debug utilities
import debugTools, { DebugTools } from './utils/index.js';
import * as debugUtils from './utils/debugUtils.js';

// MCP components
import { MCPServer, MCPClient } from './mcp/index.js';

// Export everything
export {
  // Core
  puppeteerTool as default,
  PuppeteerTool,
  
  // Debug
  debugTools,
  DebugTools,
  debugUtils,
  
  // MCP
  MCPServer,
  MCPClient
}; 