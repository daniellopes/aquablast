/**
 * Start script for the Puppeteer MCP Server
 * 
 * This script provides a convenient way to start the MCP server
 * in the background and manage its lifecycle.
 */

import { spawn } from 'child_process';
import { writeFileSync, existsSync, readFileSync, unlinkSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Get the directory where this file is located
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Configuration
const PID_FILE = join(__dirname, '..', 'logs', 'mcp-server.pid');
const LOG_FILE = join(__dirname, '..', 'logs', 'mcp-server.log');
const SERVER_SCRIPT = join(__dirname, 'server.js');

// ASCII art header
console.log('\n=================================================');
console.log(' PUPPETEER MCP SERVER - MODEL CONTROL PLANE');
console.log('=================================================');
console.log(' This server provides a REST API for Puppeteer');
console.log(' operations, enhancing AI capabilities with');
console.log(' real-time web data.');
console.log('=================================================\n');

// Check if server is already running
if (existsSync(PID_FILE)) {
  try {
    const pid = parseInt(readFileSync(PID_FILE, 'utf8').trim(), 10);
    
    // Check if process is still running (this is platform-specific)
    try {
      process.kill(pid, 0); // This throws an error if process doesn't exist
      console.log(`MCP server is already running with PID ${pid}`);
      console.log(`To stop the server, run: node puppeteer/mcp/stop-server.js`);
      process.exit(0);
    } catch (e) {
      console.log('Found stale PID file. Previous server is not running.');
      unlinkSync(PID_FILE);
    }
  } catch (err) {
    console.error('Error reading PID file:', err.message);
    unlinkSync(PID_FILE);
  }
}

// Start server
console.log('Starting Puppeteer MCP server...');
console.log(`Server logs will be written to ${LOG_FILE}`);

// Use spawn to create a detached process
const serverProcess = spawn('node', [SERVER_SCRIPT], {
  detached: true,
  stdio: ['ignore', 
    'pipe', // stdout goes to our handler
    'pipe'  // stderr goes to our handler
  ]
});

// Don't wait for child process
serverProcess.unref();

// Save the PID
writeFileSync(PID_FILE, serverProcess.pid.toString());
console.log(`Server started with PID ${serverProcess.pid}`);

// Pipe output to log file and console
const fs = require('fs');
const logStream = fs.createWriteStream(LOG_FILE, { flags: 'a' });

serverProcess.stdout.pipe(logStream);
serverProcess.stderr.pipe(logStream);

// Also show output in console for a few seconds
serverProcess.stdout.on('data', (data) => {
  console.log(data.toString().trim());
});

serverProcess.stderr.on('data', (data) => {
  console.error('Error:', data.toString().trim());
});

// Exit after a few seconds, but leave the server running
setTimeout(() => {
  console.log('\nMCP server is running in the background.');
  console.log(`To stop the server, run: node puppeteer/mcp/stop-server.js`);
  process.exit(0);
}, 3000); 