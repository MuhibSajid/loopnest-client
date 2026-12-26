import { betterAuth } from "better-auth";
import { createAuthMiddleware } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { client, db } from "./db";

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(db, { client }),
  // প্রথম সংযোগ ব্যর্থ হলে driver নিজে আর সংযোগ করে না, তাই প্রতিবার connect() (সংযুক্ত থাকলে সাথে সাথে ফেরে)
  hooks: {
    before: createAuthMiddleware(async () => {
      await client.connect();
    }),
  },
  emailAndPassword: { enabled: true },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
  user: {
    additionalFields: {
      role: { type: "string", required: false, defaultValue: "customer", input: false },
      phone: { type: "string", required: false },
      isActive: { type: "boolean", required: false, defaultValue: true, input: false },
    },
  },
  plugins: [
    jwt({
      jwt: {
        expirationTime: "15m",
        definePayload: ({ user }) => {
          const u = user as typeof user & { role?: string };
          return { id: u.id, email: u.email, name: u.name, role: u.role ?? "customer" };
        },
      },
    }),
    nextCookies(), // always last
  ],
});