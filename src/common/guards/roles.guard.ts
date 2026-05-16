import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { MESSAGES } from '../constants';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { UserRole } from '../enums';
import { RequestUser } from '../types/request-user.type';

type AuthenticatedRequest = Request & {
  user?: RequestUser;
};

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles?.length) {
      return true;
    }

    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const user = request.user;

    if (!user) {
      throw new UnauthorizedException(MESSAGES.AUTH_REQUIRED);
    }

    if (!requiredRoles.includes(user.role)) {
      throw new ForbiddenException(MESSAGES.FORBIDDEN);
    }

    return true;
  }
}
