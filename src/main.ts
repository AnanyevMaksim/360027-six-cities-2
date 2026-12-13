import { PinoLogger } from './shared/libs/logger/index.js';
import { RestApplication } from './rest/index.js';
import { RestConfig } from './shared/libs/config/index.js';

function bootstrap(): void {
  const logger = new PinoLogger();
  const config = new RestConfig(logger);
  const application = new RestApplication(logger, config);
  application.init();
}

try {
  bootstrap();
} catch (error) {
  console.error('Application initialization failed:', error instanceof Error ? error.message : 'Unknown error');
  process.exitCode = 1;
}
