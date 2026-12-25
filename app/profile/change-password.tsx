"use client";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { card, field } from "@/lib/customer";

export function ChangePassword() {
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const newPassword = String(data.get("new"));
    if (newPassword !== data.get("confirm")) return void toast.error("New passwords do not match");

    setBusy(true);
    const { error } = await authClient.changePassword({
      currentPassword: String(data.get("current")),
      newPassword,
      revokeOtherSessions: true,
    });
    setBusy(false);
    if (error) return void toast.error(error.message ?? "Could not change password");
    toast.success("Password updated");
    form.reset();
  }

  return (
    <form onSubmit={onSubmit} className={`${card} mt-6 grid gap-3`}>
      <h2 className="text-lg font-bold">Change password</h2>
      <p className="text-sm text-muted-foreground">For accounts that log in with email and password.</p>
      <input name="current" type="password" required autoComplete="current-password" aria-label="Current password" placeholder="Current password" className={field} />
      <input name="new" type="password" required minLength={8} autoComplete="new-password" aria-label="New password" placeholder="New password (8+ characters)" className={field} />
      <input name="confirm" type="password" required minLength={8} autoComplete="new-password" aria-label="Confirm new password" placeholder="Confirm new password" className={field} />
      <Button type="submit" disabled={busy}>{busy ? "Updating…" : "Update password"}</Button>
    </form>
  );
}