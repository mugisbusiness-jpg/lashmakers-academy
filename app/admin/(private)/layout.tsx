import { requireAdmin } from "@/lib/session";
import { AdminShell } from "@/components/AdminShell";
export default async function Layout({children}:{children:React.ReactNode}){await requireAdmin();return <AdminShell>{children}</AdminShell>}
