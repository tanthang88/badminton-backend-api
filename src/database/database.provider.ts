import { ConfigService } from '@nestjs/config';
import { PostgresJsDatabase, drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

export const DRIZZLE = Symbol('DRIZZLE');

export type Database = PostgresJsDatabase<typeof schema>;

export const databaseProvider = {
  provide: DRIZZLE,
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => {
    const client = postgres(configService.getOrThrow<string>('DATABASE_URL'), {
      prepare: false,
      ssl: configService.getOrThrow<boolean>('DATABASE_SSL') ? 'require' : false,
    });

    return drizzle(client, { schema });
  },
};
