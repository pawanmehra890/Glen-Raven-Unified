export type LogLevel = 'trace' | 'debug' | 'info' | 'warn' | 'error' | 'fatal';

const levels: Record<LogLevel, number> = {
  trace: 0,
  debug: 1,
  info: 2,
  warn: 3,
  error: 4,
  fatal: 5,
};

// Determine environment safely
let isDev = false;

try {
  // @ts-ignore - Check for Vite / Modern Web
  if (
    typeof import.meta !== 'undefined' &&
    import.meta.env &&
    import.meta.env.DEV
  ) {
    isDev = true;
  }
} catch {}

if (!isDev) {
  try {
    // Check for Node / Standard
    if (
      typeof process !== 'undefined' &&
      process.env.NODE_ENV === 'development'
    ) {
      isDev = true;
    }
  } catch {}
}

if (!isDev) {
  try {
    // Check for React Native
    // @ts-ignore
    if (typeof __DEV__ !== 'undefined' && __DEV__) {
      isDev = true;
    }
  } catch {}
}

const DEFAULT_LEVEL: LogLevel = isDev ? 'trace' : 'info';

class LoggerService {
  private level: LogLevel = DEFAULT_LEVEL;

  constructor() {
    // Allow overriding level via global variable or environment if needed in future
  }

  public setLevel(level: LogLevel) {
    this.level = level;
  }

  public getLevel(): LogLevel {
    return this.level;
  }

  private shouldLog(targetLevel: LogLevel): boolean {
    return levels[targetLevel] >= levels[this.level];
  }

  private formatMessage(
    level: LogLevel,
    pageName: string,
    componentName: string,
    message: string
  ): string {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level.toUpperCase()}] -> ${pageName} -> ${componentName} -> ${message}`;
  }

  private routeGetter: () => string = () => 'Global';

  public setRouteGetter(getter: () => string) {
    this.routeGetter = getter;
  }

  private resolveArgs(
    arg1: string,
    arg2: string,
    arg3?: string | any,
    arg4?: any
  ): { pageName: string; componentName: string; message: string; data?: any } {
    // Case 1: (Page, Component, Message, Data?)
    if (typeof arg3 === 'string') {
      return {
        pageName: arg1,
        componentName: arg2,
        message: arg3,
        data: arg4,
      };
    }

    // Case 2: (Component, Message, Data?) -> Infer Page
    return {
      pageName: this.routeGetter(),
      componentName: arg1,
      message: arg2,
      data: arg3,
    };
  }

  /**
   * Very detailed, low-level logs for deep debugging.
   */
  public trace(
    pageName: string,
    componentName: string,
    message: string,
    data?: any
  ): void;
  public trace(componentName: string, message: string, data?: any): void;
  public trace(arg1: string, arg2: string, arg3?: any, arg4?: any) {
    if (this.shouldLog('trace')) {
      const { pageName, componentName, message, data } = this.resolveArgs(
        arg1,
        arg2,
        arg3,
        arg4
      );
      console.log(
        this.formatMessage('trace', pageName, componentName, message),
        data ?? ''
      );
    }
  }

  /**
   * Detailed info for developers (internal state, variable values).
   */
  public debug(
    pageName: string,
    componentName: string,
    message: string,
    data?: any
  ): void;
  public debug(componentName: string, message: string, data?: any): void;
  public debug(arg1: string, arg2: string, arg3?: any, arg4?: any) {
    if (this.shouldLog('debug')) {
      const { pageName, componentName, message, data } = this.resolveArgs(
        arg1,
        arg2,
        arg3,
        arg4
      );
      console.log(
        this.formatMessage('debug', pageName, componentName, message),
        data ?? ''
      );
    }
  }

  /**
   * General application flow and important events.
   */
  public info(
    pageName: string,
    componentName: string,
    message: string,
    data?: any
  ): void;
  public info(componentName: string, message: string, data?: any): void;
  public info(arg1: string, arg2: string, arg3?: any, arg4?: any) {
    if (this.shouldLog('info')) {
      const { pageName, componentName, message, data } = this.resolveArgs(
        arg1,
        arg2,
        arg3,
        arg4
      );
      console.info(
        this.formatMessage('info', pageName, componentName, message),
        data ?? ''
      );
    }
  }

  /**
   * Unexpected but not breaking issues.
   */
  public warn(
    pageName: string,
    componentName: string,
    message: string,
    data?: any
  ): void;
  public warn(componentName: string, message: string, data?: any): void;
  public warn(arg1: string, arg2: string, arg3?: any, arg4?: any) {
    if (this.shouldLog('warn')) {
      const { pageName, componentName, message, data } = this.resolveArgs(
        arg1,
        arg2,
        arg3,
        arg4
      );
      console.warn(
        this.formatMessage('warn', pageName, componentName, message),
        data ?? ''
      );
    }
  }

  /**
   * Serious problems causing partial failure.
   */
  public error(
    pageName: string,
    componentName: string,
    message: string,
    error?: any
  ): void;
  public error(componentName: string, message: string, error?: any): void;
  public error(arg1: string, arg2: string, arg3?: any, arg4?: any) {
    if (this.shouldLog('error')) {
      const {
        pageName,
        componentName,
        message,
        data: error,
      } = this.resolveArgs(arg1, arg2, arg3, arg4);
      console.error(
        this.formatMessage('error', pageName, componentName, message),
        error ?? ''
      );
    }
  }

  /**
   * Severe errors causing application crash or stoppage.
   */
  public fatal(
    pageName: string,
    componentName: string,
    message: string,
    error?: any
  ): void;
  public fatal(componentName: string, message: string, error?: any): void;
  public fatal(arg1: string, arg2: string, arg3?: any, arg4?: any) {
    if (this.shouldLog('fatal')) {
      const {
        pageName,
        componentName,
        message,
        data: error,
      } = this.resolveArgs(arg1, arg2, arg3, arg4);
      console.error(
        this.formatMessage('fatal', pageName, componentName, message),
        error ?? ''
      );
    }
  }
}

export const Logger = new LoggerService();
