-- OPTIONAL STAGING/TEST DATA ONLY.
-- Run this after schema.sql if you want the DEMO2026 code in a persistent Supabase staging project.
-- Do not run it against the final production database.

insert into public.members (id,name,email,plan,subscription_status)
values ('00000000-0000-0000-0000-000000000001','Demo Student','student@example.com','pro','active')
on conflict (email) do nothing;

insert into public.access_codes (code,label,member_id,plan,max_uses)
values ('DEMO2026','Demo access','00000000-0000-0000-0000-000000000001','pro',100)
on conflict (code) do nothing;
