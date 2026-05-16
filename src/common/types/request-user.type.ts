import { UserRole } from '../enums';

export type RequestUser = {
  id: string;
  email?: string;
  role: UserRole;
};
