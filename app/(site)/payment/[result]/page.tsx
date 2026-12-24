import Link from "next/link";
import { notFound } from "next/navigation";

const messages = {
  success: ["Payment successful", "Your payment has been verified."],
  fail: ["Payment failed", "The payment was not completed. You can try again."],
  cancel: ["Payment cancelled", "You cancelled the payment."],
} as const;

export default async function Result({ params, searchParams }: { params: Promise<{ result: string }>; searchParams: Promise<{ tran_id?: string }> }) {
  const { result } = await params;
  const { tran_id } = await searchParams;
  if (!Object.hasOwn(messages, result)) notFound();
  const [title, text] = messages[result as keyof typeof messages];
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-3 text-muted-foreground">{text}</p>
      {tran_id && <p className="mt-2 text-xs">Transaction: {tran_id}</p>}
      <Link href="/dashboard/requests" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">View my requests</Link>
    </div>
  );
}
