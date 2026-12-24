import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { Navbar } from "@/components/site/navbar";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  if ((session.user as { role?: string }).role !== "admin") redirect("/");
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-4 py-8">
        <nav className="mb-6 flex flex-wrap gap-2 text-sm font-semibold">
          {["dashboard", "requests", "operators", "catalog"].map((p) => (
            <Link key={p} href={`/admin/${p}`} className="rounded-full border border-border px-4 py-2 capitalize hover:bg-muted">{p}</Link>
          ))}
        </nav>
        {children}
      </main>
    </>
  );
}
