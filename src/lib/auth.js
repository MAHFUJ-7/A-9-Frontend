import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const uri = process.env.BETTER_AUTH_MONGODB_URI;
if (!uri) {
  console.warn(
    "BETTER_AUTH_MONGODB_URI is not set. Auth will use mongodb://localhost:27017 until it is configured.",
  );
}

const client = new MongoClient(uri || "mongodb://localhost:27017");
const db = client.db(process.env.BETTER_AUTH_DB_NAME || "equipment-rental");

export { db as authDb };

const socialProviders = {};
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  socialProviders.google = {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  };
}

function buildTrustedOrigins() {
  const configured = [
    process.env.BETTER_AUTH_TRUSTED_ORIGINS,
    process.env.BETTER_AUTH_URL,
    process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
    process.env.NEXT_PUBLIC_APP_URL,
  ]
    .filter(Boolean)
    .flatMap((value) => value.split(","))
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);

  const origins = new Set(configured);

  if (process.env.NODE_ENV !== "production") {
    ["http://localhost:3000", "http://localhost:3100", "http://127.0.0.1:3000"].forEach(
      (origin) => origins.add(origin),
    );
  }

  return [...origins];
}

export const auth = betterAuth({
  baseURL:
    process.env.BETTER_AUTH_URL ||
    process.env.NEXT_PUBLIC_BETTER_AUTH_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    "http://localhost:3000",
  trustedOrigins: buildTrustedOrigins(),
  database: mongodbAdapter(db, { client, usePlural: true, transaction: false }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  socialProviders,
  advanced: {
    ipAddress: {
      ipAddressHeaders: ["x-forwarded-for", "x-real-ip"],
    },
  },
  rateLimit: {
    enabled: true,
    window: 60,
    max: 120,
    customRules: {
      "/sign-in/*": { window: 60, max: 20 },
      "/sign-up/*": { window: 60, max: 10 },
    },
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "customer",
        input: false,
      },
      phone: {
        type: "string",
        required: false,
        defaultValue: "",
        input: false,
      },
      address: {
        type: "string",
        required: false,
        defaultValue: "",
        input: false,
      },
    },
  },
  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google", "email-password"],
    },
  },
});
