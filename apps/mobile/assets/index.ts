
/**
 * Centralized asset imports
 * Import all SVG and PNG files here and re-export them
 * Usage: import { Images } from '@/assets'
 */

export const Images = {
  splashIcon: require('./images/logo.png'),
};



export const Icon = {
  AppIcon: require('../assets/images/logo.svg').default,
};

// Export Images as default
export default Images;