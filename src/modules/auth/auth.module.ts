import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { OAuthVerificationService } from './oauth-verification.service';

@Module({
  providers: [AuthService, OAuthVerificationService],
  exports: [AuthService, OAuthVerificationService],
})
export class AuthModule {}
