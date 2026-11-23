-- Private enquiry storage and admin configuration for Hair & Beauty Creative Hub.
-- Public users submit through TanStack server functions; the browser never receives service-role credentials.

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  enquiry_type text not null check (enquiry_type in (
    'service',
    'workstation_rental',
    'training',
    'business_support',
    'branding_content',
    'mentorship_market_access',
    'partnership',
    'health_safety',
    'general_contact'
  )),
  full_name text not null check (char_length(full_name) between 2 and 120),
  phone text not null default '',
  email text not null default '',
  business_name text not null default '',
  service_category text not null default '',
  preferred_date date,
  rental_period text not null default '' check (rental_period in ('', 'Daily', 'Weekly', 'Monthly')),
  experience text not null default '',
  organisation_name text not null default '',
  message text not null check (char_length(message) between 10 and 3000),
  metadata jsonb not null default '{}'::jsonb check (jsonb_typeof(metadata) = 'object'),
  consent_at timestamptz not null default now(),
  status text not null default 'New' check (status in ('New', 'In progress', 'Responded', 'Closed')),
  internal_notes text not null default '',
  idempotency_key uuid not null unique,
  request_fingerprint text not null,
  client_ip_hash text not null,
  email_notification_status text not null default 'pending'
    check (email_notification_status in ('pending', 'sent', 'failed')),
  email_notification_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint enquiries_contact_method_required check (phone <> '' or email <> '')
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_type_status_created_idx on public.enquiries (enquiry_type, status, created_at desc);
create index if not exists enquiries_client_ip_created_idx on public.enquiries (client_ip_hash, created_at desc);

create table if not exists public.hub_admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'admin' check (role = 'admin'),
  created_at timestamptz not null default now()
);

create table if not exists public.hub_settings (
  id boolean primary key default true check (id = true),
  settings jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id)
);

insert into public.hub_settings (id, settings)
values (
  true,
  '{
    "contact": {
      "businessName": "Hair & Beauty Creative Hub",
      "operator": "Ngebe Holdings (Pty) Ltd",
      "email": "info@cseh.co.za",
      "phone": "082 547 6265",
      "whatsapp": "067 787 2568",
      "address": "66 Belgravia Crescent, Belgravia, East London (KuGompo), Eastern Cape, South Africa",
      "hours": "08:00–18:00",
      "hoursNote": "Closed Sundays",
      "mapHref": "https://www.google.com/maps/search/?api=1&query=66%20Belgravia%20Crescent%2C%20Belgravia%2C%20East%20London%2C%20Eastern%20Cape%2C%20South%20Africa"
    },
    "workstations": {
      "capacity": 15,
      "prices": [
        { "period": "Daily", "price": 250 },
        { "period": "Weekly", "price": 1200 },
        { "period": "Monthly", "price": 4500 }
      ]
    },
    "faqs": [
      {
        "question": "Can I rent a workstation for just one day?",
        "answer": "Yes. A daily rental option is listed at R250. Weekly rental is R1,200 and monthly rental is R4,500. All rental is subject to availability and a workstation agreement; an enquiry does not reserve a station or take payment."
      },
      {
        "question": "Do I need a registered business to enquire about a workstation?",
        "answer": "You can enquire even if you are still working through your business setup. Practitioners using the Hub operate independently under their own business names. The Hub can offer business-registration guidance, but you remain responsible for confirming and meeting the requirements that apply to your business and services."
      },
      {
        "question": "Can I operate under my own business name?",
        "answer": "Yes. The workstation model is intended for independent practitioners to continue building and operating their own brands. Rental is subject to the workstation agreement and shared standards for cleanliness, customer care, safety and professional conduct."
      },
      {
        "question": "Are the Hub''s courses QCTO-accredited?",
        "answer": "Ngebe Holdings is pursuing QCTO accreditation; it has not yet been obtained. Workshops and masterclasses should not be assumed to be accredited qualifications. Before enrolling in a formal programme, ask for the named provider and verify the provider''s current accreditation and the status of that specific programme."
      },
      {
        "question": "Does the Hub provide funding for my business?",
        "answer": "The Hub can discuss business planning and funding-readiness support, such as organising business information and supporting documents. It does not promise or guarantee funding, grants, contracts or a successful application. Any funding decision is made by the relevant funder."
      },
      {
        "question": "How do I enquire about a hair or beauty service?",
        "answer": "Tell us which service you need, your preferred date and how to contact you. The Hub can help connect you with a suitable independent practitioner. That practitioner confirms the service, price and availability. Your enquiry is not a confirmed appointment."
      }
    ]
  }'::jsonb
)
on conflict (id) do nothing;

