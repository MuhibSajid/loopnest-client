import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { DashboardShell } from "@/components/dashboard/shell";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/unauthorized");
  const role = (session.user as { role?: string }).role;
  if (role === "operator") redirect("/operator/dashboard");
  if (role === "admin") redirect("/admin/dashboard");
  if (role !== "customer") redirect("/access-denied");
  return <DashboardShell role="customer" name={session.user.name}>{children}</DashboardShell>;
}