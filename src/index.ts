#!/usr/bin/env node
/**
 * skylily-log v1.0.0
 * Structured logging utility
 */

const c = { reset: '\x1b[0m', bright: '\x1b[1m', dim: '\x1b[2m', red: '\x1b[31m', green: '\x1b[32m', yellow: '\x1b[33m', blue: '\x1b[34m', cyan: '\x1b[36m', magenta: '\x1b[35m' };

type Level = 'debug' | 'info' | 'warn' | 'error';

const levels: Record<Level, { color: string; icon: string; priority: number }> = {
  debug: { color: c.dim, icon: '●', priority: 0 },
  info: { color: c.cyan, icon: '●', priority: 1 },
  warn: { color: c.yellow, icon: '▲', priority: 2 },
  error: { color: c.red, icon: '✗', priority: 3 },
};

class Logger {
  private minLevel: Level = 'info';
  private json: boolean = false;
  
  setLevel(level: Level) { this.minLevel = level; }
  setJson(json: boolean) { this.json = json; }
  
  log(level: Level, message: string, data?: Record<string, any>) {
    if (levels[level].priority < levels[this.minLevel].priority) return;
    
    const time = new Date().toISOString();
    
    if (this.json) {
      console.log(JSON.stringify({ time, level, message, ...data }));
    } else {
      const { color, icon } = levels[level];
      const ts = `${c.dim}${time.split('T')[1].slice(0, 8)}${c.reset}`;
      const lvl = `${color}${icon} ${level.toUpperCase().padEnd(5)}${c.reset}`;
      const dataStr = data ? ` ${c.dim}${JSON.stringify(data)}${c.reset}` : '';
      console.log(`${ts} ${lvl} ${message}${dataStr}`);
    }
  }
  
  debug(msg: string, data?: Record<string, any>) { this.log('debug', msg, data); }
  info(msg: string, data?: Record<string, any>) { this.log('info', msg, data); }
  warn(msg: string, data?: Record<string, any>) { this.log('warn', msg, data); }
  error(msg: string, data?: Record<string, any>) { this.log('error', msg, data); }
}

export const logger = new Logger();
export { Logger };

// CLI
if (process.argv[1]?.includes('sky-log')) {
  const args = process.argv.slice(2);
  
  if (args.includes('--version') || args.includes('-V')) {
    console.log('sky-log v1.0.0');
    process.exit(0);
  }
  
  if (args.includes('--help') || args.includes('-h') || args.length === 0) {
    console.log(`\n${c.magenta}📋 sky-log${c.reset}\n\nUsage:\n  sky-log <level> <message> [--json]\n\nLevels: debug, info, warn, error\n\nExamples:\n  sky-log info "Server started" --json\n  sky-log error "Connection failed"\n`);
    process.exit(0);
  }
  
  const level = args[0] as Level;
  const message = args.filter(a => !a.startsWith('-')).slice(1).join(' ');
  const json = args.includes('--json');
  
  if (json) logger.setJson(true);
  if (['debug', 'info', 'warn', 'error'].includes(level)) {
    logger.setLevel('debug');
    logger.log(level, message);
  } else {
    logger.info(args.join(' '));
  }
}
