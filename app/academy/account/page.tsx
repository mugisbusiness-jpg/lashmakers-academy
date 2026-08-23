import { requireMember } from "@/lib/session";
import { LogoutButton } from "@/components/LogoutButton";

export default async function AccountPage() {
  const member=await requireMember();
  return (
    <>
      <div className="eyebrow">Profile</div><h1 style={{marginTop:10}}>Your academy access.</h1>
      <div className="card" style={{maxWidth:650}}>
        <div className="row"><span className="muted">Name</span><strong>{member.name}</strong></div>
        <div className="row"><span className="muted">Email</span><strong>{member.email}</strong></div>
        <div className="row"><span className="muted">Membership</span><strong style={{textTransform:"capitalize"}}>{member.plan}</strong></div>
        <div className="row"><span className="muted">Status</span><strong>{member.subscription_status}</strong></div>
        <div style={{marginTop:20}}><LogoutButton/></div>
      </div>
    </>
  );
}
