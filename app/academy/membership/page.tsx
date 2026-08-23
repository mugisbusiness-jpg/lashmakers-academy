import { requireMember } from "@/lib/session";
import { MembershipPlans } from "@/components/MembershipPlans";

export default async function MembershipPage() {
  const member = await requireMember();
  return (
    <>
      <div className="eyebrow">Membership</div>
      <h1 style={{marginTop:10}}>Choose your level.</h1>
      <p className="muted" style={{maxWidth:650}}>Recurring memberships unlock the right course library and live-class access automatically.</p>
      <div style={{marginTop:30}}><MembershipPlans current={member.plan}/></div>
    </>
  );
}
