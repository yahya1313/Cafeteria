// Returned by GET /auth/me (the password is never sent back).
export interface User {
  id: number;
  fullName: string;
  email: string;
}
