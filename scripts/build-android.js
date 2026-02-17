#!/usr/bin/env node

const { spawnSync } = require('child_process');
const path = require('path');
const os = require('os');

// Determine the gradle wrapper command based on platform
const gradleCmd = os.platform() === 'win32' ? 'gradlew.bat' : './gradlew';

// Run the gradle command
const result = spawnSync(gradleCmd, ['assembleRelease'], {
  stdio: 'inherit',
  shell: true,
  cwd: path.join(__dirname, '..', 'apps', 'mobile', 'android'),
});

process.exit(result.status);
