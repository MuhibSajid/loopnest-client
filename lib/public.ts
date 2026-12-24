export type Category = { _id: string; name: string; description: string; image: string; pricePerKg: number; examples?: string[] };

export async function getCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/categories`, { next: { revalidate: 60 } });
    return res.ok ? (await res.json()).data : [];
  } catch {
    return [];
  }
}
