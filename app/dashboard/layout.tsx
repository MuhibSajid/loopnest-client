import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { Navbar } from "@/components/site/navbar";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  const role = (session.user as { role?: string }).role;
  if (role === "operator") redirect("/operator/dashboard");
  if (role === "admin") redirect("/admin/dashboard");
  if (role !== "customer") redirect("/");

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-4 py-8">
        <nav className="mb-6 flex flex-wrap gap-2 text-sm font-semibold">
          {[["/dashboard", "Overview"], ["/dashboard/request-pickup", "Request pickup"], ["/dashboard/requests", "My requests"]].map(([href, label]) => (
            <Link key={href} href={href} className="rounded-full border border-border px-4 py-2 hover:bg-muted">{label}</Link>
          ))}
        </nav>
        {children}
      </main>
    </>
  );
}
