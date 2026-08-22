import { redirect } from "next/navigation";

interface LearnPageProps {
  searchParams: Promise<{ spark?: string }>;
}

export default async function LearnPage({ searchParams }: LearnPageProps) {
  const params = await searchParams;
  if (params?.spark) {
    redirect(`/journey/${params.spark}`);
  }
  redirect("/journey/1");
}
