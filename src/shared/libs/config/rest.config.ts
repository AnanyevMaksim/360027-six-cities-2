import { config } from 'dotenv';
import convict from 'convict';
import { inject, injectable } from 'inversify';
import { Component } from '../../types/index.js';
import { Logger } from '../logger/index.js';
import { Config } from './config.interface.js';
import { REST_SCHEMA, RestSchema } from './rest.schema.js';

@injectable()
export class RestConfig implements Config<RestSchema> {
  private readonly config: RestSchema;

  constructor(@inject(Component.Logger) private readonly logger: Logger) {
    const { error } = config();

    if (error && (!('code' in error) || error.code !== 'ENOENT')) {
      throw new Error('Cannot read .env file');
    }

    const restConfig = convict<RestSchema>(REST_SCHEMA);
    restConfig.validate({ allowed: 'strict' });
    this.config = restConfig.getProperties();
    this.logger.info('Configuration loaded');
  }

  public get<T extends keyof RestSchema>(key: T): RestSchema[T] {
    return this.config[key];
  }
}
