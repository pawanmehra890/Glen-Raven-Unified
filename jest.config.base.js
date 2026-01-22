/** @type {import('jest').Config} */
module.exports = {
    // Use ts-jest for TypeScript
    preset: 'ts-jest',
    
    // Default test environment
    testEnvironment: 'node',
    
    // Test file patterns
    testMatch: [
        '**/__tests__/**/*.test.[jt]s?(x)',
        '**/*.test.[jt]s?(x)',
    ],
    
    // Module file extensions
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
    
    // Coverage settings
    collectCoverageFrom: [
        'src/**/*.{ts,tsx}',
        '!src/**/*.d.ts',
        '!src/**/index.ts',
    ],
    
    // Ignore patterns
    testPathIgnorePatterns: ['/node_modules/', '/dist/'],
    
    // Transform TypeScript files
    transform: {
        '^.+\\.tsx?$': ['ts-jest', {
            useESM: true,
        }],
    },
    
    // Clear mocks between tests
    clearMocks: true,
};
