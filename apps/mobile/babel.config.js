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
            'VITE_ENV_USERNAME',
            'VITE_ENV_PASSWORD',
            'VITE_ENV_STATIC_TOKEN',
          ],
        },
      ],
    ],
  };
};
