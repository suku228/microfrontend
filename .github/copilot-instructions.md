# Microfrontend Project Setup

React microfrontend application with Module Federation and Webpack 5.

## Project Status

- [x] Created monorepo structure with npm workspaces
- [x] Set up root configuration files (package.json, tsconfig.json, README.md)
- [x] Created host application (port 3000)
- [x] Created remote application (port 3001)
- [x] Configured Module Federation for both applications
- [x] Installed dependencies and verified builds
- [x] Tested development servers successfully

## Project Overview

**Type**: React Microfrontend with Module Federation  
**Architecture**: Host + Remote applications  
**Package Manager**: npm workspaces  
**Build Tool**: Webpack 5

## Key Application Files

**Host** (`apps/host/`):
- `webpack.config.js` - Webpack configuration with host Module Federation config
- `src/App.tsx` - Main application component that loads remote components
- `src/index.tsx` - React entry point
- `public/index.html` - HTML template

**Remote** (`apps/remote/`):
- `webpack.config.js` - Webpack configuration with remote exposure config
- `src/App.tsx` - Exposed component with counter state
- `src/index.tsx` - React entry point
- `public/index.html` - HTML template

## Work with the Project

**Install dependencies**: `npm install`

**Run development servers**: 
- `npm run dev` - Starts both host and remote
- `npm run dev:host` - Host only (port 3000)
- `npm run dev:remote` - Remote only (port 3001)

**Build for production**:
- `npm run build` - Build both applications
- `npm run build:host` - Host build only
- `npm run build:remote` - Remote build only

## How It Works

1. Host application runs on `http://localhost:3000`
2. Remote application runs on `http://localhost:3001`
3. Host dynamically loads the App component from remote via Module Federation
4. Both applications share React and ReactDOM dependencies
5. Components can be deployed independently
