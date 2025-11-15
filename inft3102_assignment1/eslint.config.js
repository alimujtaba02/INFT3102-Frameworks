const nextConfig = require('eslint-config-next');

const config = [
  ...nextConfig,
  {
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^[A-Z_]' }],
    },
  },
];

module.exports = config;
