import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Request } from 'express';
import { UserRole } from '../enums';
import { RequestUser } from '../types/request-user.type';

type AuthenticatedRequest = Request & {
  user?: RequestUser;
};

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

    return request.user?.role === UserRole.ADMIN;
  }
}
