const winston = require('winston');
const path = require('path');
const fs = require('fs');

// Create logs directory
const logDir = path.join(__dirname, '..', 'logs');

if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

// Custom log levels
const customLevels = {
  levels: {
    error: 0,
    warn: 1,
    info: 2,
    step: 3,
    debug: 4
  },
  colors: {
    error: 'red',
    warn: 'yellow',
    info: 'green',
    step: 'blue',
    debug: 'white'
  }
};

winston.addColors(customLevels.colors);

// Logger instance
const logger = winston.createLogger({
  levels: customLevels.levels,
  level: 'debug',

  format: winston.format.combine(
    winston.format.timestamp({
      format: 'YYYY-MM-DD HH:mm:ss'
    }),

    winston.format.errors({
      stack: true
    }),

    winston.format.printf(({ timestamp, level, message, stack }) => {
      return stack
        ? `[${timestamp}] [${level.toUpperCase()}] ${stack}`
        : `[${timestamp}] [${level.toUpperCase()}] ${message}`;
    })
  ),

  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.printf(({ level, message }) => {
          return `[${level}] ${message}`;
        })
      )
    }),

    new winston.transports.File({
      filename: path.join(logDir, 'framework.log')
    })
  ]
});

module.exports = logger;