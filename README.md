# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/64e1b0f8-d2ac-42ea-8d87-b4d4f92165b1

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/64e1b0f8-d2ac-42ea-8d87-b4d4f92165b1) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with .

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/64e1b0f8-d2ac-42ea-8d87-b4d4f92165b1) and click on Share -> Publish.

## I want to use a custom domain - is that possible?

We don't support custom domains (yet). If you want to deploy your project under your own domain then we recommend using Netlify. Visit our docs for more details: [Custom domains](https://docs.lovable.dev/tips-tricks/custom-domain/)

# App Debugging with Puppeteer

This project includes Puppeteer for enhanced debugging capabilities. The Puppeteer code has been organized into a modular structure in the `puppeteer/` directory.

## Puppeteer Module Structure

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
│   ├── start-server.js     # Script to start server in background
│   ├── stop-server.js      # Script to stop background server
│   └── index.js            # Exports MCP components
├── examples/               # Usage examples
│   ├── basic-example.js    # Basic Puppeteer example
│   ├── debug-example.js    # Debug tools example
│   ├── mcp-example.js      # MCP usage example
│   └── integration-example.js # Application integration example
├── index.js                # Main module exports
└── README.md               # Module documentation
```

## Quick Start

The project includes several npm scripts to help you use the Puppeteer features:

```sh
# Start the MCP server
npm run mcp:start

# Stop the MCP server
npm run mcp:stop

# Run examples
npm run puppeteer:example:basic
npm run puppeteer:example:debug
npm run puppeteer:example:mcp
npm run puppeteer:example:integration
```

## Features

- **Core Puppeteer Tool**: Simplifies working with Puppeteer with a clean, chainable API
- **Debug Extensions**: Enhanced debugging capabilities including network monitoring, console injection, and performance tracing
- **Model Control Plane (MCP)**: REST API for remote Puppeteer operations

## Troubleshooting

If you encounter issues with Puppeteer:
- Check that Chrome/Chromium is properly installed
- Verify network connectivity if accessing remote URLs
- Try running with different launch parameters

For detailed documentation, see the [Puppeteer Module README](./puppeteer/README.md).
