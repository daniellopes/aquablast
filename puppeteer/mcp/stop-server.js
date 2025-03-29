/**
 * Stop script for the Puppeteer MCP Server
 * 
 * This script gracefully stops the MCP server that is running in the background.
 */

import { existsSync, readFileSync, unlinkSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Get the directory where this file is located
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Configuration
const PID_FILE = join(__dirname, '..', 'logs', 'mcp-server.pid');

// ASCII art header
console.log('\n=================================================');
console.log(' PUPPETEER MCP SERVER - SHUTDOWN');
console.log('=================================================');

if (!existsSync(PID_FILE)) {
  console.log('No MCP server appears to be running (no PID file found).');
  process.exit(0);
}

try {
  // Read the PID
  const pid = parseInt(readFileSync(PID_FILE, 'utf8').trim(), 10);
  console.log(`Found server with PID ${pid}`);
  
  // Try to terminate the process
  try {
    // First check if the process exists
    process.kill(pid, 0);
    
    // Process exists, send SIGINT to allow graceful shutdown
    console.log('Sending shutdown signal to MCP server...');
    process.kill(pid, 'SIGINT');
    
    // Wait a moment to see if it shuts down
    let attempts = 0;
    const checkInterval = setInterval(() => {
      try {
        // If this doesn't throw, the process is still running
        process.kill(pid, 0);
        attempts++;
        
        if (attempts >= 5) {
          clearInterval(checkInterval);
          console.log('Server is taking longer than expected to shut down.');
          console.log('You may need to manually terminate it with:');
          console.log(`  kill -9 ${pid}`);
          
          // Clean up the PID file anyway
          unlinkSync(PID_FILE);
          process.exit(1);
        }
      } catch (e) {
        // Process is no longer running
        clearInterval(checkInterval);
        console.log('MCP server has been shut down successfully.');
        
        // Clean up the PID file
        unlinkSync(PID_FILE);
        process.exit(0);
      }
    }, 500);
  } catch (e) {
    // Process doesn't exist
    console.log('No running MCP server found with that PID.');
    console.log('Cleaning up stale PID file...');
    
    // Clean up the PID file
    unlinkSync(PID_FILE);
    process.exit(0);
  }
} catch (error) {
  console.error('Error stopping MCP server:', error.message);
  
  // Try to clean up the PID file if possible
  try {
    unlinkSync(PID_FILE);
  } catch (e) {
    console.error('Additionally, could not remove PID file:', e.message);
  }
  
  process.exit(1);
} 