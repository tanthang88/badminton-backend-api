import { Injectable, NotImplementedException } from '@nestjs/common';
import { OAuthProvider } from '../../common/enums';

export type VerifiedOAuthProfile = {
  provider: OAuthProvider;
  providerAccountId: string;
  email?: string;
  fullName: string;
  avatarUrl?: string;
  rawProfile: unknown;
};

@Injectable()
export class OAuthVerificationService {
  verifyGoogleToken(idToken: string): Promise<VerifiedOAuthProfile> {
    void idToken;

    return Promise.reject(
      new NotImplementedException(
        'Google OAuth verification must validate the id_token with Google and return a normalized profile.',
      ),
    );
  }

  verifyZaloToken(accessToken: string): Promise<VerifiedOAuthProfile> {
    void accessToken;

    return Promise.reject(
      new NotImplementedException(
        'Zalo OAuth verification must call Zalo profile APIs and return a normalized profile.',
      ),
    );
  }
}
