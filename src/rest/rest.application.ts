import { Logger } from '../shared/libs/logger/index.js';
import { Config, RestSchema } from '../shared/libs/config/index.js';

export class RestApplication {
  constructor(
    private readonly logger: Logger,
    private readonly config: Config<RestSchema>,
  ) {}

  public init(): void {
    this.logger.info('Application initialized');
    this.logger.info(`Port: ${this.config.get('port')}`);
  }
}
