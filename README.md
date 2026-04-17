# Microfrontend Application with Module Federation

This is a React microfrontend application using Module Federation with Webpack 5. The application consists of a host application and a remote application.

## Project Structure

```
├── apps/
│   ├── host/          # Host application (shell)
│   └── remote/        # Remote application (exposed module)
└── package.json       # Root workspace configuration
```

## Architecture

### Host Application
- Port: 3000
- Acts as the shell that loads the remote module
- Manages the main application layout
- Imports and integrates components from the remote application

### Remote Application
- Port: 3001
- Exposes React components via Module Federation
- Can be deployed independently
- Consumed by the host application

## Getting Started

### Prerequisites
- Node.js >= 16
- npm >= 8

### Installation

```bash
npm install
```

### Development

Run all applications:
```bash
npm run dev
```

Run specific applications:
```bash
npm run dev:host    # Run host on port 3000
npm run dev:remote  # Run remote on port 3001
```

### Building

Build all applications:
```bash
npm run build
```

Build specific applications:
```bash
npm run build:host
npm run build:remote
```

## Module Federation Configuration

This application uses Module Federation to enable:

1. **Dynamic Module Loading**: Load components from remote applications at runtime
2. **Independent Deployment**: Host and remote can be deployed separately
3. **Shared Dependencies**: React and ReactDOM are shared between host and remote to avoid duplication
4. **Version Compatibility**: Automatic version negotiation for shared libraries

## How It Works

1. The **host** application loads at `http://localhost:3000`
2. The **remote** application exposes components at `http://localhost:3001`
3. The host dynamically loads the remote module and renders components from it
4. Both applications share core dependencies (React, ReactDOM) to optimize bundle size

## File Descriptions

### Host Application (`apps/host/`)
- `package.json` - Project configuration with Module Federation plugin
- `webpack.config.js` - Webpack configuration with host configuration
- `src/bootstrap.tsx` - Bootstrap file that loads the app after remotes are initialized
- `src/App.tsx` - Main application component
- `public/index.html` - HTML entry point

### Remote Application (`apps/remote/`)
- `package.json` - Project configuration with Module Federation plugin
- `webpack.config.js` - Webpack configuration with remote exposure
- `src/bootstrap.tsx` - Bootstrap file
- `src/App.tsx` - Component to be exposed
- `public/index.html` - HTML entry point

## Technologies

- **React 18** - UI framework
- **Module Federation** - Microfrontend architecture
- **Webpack 5** - Bundler with native Module Federation support
- **TypeScript** - Type safety
- **Webpack Dev Server** - Development server

## Next Steps

1. Start the development servers: `npm run dev`
2. Navigate to `http://localhost:3000`
3. You should see the host app with components from the remote app loaded

## Building for Production

```bash
npm run build:host
npm run build:remote
```

Host and remote built applications can be deployed to separate servers/CDNs for independent scaling and deployment cycles.
