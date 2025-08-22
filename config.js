const path = require('path');
const fs = require('fs');

/**
 * Load environment configuration for VR 3D Printer Monitor
 */

function loadEnvFile() {
    const envPath = path.join(__dirname, '.env');

    if (!fs.existsSync(envPath)) {
        return {};
    }

    const envContent = fs.readFileSync(envPath, 'utf8');
    const envVars = {};

    envContent.split('\n').forEach(line => {
        const trimmedLine = line.trim();

        // Skip empty lines and comments
        if (!trimmedLine || trimmedLine.startsWith('#')) {
            return;
        }

        // Parse key=value pairs
        const equalIndex = trimmedLine.indexOf('=');
        if (equalIndex !== -1) {
            let key = trimmedLine.substring(0, equalIndex).trim();
            let value = trimmedLine.substring(equalIndex + 1).trim();

            // Remove quotes if present
            if ((value.startsWith('"') && value.endsWith('"')) ||
                (value.startsWith('\'') && value.endsWith('\''))) {
                value = value.slice(1, -1);
            }

            envVars[key] = value;
        }
    });

    return envVars;
}

/**
 * Get environment variable with default fallback
 */
function env(key, defaultValue = null) {
    return process.env[key] || envVars[key] || defaultValue;
}

// Load .env file
const envVars = loadEnvFile();

/**
 * Load and return configuration object
 */
function loadConfig() {
    return {
        // Printer Settings
        PRINTER_HOST: env('PRINTER_HOST', '192.168.1.233'),
        PRINTER_PORT: env('PRINTER_PORT', '80'),
        PRINTER_WEBSOCKET_PATH: env('PRINTER_WEBSOCKET_PATH', '/websocket'),
        EXTERNAL_WEBSOCKET_URL: env('EXTERNAL_WEBSOCKET_URL', 'wss://serenity.ngrok.app/websocket'),

        // Server Settings
        SERVER_HOST: env('SERVER_HOST', '0.0.0.0'),
        SERVER_PORT: parseInt(env('SERVER_PORT', '8001'), 10),

        // Development Settings
        DEBUG: env('DEBUG', 'false').toLowerCase() === 'true',
        LOG_LEVEL: env('LOG_LEVEL', 'info'),

        // VR Settings
        VR_SCALE_FACTOR: parseFloat(env('VR_SCALE_FACTOR', '0.1')),
        TOOLHEAD_COLOR: env('TOOLHEAD_COLOR', 'red'),
        EXTRUSION_COLOR: env('EXTRUSION_COLOR', 'green'),
        PATH_COLOR: env('PATH_COLOR', 'red')
    };
}

/**
 * Simple logger function
 */
function logMessage(level, message) {
    const config = loadConfig();

    if (config.DEBUG || level === 'error' || level === 'info') {
        const timestamp = new Date().toISOString();
        console.log(`[${timestamp}] [${level.toUpperCase()}] ${message}`);
    }
}

module.exports = {
    loadConfig,
    logMessage,
    env
};
