import { headers } from "next/headers";
import jwt from "jsonwebtoken";
import { auth } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return Response.json({ message: "JWT_SECRET is not configured" }, { status: 500 });
  }

  const { user } = session;
  const token = jwt.sign(
    {
      uid: user.id,
      email: user.email,
      name: user.name,
      role: user.role || "customer",
    },
    secret,
    {
      expiresIn: "1d",
      issuer: process.env.JWT_ISSUER || "rentforge:auth",
      audience: process.env.JWT_AUDIENCE || "rentforge:api",
    },
  );

  return Response.json({ token, role: user.role || "customer" });
}
