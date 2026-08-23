import { redirect } from "next/navigation";
import { AccessGate } from "@/components/AccessGate";
import { getCurrentMember } from "@/lib/session";
import { demoMode } from "@/lib/db";

export default async function Home() {
  const member = await getCurrentMember();
  if (member) redirect("/academy");
  return <AccessGate demo={demoMode} />;
}
