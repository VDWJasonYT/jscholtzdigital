
create table public.billing_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
create table public.billing_quotes (
  id uuid primary key default gen_random_uuid(),
  access_hash text unique not null check (access_hash ~ '^[0-9a-f]{64}$'),
  quote_no bigint generated always as identity unique,
  client_name text not null check (length(client_name) between 1 and 160),
  client_email text not null check (length(client_email) between 3 and 254),
  description text not null check (length(description) between 1 and 4000),
  total_cents bigint not null check (total_cents between 500 and 100000000),
  deposit_cents bigint not null check (deposit_cents between 500 and total_cents),
  retainer_cents bigint not null default 0 check (retainer_cents = 0 or retainer_cents between 500 and 10000000),
  retainer_cycles integer not null default 0 check (retainer_cycles between 0 and 120),
  expires_at timestamptz not null,
  accepted_at timestamptz,
  created_at timestamptz not null default now(),
  voided_at timestamptz
);
create table public.billing_attempts (
  id uuid primary key default gen_random_uuid(),
  quote_id uuid not null references public.billing_quotes(id),
  kind text not null check (kind in ('deposit','balance','retainer')),
  amount_cents bigint not null check (amount_cents >= 500),
  recurring_cents bigint not null default 0 check (recurring_cents >= 0),
  recurring_cycles integer not null default 0 check (recurring_cycles >= 0),
  recurring_start date,
  consent_at timestamptz,
  provider_subscription_token text,
  status text not null default 'pending' check (status in ('pending','complete','review')),
  created_at timestamptz not null default now(),
  unique(quote_id,kind)
);
create table public.billing_payments (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.billing_attempts(id),
  provider_payment_id text not null unique,
  gross_cents bigint not null check (gross_cents >= 0),
  fee_cents bigint,
  net_cents bigint,
  received_at timestamptz not null default now(),
  email_status text not null default 'not_configured' check (email_status in ('not_configured','pending','sent','failed')),
  mode text not null default 'sandbox' check (mode = 'sandbox')
);
create index billing_payments_attempt_idx on public.billing_payments(attempt_id);
alter table public.billing_admins enable row level security;
alter table public.billing_quotes enable row level security;
alter table public.billing_attempts enable row level security;
alter table public.billing_payments enable row level security;
revoke all on public.billing_admins,public.billing_quotes,public.billing_attempts,public.billing_payments from anon, authenticated;
grant all on public.billing_admins,public.billing_quotes,public.billing_attempts,public.billing_payments to service_role;
grant usage, select on sequence public.billing_quotes_quote_no_seq to service_role;
create function public.billing_record_sandbox_payment(p_attempt uuid, p_provider_id text, p_gross bigint, p_fee bigint, p_net bigint, p_token text)
returns uuid language plpgsql security invoker set search_path = '' as $$
declare a public.billing_attempts%rowtype; new_id uuid; existing public.billing_payments%rowtype;
begin
 select * into a from public.billing_attempts where id=p_attempt for update;
 if not found then raise exception 'unknown attempt'; end if;
 select * into existing from public.billing_payments where provider_payment_id=p_provider_id;
 if found then
   if existing.attempt_id<>p_attempt or existing.gross_cents<>p_gross then raise exception 'mismatched duplicate'; end if;
   return existing.id;
 end if;
 if a.kind='retainer' then
   if p_token is null or char_length(p_token)<8 then raise exception 'missing subscription token'; end if;
   if a.provider_subscription_token is not null and a.provider_subscription_token<>p_token then raise exception 'subscription mismatch'; end if;
   if p_gross<>a.recurring_cents then raise exception 'amount mismatch'; end if;
 elsif p_gross<>a.amount_cents then raise exception 'amount mismatch';
 elsif a.status='complete' then
   update public.billing_attempts set status='review' where id=p_attempt;
   raise exception 'duplicate one-time payment; manual reconciliation required';
 end if;
 insert into public.billing_payments(attempt_id,provider_payment_id,gross_cents,fee_cents,net_cents)
 values(p_attempt,p_provider_id,p_gross,p_fee,p_net) returning id into new_id;
 update public.billing_attempts set status='complete',provider_subscription_token=coalesce(provider_subscription_token,p_token) where id=p_attempt;
 return new_id;
end $$;
revoke all on function public.billing_record_sandbox_payment(uuid,text,bigint,bigint,bigint,text) from public,anon,authenticated;
grant execute on function public.billing_record_sandbox_payment(uuid,text,bigint,bigint,bigint,text) to service_role;

create or replace function public.billing_record_sandbox_payment(p_attempt uuid, p_provider_id text, p_gross bigint, p_fee bigint, p_net bigint, p_token text)
returns uuid language plpgsql security invoker set search_path = '' as $$
declare a public.billing_attempts%rowtype; new_id uuid; existing public.billing_payments%rowtype; review_required boolean := false;
begin
 select * into a from public.billing_attempts where id=p_attempt for update;
 if not found then raise exception 'unknown attempt'; end if;
 select * into existing from public.billing_payments where provider_payment_id=p_provider_id;
 if found then
   if existing.attempt_id<>p_attempt or existing.gross_cents<>p_gross then raise exception 'mismatched duplicate'; end if;
   return existing.id;
 end if;
 if a.kind='retainer' then
   if p_token is null or char_length(p_token)<8 then raise exception 'missing subscription token'; end if;
   if a.provider_subscription_token is not null and a.provider_subscription_token<>p_token then raise exception 'subscription mismatch'; end if;
   if p_gross<>a.recurring_cents then raise exception 'amount mismatch'; end if;
 elsif p_gross<>a.amount_cents then raise exception 'amount mismatch';
 elsif a.status in ('complete','review') then review_required := true;
 end if;
 insert into public.billing_payments(attempt_id,provider_payment_id,gross_cents,fee_cents,net_cents)
 values(p_attempt,p_provider_id,p_gross,p_fee,p_net) returning id into new_id;
 update public.billing_attempts set status=case when review_required then 'review' else 'complete' end,provider_subscription_token=coalesce(provider_subscription_token,p_token) where id=p_attempt;
 return new_id;
end $$;
