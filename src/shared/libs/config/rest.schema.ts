import convict from 'convict';
import validator from 'convict-format-with-validator';

const MIN_PORT = 1;
const MAX_PORT = 65535;

convict.addFormats(validator);
convict.addFormat({
  name: 'strict-port',
  coerce: (value: string) => /^\d+$/.test(value) ? Number(value) : value,
  validate: (value: unknown) => {
    if (typeof value !== 'number' || !Number.isInteger(value) || value < MIN_PORT || value > MAX_PORT) {
      throw new Error('must be an integer from 1 to 65535');
    }
  },
});

export type RestSchema = {
  port: number;
  salt: string;
  dbHost: string;
};

export const REST_SCHEMA: convict.Schema<RestSchema> = {
  port: {
    doc: 'Port for incoming connections',
    format: 'strict-port',
    env: 'PORT',
    default: null,
  },
  salt: {
    doc: 'Salt for password hashing',
    format: (value: unknown) => {
      if (typeof value !== 'string' || value.trim().length === 0) {
        throw new Error('must be a non-empty string');
      }
    },
    env: 'SALT',
    default: null,
    sensitive: true,
  },
  dbHost: {
    doc: 'IP address of the database server',
    format: 'ipaddress',
    env: 'DB_HOST',
    default: null,
  },
};
