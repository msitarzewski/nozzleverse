module.exports = [
    {
        languageOptions: {
            globals: {
                console: 'readonly',
                process: 'readonly',
                Buffer: 'readonly',
                __dirname: 'readonly',
                __filename: 'readonly',
                exports: 'writable',
                module: 'writable',
                require: 'readonly'
            },
            ecmaVersion: 2021,
            sourceType: 'commonjs'
        },
        rules: {
            'indent': ['error', 4],
            'linebreak-style': ['error', 'unix'],
            'quotes': ['error', 'single'],
            'semi': ['error', 'always'],
            'no-unused-vars': ['warn'],
            'no-console': 'off',
            'no-trailing-spaces': 'error',
            'eol-last': ['error', 'always']
        }
    },
    {
        ignores: [
            'node_modules/',
            'gcodes/',
            '*.log'
        ]
    }
];