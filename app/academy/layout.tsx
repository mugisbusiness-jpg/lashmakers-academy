import { AppShell } from "@/components/AppShell";
import { requireMember } from "@/lib/session";

export default async function AcademyLayout({ children }: { children: React.ReactNode }) {
  const member = await requireMember();
  return <AppShell member={member}>{children}</AppShell>;
}
