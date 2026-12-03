-- Senior free-trial intake. Participant health/disability characteristics are stored separately.

create sequence public.senior_trial_inquiry_no_seq;

create table public.senior_trial_inquiries (
  id uuid primary key default gen_random_uuid(),
  inquiry_no text not null unique
    default ('ST-' || to_char(now() at time zone 'Asia/Seoul', 'YYYY') || '-' ||
             lpad(nextval('public.senior_trial_inquiry_no_seq')::text, 5, '0')),
  institution_name text not null,
  institution_location text not null,
  institution_type text not null check (institution_type in ('nursing_home', 'day_care', 'nursing_hospital', 'senior_welfare_center', 'other')),
  contact_person text not null,
  contact text not null,
  contact_email text not null,
  expected_participants text not null check (expected_participants in ('5_or_less', '6_to_10', '11_to_15', '16_to_20_plus')),
  age_groups text[] not null check (cardinality(age_groups) > 0 and age_groups <@ array['70s', '80s', '90s']::text[]),
  expectations text[] not null default '{}'
    check (expectations <@ array['memory', 'emotional_stability', 'physical_activity', 'social_connection']::text[]),
  preferred_days text[] not null check (cardinality(preferred_days) > 0 and preferred_days <@ array['mon', 'tue', 'wed', 'thu', 'fri']::text[]),
  preferred_time text not null check (preferred_time in ('morning', 'noon', 'afternoon', 'flexible')),
  preferred_date text not null default '',
  regular_program_interest text not null check (regular_program_interest in ('yes', 'decide_after_trial')),
  inquiry text not null default '',
  status text not null default 'new' check (status in ('new', 'reviewing', 'completed', 'cancelled')),
  internal_memo text not null default '',
  consent_privacy boolean not null check (consent_privacy),
  consent_privacy_at timestamptz not null default now(),
  consent_sensitive boolean not null default false,
  consent_sensitive_at timestamptz,
  consent_version text not null default '',
  lang text not null default 'ko' check (lang in ('ko', 'en')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (consent_sensitive = (consent_sensitive_at is not null))
);
create index senior_trial_inquiries_created_idx on public.senior_trial_inquiries (created_at desc);
create index senior_trial_inquiries_status_created_idx on public.senior_trial_inquiries (status, created_at desc);

create table public.senior_trial_inquiry_sensitive_details (
  inquiry_id uuid primary key references public.senior_trial_inquiries (id) on delete cascade,
  participant_traits text[] not null
    check (cardinality(participant_traits) > 0 and participant_traits <@ array['wheelchair', 'hearing', 'cognitive', 'communication']::text[]),
  created_at timestamptz not null default now()
);

create trigger senior_trial_inquiries_touch
  before update on public.senior_trial_inquiries
  for each row execute function private.touch_updated_at();

alter table public.senior_trial_inquiries enable row level security;
alter table public.senior_trial_inquiry_sensitive_details enable row level security;

revoke all on table public.senior_trial_inquiries, public.senior_trial_inquiry_sensitive_details from public, anon, authenticated;
revoke all on sequence public.senior_trial_inquiry_no_seq from public, anon, authenticated;

grant select, update on public.senior_trial_inquiries to authenticated;
create policy senior_trial_inquiries_admin_read on public.senior_trial_inquiries
  for select to authenticated using (private.is_admin());
create policy senior_trial_inquiries_admin_update on public.senior_trial_inquiries
  for update to authenticated using (private.can_write()) with check (private.can_write());

grant select, delete on public.senior_trial_inquiry_sensitive_details to authenticated;
create policy senior_trial_sensitive_read on public.senior_trial_inquiry_sensitive_details
  for select to authenticated using (private.can_view_sensitive());
create policy senior_trial_sensitive_delete on public.senior_trial_inquiry_sensitive_details
  for delete to authenticated using (private.can_view_sensitive() and private.is_owner());

grant all on public.senior_trial_inquiries, public.senior_trial_inquiry_sensitive_details to service_role;
grant usage, select on sequence public.senior_trial_inquiry_no_seq to service_role;

create function public.submit_senior_trial_inquiry(p jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  traits text[] := coalesce(array(select jsonb_array_elements_text(coalesce(p->'participant_traits', '[]'::jsonb))), '{}'::text[]);
  inquiry public.senior_trial_inquiries%rowtype;
begin
  if cardinality(traits) > 0 and not coalesce((p->>'consent_sensitive')::boolean, false) then
    raise exception 'sensitive_consent_required' using errcode = 'P0001';
  end if;

  insert into public.senior_trial_inquiries (
    institution_name, institution_location, institution_type, contact_person, contact,
    contact_email, expected_participants, age_groups, expectations, preferred_days,
    preferred_time, preferred_date, regular_program_interest, inquiry, consent_privacy,
    consent_sensitive, consent_sensitive_at, consent_version, lang
  ) values (
    btrim(p->>'institution_name'), btrim(p->>'institution_location'), p->>'institution_type',
    btrim(p->>'contact_person'), btrim(p->>'contact'), lower(btrim(p->>'contact_email')),
    p->>'expected_participants',
    coalesce(array(select jsonb_array_elements_text(coalesce(p->'age_groups', '[]'::jsonb))), '{}'::text[]),
    coalesce(array(select jsonb_array_elements_text(coalesce(p->'expectations', '[]'::jsonb))), '{}'::text[]),
    coalesce(array(select jsonb_array_elements_text(coalesce(p->'preferred_days', '[]'::jsonb))), '{}'::text[]),
    p->>'preferred_time', btrim(coalesce(p->>'preferred_date', '')),
    p->>'regular_program_interest', btrim(coalesce(p->>'inquiry', '')), true,
    cardinality(traits) > 0, case when cardinality(traits) > 0 then now() else null end,
    coalesce(p->>'consent_version', ''), coalesce(p->>'lang', 'ko')
  ) returning * into inquiry;

  if cardinality(traits) > 0 then
    insert into public.senior_trial_inquiry_sensitive_details (inquiry_id, participant_traits)
    values (inquiry.id, traits);
  end if;

  return jsonb_build_object('id', inquiry.id, 'inquiry_no', inquiry.inquiry_no);
end $$;

revoke all on function public.submit_senior_trial_inquiry(jsonb) from public, anon, authenticated;
grant execute on function public.submit_senior_trial_inquiry(jsonb) to service_role;