create or replace function public.set_hub_updated_at()
returns trigger
language plpgsql
set search_path = public, pg_temp
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists enquiries_set_updated_at on public.enquiries;
create trigger enquiries_set_updated_at
before update on public.enquiries
for each row execute function public.set_hub_updated_at();

drop trigger if exists hub_settings_set_updated_at on public.hub_settings;
create trigger hub_settings_set_updated_at
before update on public.hub_settings
for each row execute function public.set_hub_updated_at();

create or replace function public.create_public_enquiry(
  p_enquiry jsonb,
  p_ip_hash text,
  p_request_fingerprint text
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_id uuid;
  v_existing_fingerprint text;
  v_recent_count integer;
begin
  if p_ip_hash is null or p_ip_hash !~ '^[0-9a-f]{64}$' then
    raise exception 'invalid_ip_hash' using errcode = 'P0001';
  end if;

  if p_request_fingerprint is null or p_request_fingerprint !~ '^[0-9a-f]{64}$' then
    raise exception 'invalid_request_fingerprint' using errcode = 'P0001';
  end if;

  -- Lock by idempotency key first so retries from different IPs cannot race into a duplicate insert.
  perform pg_advisory_xact_lock(hashtextextended(p_enquiry ->> 'idempotency_key', 1));

  -- Serialize requests from the same anonymized IP before applying the hourly limit.
  perform pg_advisory_xact_lock(hashtextextended(p_ip_hash, 0));

  select id, request_fingerprint
    into v_id, v_existing_fingerprint
    from public.enquiries
    where idempotency_key = (p_enquiry ->> 'idempotency_key')::uuid
    for update;

  if found then
    if v_existing_fingerprint <> p_request_fingerprint then
      raise exception 'idempotency_conflict' using errcode = 'P0001';
    end if;

    return jsonb_build_object('id', v_id, 'duplicate', true);
  end if;

  select count(*)
    into v_recent_count
    from public.enquiries
    where client_ip_hash = p_ip_hash
      and created_at >= now() - interval '1 hour';

  if v_recent_count >= 5 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;

  insert into public.enquiries (
    enquiry_type,
    full_name,
    phone,
    email,
    business_name,
    service_category,
    preferred_date,
    rental_period,
    experience,
    organisation_name,
    message,
    metadata,
    idempotency_key,
    request_fingerprint,
    client_ip_hash
  )
  values (
    p_enquiry ->> 'enquiry_type',
    p_enquiry ->> 'full_name',
    coalesce(p_enquiry ->> 'phone', ''),
    coalesce(p_enquiry ->> 'email', ''),
    coalesce(p_enquiry ->> 'business_name', ''),
    coalesce(p_enquiry ->> 'service_category', ''),
    nullif(p_enquiry ->> 'preferred_date', '')::date,
    coalesce(p_enquiry ->> 'rental_period', ''),
    coalesce(p_enquiry ->> 'experience', ''),
    coalesce(p_enquiry ->> 'organisation_name', ''),
    p_enquiry ->> 'message',
    coalesce(p_enquiry -> 'metadata', '{}'::jsonb),
    (p_enquiry ->> 'idempotency_key')::uuid,
    p_request_fingerprint,
    p_ip_hash
  )
  returning id into v_id;

  return jsonb_build_object('id', v_id, 'duplicate', false);
end;
$$;

-- RLS is enabled and forced. No anon/authenticated policies exist: public reads and writes are denied.
alter table public.enquiries enable row level security;
alter table public.enquiries force row level security;
alter table public.hub_admin_users enable row level security;
alter table public.hub_admin_users force row level security;
alter table public.hub_settings enable row level security;
alter table public.hub_settings force row level security;

revoke all on table public.enquiries from public, anon, authenticated;
revoke all on table public.hub_admin_users from public, anon, authenticated;
revoke all on table public.hub_settings from public, anon, authenticated;

grant all on table public.enquiries to service_role;
grant all on table public.hub_admin_users to service_role;
grant all on table public.hub_settings to service_role;

revoke all on function public.create_public_enquiry(jsonb, text, text) from public, anon, authenticated;
grant execute on function public.create_public_enquiry(jsonb, text, text) to service_role;

revoke all on function public.set_hub_updated_at() from public, anon, authenticated;
