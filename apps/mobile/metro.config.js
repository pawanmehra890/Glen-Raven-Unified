const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const monorepoRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

// Watch all files in the monorepo
config.watchFolders = [monorepoRoot];

// Configure resolver for pnpm workspaces
config.resolver.nodeModulesPaths = [
    path.resolve(projectRoot, 'node_modules'),
    path.resolve(monorepoRoot, 'node_modules'),
];

// Add the shared packages to extraNodeModules for explicit resolution
config.resolver.extraNodeModules = {
    '@glen-raven/shared': path.resolve(monorepoRoot, 'packages/shared/src'),
    '@glen-raven/ui': path.resolve(monorepoRoot, 'packages/ui/src'),
};

module.exports = config;
