export type UserRole =
  | 'call-center'
  | 'inventory-control'
  | 'planning'
  | 'credit-control'
  | 'inside-sales'
  | 'it-team';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}
