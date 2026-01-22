/** @type {import('jest').Config} */
module.exports = {
    ...require('../../jest.config.base'),
    displayName: 'ui',
    rootDir: '.',
    testEnvironment: 'jsdom',
    setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
};
