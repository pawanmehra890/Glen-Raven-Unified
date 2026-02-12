// Load .env into process.env so transform-inline-environment-variables can inline them
require('dotenv').config({ path: require('path').resolve(__dirname, '.env') });

module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      'react-native-reanimated/plugin',
      [
        'transform-inline-environment-variables',
        {
          include: [
            'VITE_ENV_TOKEN_URL',
            'VITE_ENV_CLIENT_ID',
            'VITE_ENV_CLIENT_SECRET',
          ],
        },
      ],
    ],
  };
};
