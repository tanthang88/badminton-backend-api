import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { validateEnv } from './core/config/env.validation';
import { AuthModule } from './modules/auth/auth.module';
import { PollsModule } from './modules/polls/polls.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv,
    }),
    DatabaseModule,
    AuthModule,
    PollsModule,
  ],
})
export class AppModule {}
