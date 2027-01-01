create table if not exists public.pulse_messages (
  id bigint generated always as identity primary key,
  room text not null,
  kind text not null check (kind in ('text', 'voice')),
  sender text not null,
  body text,
  audio_url text,
  created_at timestamptz not null default now()
);
create index if not exists pulse_messages_room_idx
  on public.pulse_messages (room, created_at desc);

create table if not exists public.blocked_users (
  email text primary key,
  full_name text not null,
  attempts integer not null default 7,
  reason text not null default 'Tried Seven attempts to open unauthorized administration',
  blocked_at timestamptz not null default now()
);
