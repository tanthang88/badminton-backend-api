import { Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { and, eq } from 'drizzle-orm';
import { MESSAGES } from '../../common/constants';
import { DRIZZLE, Database } from '../../database/database.provider';
import { oauthAccounts, users } from '../../database/schema';
import { VerifiedOAuthProfile } from './oauth-verification.service';

@Injectable()
export class AuthService {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  async findOrCreateOAuthUser(profile: VerifiedOAuthProfile) {
    const existingAccount = await this.db.query.oauthAccounts.findFirst({
      where: and(
        eq(oauthAccounts.provider, profile.provider),
        eq(oauthAccounts.providerAccountId, profile.providerAccountId),
      ),
      with: {
        user: true,
      },
    });

    if (existingAccount) {
      return existingAccount.user;
    }

    return this.db.transaction(async (tx) => {
      const existingUser = profile.email
        ? await tx.query.users.findFirst({
            where: eq(users.email, profile.email),
          })
        : undefined;

      const user =
        existingUser ??
        (
          await tx
            .insert(users)
            .values({
              email: profile.email,
              fullName: profile.fullName,
              avatarUrl: profile.avatarUrl,
              lastLoginAt: new Date(),
            })
            .returning()
        )[0];

      if (!user) {
        throw new InternalServerErrorException(MESSAGES.USER_CREATION_FAILED);
      }

      await tx.insert(oauthAccounts).values({
        userId: user.id,
        provider: profile.provider,
        providerAccountId: profile.providerAccountId,
        providerEmail: profile.email,
        rawProfile: profile.rawProfile,
      });

      return user;
    });
  }
}
