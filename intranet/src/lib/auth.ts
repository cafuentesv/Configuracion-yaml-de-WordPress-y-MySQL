import { SignJWT, jwtVerify } from "jose";

const DEFAULT_SECRET = "dev-secret-change-me";

function getSecretKey(): Uint8Array {
  const secret = process.env.JWT_SECRET || DEFAULT_SECRET;
  return new TextEncoder().encode(secret);
}

export interface AuthPayload {
  sub: string; // user id or email
  name?: string;
  role?: string;
}

export async function signToken(payload: AuthPayload, expiresIn = "7d"): Promise<string> {
  return await new SignJWT(payload as unknown as Record<string, unknown>)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(getSecretKey());
}

export async function verifyToken<T = AuthPayload>(token: string): Promise<T | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return payload as unknown as T;
  } catch {
    return null;
  }
}
