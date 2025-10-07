const colors = {
    reset: '\x1b[0m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    magenta: '\x1b[35m',
    cyan: '\x1b[36m'
};

class Logger {
    static info(message) {
        console.log(`${colors.blue}[INFO]${colors.reset} ${new Date().toISOString()} - ${message}`);
    }

    static success(message) {
        console.log(`${colors.green}[SUCCESS]${colors.reset} ${new Date().toISOString()} - ${message}`);
    }

    static error(message) {
        console.log(`${colors.red}[ERROR]${colors.reset} ${new Date().toISOString()} - ${message}`);
    }

    static warning(message) {
        console.log(`${colors.yellow}[WARNING]${colors.reset} ${new Date().toISOString()} - ${message}`);
    }

    static debug(message) {
        console.log(`${colors.magenta}[DEBUG]${colors.reset} ${new Date().toISOString()} - ${message}`);
    }

    static server(message) {
        console.log(`${colors.cyan}[SERVER]${colors.reset} ${new Date().toISOString()} - ${message}`);
    }
}

module.exports = Logger;