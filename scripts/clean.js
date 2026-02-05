const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Configuration
const ROOT_DIR = path.resolve(__dirname, '..');
const TARGETS = [
  'node_modules',
  '.turbo',
  '.cache',
  '.expo',
  'dist',
  'build',
  'coverage',
  '.next',
];

const FILE_TARGETS = ['.tsbuildinfo', 'pnpm-lock.yaml'];

const LOG_PATTERN = /\.log$/;

// Directories to skip deep cleaning (performance)
const SKIP_DIRS = ['.git', '.idea', '.vscode'];

function log(msg) {
  console.log(`[CLEAN] ${msg}`);
}

function stopTurboDaemon() {
  try {
    log('Stopping turbo daemon...');
    execSync('npx turbo daemon stop', { stdio: 'inherit', shell: true });
  } catch (e) {
    log('Failed to stop turbo daemon (might not be running). Continuing...');
  }
}

function waitForProcessExit(ms = 2000) {
  // Give processes time to release file locks
  const start = Date.now();
  while (Date.now() - start < ms) {}
}

const os = require('os');

function fastRemove(itemPath) {
  if (!fs.existsSync(itemPath)) return;

  const isWindows = os.platform() === 'win32';

  try {
    const stats = fs.statSync(itemPath);
    if (stats.isDirectory()) {
      log(`Deleting directory (fast): ${itemPath}`);
      if (isWindows) {
        // Windows: rmdir /s /q is much faster than Node's fs.rm
        execSync(`cmd /c "rmdir /s /q "${itemPath}""`, { stdio: 'ignore' });
      } else {
        // Unix: rm -rf
        execSync(`rm -rf "${itemPath}"`, { stdio: 'ignore' });
      }
    } else {
      fs.unlinkSync(itemPath);
      log(`Deleted file: ${itemPath}`);
    }
  } catch (e) {
    // Fallback to Node.js fs.rm in case of shell errors (permissions, locks)
    try {
      log(
        `Fast delete failed (${e.message}), falling back to standard delete for: ${itemPath}`
      );
      fs.rmSync(itemPath, {
        recursive: true,
        force: true,
        maxRetries: 3,
        retryDelay: 500,
      });
    } catch (fallbackErr) {
      log(`WARNING: Failed to delete ${itemPath}: ${fallbackErr.message}`);
    }
  }
}

function removePath(itemPath) {
  fastRemove(itemPath);
}

function crawlAndClean(dir, depth = 0) {
  // Safety check: max depth to verify we don't go too deep or loop
  if (depth > 5) return;

  try {
    const items = fs.readdirSync(dir);

    for (const item of items) {
      const fullPath = path.join(dir, item);

      // Skip ignored directories
      if (SKIP_DIRS.includes(item)) continue;

      // Check if this item is a target to delete
      if (TARGETS.includes(item)) {
        // Special case: don't delete root 'build' if it's not a build artifact folder (checking context)
        // But for now, safe to assume standard naming conventions
        removePath(fullPath);
        continue; // Don't traverse into deleted directory
      }

      // Check file patterns
      if (FILE_TARGETS.includes(item) || LOG_PATTERN.test(item)) {
        removePath(fullPath);
        continue;
      }

      // Recurse into directories (apps, packages)
      if (fs.existsSync(fullPath) && fs.statSync(fullPath).isDirectory()) {
        // Heuristic: only recurse if it looks like a workspace root or distinct folder
        // We know our structure: apps/*, packages/*
        if (depth === 0 && (item === 'apps' || item === 'packages')) {
          crawlAndClean(fullPath, depth + 1);
        } else if (depth === 1) {
          crawlAndClean(fullPath, depth + 1);
        }
        // Android specific deep clean
        if (
          item === 'android' &&
          fs.existsSync(path.join(fullPath, 'gradlew'))
        ) {
          const androidBuild = path.join(fullPath, 'build');
          const androidAppBuild = path.join(fullPath, 'app', 'build');
          removePath(androidBuild);
          removePath(androidAppBuild);
        }
      }
    }
  } catch (e) {
    console.error(`Error crawling ${dir}: ${e.message}`);
  }
}

// Main execution
(function main() {
  log(`Starting cleanup in: ${ROOT_DIR}`);
  stopTurboDaemon();
  // Give the turbo daemon time to fully release all file handles
  waitForProcessExit(2000);
  crawlAndClean(ROOT_DIR);
  log('Cleanup complete.');
})();
