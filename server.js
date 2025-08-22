const express = require('express');
const WebSocket = require('ws');
const http = require('http');
const path = require('path');
const fs = require('fs');
const { loadConfig, logMessage } = require('./config.js');

// Load configuration
const config = loadConfig();

const app = express();
const server = http.createServer(app);

// WebSocket server for client connections
const wss = new WebSocket.Server({ server });

// Static file serving
app.get('/', (req, res) => {
    const htmlPath = path.join(__dirname, 'gcode.html');
    if (!fs.existsSync(htmlPath)) {
        logMessage('error', 'gcode.html not found');
        return res.status(404).send('Main page not found');
    }
    res.sendFile(htmlPath);
});

app.get('/js/GCodeLoader.js', (req, res) => {
    const jsPath = path.join(__dirname, 'js', 'GCodeLoader.js');
    if (!fs.existsSync(jsPath)) {
        logMessage('error', 'GCodeLoader.js not found');
        return res.status(404).send('File not found');
    }
    res.type('application/javascript').sendFile(jsPath);
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        printer: `${config.PRINTER_HOST}:${config.PRINTER_PORT}${config.PRINTER_WEBSOCKET_PATH}`
    });
});

// 404 handler
app.use((req, res) => {
    logMessage('info', `404 request for: ${req.path}`);
    res.status(404).send('Page not found');
});

// WebSocket proxy handling
wss.on('connection', (clientWs, request) => {
    logMessage('info', `Client connected from ${request.socket.remoteAddress}`);

    // Connect to printer's WebSocket
    const printerUrl = config.EXTERNAL_WEBSOCKET_URL ||
                      `ws://${config.PRINTER_HOST}:${config.PRINTER_PORT}${config.PRINTER_WEBSOCKET_PATH}`;

    logMessage('info', `Connecting to printer at: ${printerUrl}`);

    let printerWs;

    try {
        printerWs = new WebSocket(printerUrl);

        // Forward messages from client to printer
        clientWs.on('message', (data) => {
            if (printerWs.readyState === WebSocket.OPEN) {
                printerWs.send(data);
                logMessage('debug', `Forwarded message to printer: ${data}`);
            }
        });

        // Forward messages from printer to client
        printerWs.on('message', (data) => {
            if (clientWs.readyState === WebSocket.OPEN) {
                clientWs.send(data);
                logMessage('debug', `Forwarded message to client: ${data}`);
            }
        });

        // Handle printer connection open
        printerWs.on('open', () => {
            logMessage('info', 'Connected to printer WebSocket');
        });

        // Handle printer connection errors
        printerWs.on('error', (error) => {
            logMessage('error', `Printer WebSocket error: ${error.message}`);
            if (clientWs.readyState === WebSocket.OPEN) {
                clientWs.close(1011, 'Printer connection error');
            }
        });

        // Handle printer connection close
        printerWs.on('close', (code, reason) => {
            logMessage('info', `Printer WebSocket closed: ${code} ${reason}`);
            if (clientWs.readyState === WebSocket.OPEN) {
                clientWs.close(1011, 'Printer connection closed');
            }
        });

        // Handle client disconnection
        clientWs.on('close', (code, reason) => {
            logMessage('info', `Client disconnected: ${code} ${reason}`);
            if (printerWs.readyState === WebSocket.OPEN) {
                printerWs.close();
            }
        });

        // Handle client errors
        clientWs.on('error', (error) => {
            logMessage('error', `Client WebSocket error: ${error.message}`);
            if (printerWs.readyState === WebSocket.OPEN) {
                printerWs.close();
            }
        });

    } catch (error) {
        logMessage('error', `Failed to connect to printer: ${error.message}`);
        clientWs.close(1011, 'Failed to connect to printer');
    }
});

// Start server
server.listen(config.SERVER_PORT, config.SERVER_HOST, () => {
    logMessage('info', 'VR 3D Printer Monitor server starting...');
    logMessage('info', `Server running at http://${config.SERVER_HOST}:${config.SERVER_PORT}`);
    logMessage('info', `Printer connection: ${config.PRINTER_HOST}:${config.PRINTER_PORT}${config.PRINTER_WEBSOCKET_PATH}`);
    logMessage('info', `Debug mode: ${config.DEBUG ? 'enabled' : 'disabled'}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    logMessage('info', 'Shutting down server...');
    server.close(() => {
        logMessage('info', 'Server stopped');
        process.exit(0);
    });
});

process.on('SIGTERM', () => {
    logMessage('info', 'Shutting down server...');
    server.close(() => {
        logMessage('info', 'Server stopped');
        process.exit(0);
    });
});
