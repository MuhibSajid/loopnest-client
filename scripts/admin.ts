import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { client, db } from "../lib/db";

// Minimal Better Auth instance (no Next.js plugins) so this script can run in plain Node
const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(db, { client }),
  emailAndPassword: { enabled: true },
});

async function seedAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD;
  const name = process.env.SEED_ADMIN_NAME?.trim() || "LoopNest Admin";

  if (!email || !password) {
    throw new Error("Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in .env.local");
  }
  if (password.length < 8) throw new Error("SEED_ADMIN_PASSWORD must be at least 8 characters");

  const users = db.collection("user");
  const existing = await users.findOne({ email });

  if (!existing) {
    await auth.api.signUpEmail({ body: { name, email, password } });
    console.log("Admin user created.");
  } else {
    console.log("User already exists, promoting to admin (password unchanged).");
  }

  await users.updateOne({ email }, { $set: { role: "admin", isActive: true } });
  console.log(`Done: ${email} is now an admin.`);
}

async function deleteUser(emailArg?: string) {
  const email = emailArg?.trim().toLowerCase();
  if (!email) throw new Error("Usage: delete <email>");

  const users = db.collection("user");
  const user = await users.findOne({ email });
  if (!user) {
    console.log("No user found with that email.");
    return;
  }

  // userId may be stored as ObjectId or string depending on the adapter, so match both
  const ids: unknown[] = [user._id, String(user._id)];
  const s = await db.collection("session").deleteMany({ userId: { $in: ids } } as never);
  const a = await db.collection("account").deleteMany({ userId: { $in: ids } } as never);
  await users.deleteOne({ _id: user._id });
  console.log(`Deleted ${email} (sessions: ${s.deletedCount}, accounts: ${a.deletedCount}).`);
}

async function main() {
  const [cmd, arg] = process.argv.slice(2);
  if (cmd === "seed") await seedAdmin();
  else if (cmd === "delete") await deleteUser(arg);
  else console.log("Usage:\n  seed\n  delete <email>");
}

main()
  .catch((err) => {
    console.error("Failed:", err.message);
    process.exitCode = 1;
  })
  .finally(() => client.close());