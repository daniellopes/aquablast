# Puppeteer Module for AquaBlast Innovations

This module provides a comprehensive set of tools for web automation, debugging, and web data extraction using Puppeteer.

## Directory Structure

```
puppeteer/
├── core/                   # Core Puppeteer functionality
│   ├── PuppeteerTool.js    # Main Puppeteer class
│   └── index.js            # Exports the core tool
├── utils/                  # Debugging utilities
│   ├── debugUtils.js       # Debug utility functions
│   ├── DebugTools.js       # Extended debug tool class
│   └── index.js            # Exports debug tools
├── mcp/                    # Model Control Plane components
│   ├── MCPServer.js        # MCP server implementation
│   ├── MCPClient.js        # MCP client implementation
│   ├── server.js           # Server entry point
│   └── index.js            # Exports MCP components
├── examples/               # Usage examples
│   ├── basic-example.js    # Basic Puppeteer example
│   ├── debug-example.js    # Debug tools example
│   └── mcp-client-example.js # MCP client example
├── index.js                # Main module exports
└── README.md               # This file
```

## Core Features

1. **Core Puppeteer Tool**: Simplifies working with Puppeteer with a clean, chainable API
2. **Debug Extensions**: Enhanced debugging capabilities including network monitoring, console injection, and performance tracing
3. **Model Control Plane (MCP)**: REST API for remote Puppeteer operations

## Usage Examples

### Basic Puppeteer Usage

```javascript
import puppeteerTool from './puppeteer/core/index.js';

// Initialize and use
await puppeteerTool.initialize();
await puppeteerTool.goto('https://example.com');
const title = await puppeteerTool.evaluate(() => document.title);
await puppeteerTool.close();
```

### Using Debug Tools

```javascript
import debugTools from './puppeteer/utils/index.js';

// Initialize with debugging
await debugTools.initialize();
debugTools.monitorNetwork();
await debugTools.goto('https://example.com');
await debugTools.injectConsole();
await debugTools.close();
```

### Using the MCP Server

Start the server:

```bash
node puppeteer/mcp/server.js
```

Use the client:

```javascript
import { MCPClient } from './puppeteer/mcp/index.js';

const client = new MCPClient();
const isHealthy = await client.checkHealth();
const searchResults = await client.search('puppeteer automation');
```

## Getting Started

1. Make sure Puppeteer is installed:
   ```bash
   npm install puppeteer
   ```

2. Run one of the examples:
   ```bash
   node puppeteer/examples/basic-example.js
   ```

## License

This project is part of AquaBlast Innovations and is subject to the same licensing as the parent project. 