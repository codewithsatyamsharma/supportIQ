declare module "jsonwebtoken" {
  export interface SignOptions { expiresIn?: string | number }
  export interface JwtPayload { [key: string]: unknown; userId?: string; role?: string }
  export class JsonWebTokenError extends Error {}
  export class TokenExpiredError extends JsonWebTokenError {}
  const jwt: {
    sign(payload: object, secret: string, options?: SignOptions): string;
    verify(token: string, secret: string): string | JwtPayload;
  };
  export default jwt;
}
