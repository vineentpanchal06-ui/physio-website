-- Add locality and appointment preferences to existing website enquiries.
alter table public.leads
  add column if not exists locality text,
  add column if not exists preferred_date date,
  add column if not exists preferred_time text;
