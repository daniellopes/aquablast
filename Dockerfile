# Use official Node.js LTS image
FROM node:20-slim

# Install system dependencies for image optimization, native build tools, and serving static files
RUN apt-get update && \
    apt-get install -y optipng autoconf automake libtool make g++ zlib1g-dev && \
    npm install -g serve && \
    rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Set optipng-bin to use system binary to avoid native build issues
ENV OPTIPNG_BIN=/usr/bin/optipng

# Copy package files and install dependencies
COPY package.json package-lock.json* yarn.lock* ./
RUN if [ -f yarn.lock ]; then yarn install --frozen-lockfile; \
    elif [ -f package-lock.json ]; then npm ci; \
    else npm install; fi

# Copy the rest of the app
COPY . .

# Build the app using a different approach to avoid Rollup native module issues
RUN export VITE_CJS_IGNORE_WARNING=true && \
    export VITE_CJS_TRACE=0 && \
    node --no-warnings ./node_modules/vite/bin/vite.js build

# Expose the port for the production server (Vite preview default is 4173)
EXPOSE 4173

# Serve the built app
CMD ["serve", "-s", "dist", "-l", "4173"] 