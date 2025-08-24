module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./app'],
        alias: {
          '~/assets': './app/assets',
          '~/components': './app/components',
          '~/config': './app/config',
          '~/hooks': './app/hooks',
          '~/locales': './app/locales',
          '~/models': './app/models',
          '~/navigation': './app/navigation',
          '~/screens': './app/screens',
          '~/common': './app/screens/common',
          '~/services': './app/services',
          '~/store': './app/store',
          '~/utils': './app/utils',
        },
      },
    ],
    'react-native-reanimated/plugin',
  ],
};
