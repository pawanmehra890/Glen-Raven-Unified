import { APP_CONFIG, ROUTES, VALIDATION, QUERY_KEYS, STORAGE_KEYS } from '../index';

describe('APP_CONFIG', () => {
    it('should have required properties', () => {
        expect(APP_CONFIG).toHaveProperty('APP_NAME');
        expect(APP_CONFIG).toHaveProperty('VERSION');
    });

    it('should have correct app name', () => {
        expect(APP_CONFIG.APP_NAME).toBe('Glen Raven');
    });

    it('should have valid version format', () => {
        expect(APP_CONFIG.VERSION).toMatch(/^\d+\.\d+\.\d+$/);
    });
});

describe('ROUTES', () => {
    it('should have login route', () => {
        expect(ROUTES.LOGIN).toBe('/auth/login');
    });

    it('should have home route', () => {
        expect(ROUTES.HOME).toBe('/');
    });

    it('should have dashboard route', () => {
        expect(ROUTES.DASHBOARD).toBe('/dashboard');
    });
});

describe('VALIDATION', () => {
    it('should have email regex', () => {
        expect(VALIDATION.EMAIL_REGEX).toBeInstanceOf(RegExp);
    });

    it('should have password min length', () => {
        expect(VALIDATION.PASSWORD_MIN_LENGTH).toBeGreaterThanOrEqual(6);
    });

    it('email regex should match valid emails', () => {
        expect(VALIDATION.EMAIL_REGEX.test('test@example.com')).toBe(true);
    });

    it('email regex should reject invalid emails', () => {
        expect(VALIDATION.EMAIL_REGEX.test('invalid')).toBe(false);
    });
});

describe('QUERY_KEYS', () => {
    it('should have user key', () => {
        expect(QUERY_KEYS.USER).toBe('user');
    });

    it('should have users key', () => {
        expect(QUERY_KEYS.USERS).toBe('users');
    });
});

describe('STORAGE_KEYS', () => {
    it('should have access token key', () => {
        expect(STORAGE_KEYS.ACCESS_TOKEN).toBe('glen_raven_access_token');
    });

    it('should have user key', () => {
        expect(STORAGE_KEYS.USER).toBe('glen_raven_user');
    });
});
