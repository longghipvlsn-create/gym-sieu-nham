-- GYM SIÊU NHẨM – cơ sở dữ liệu Supabase
-- Chạy 1 lần: Supabase → SQL Editor → New query → dán toàn bộ file này → Run.
-- Đăng nhập bằng họ tên + mã PIN (4–6 số). Chỉ quản lý (admin) mới thêm người và cấp PIN. Trình duyệt KHÔNG đọc thẳng bảng,
-- mọi thao tác đi qua các hàm gym_* bên dưới, mỗi người chỉ chạm được dữ liệu của mình.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.gym_users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  name_key text not null unique,
  pin_hash text not null,
  fails int not null default 0,
  locked_until timestamptz,
  is_admin boolean not null default false,
  last_seen timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.gym_sessions (
  token uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.gym_users(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- Mỗi bản ghi là một "tài liệu": coll = 'days' (mỗi ngày), 'log' (từng set), 'inbody' (lần đo)
create table if not exists public.gym_docs (
  user_id uuid not null references public.gym_users(id) on delete cascade,
  coll text not null check (coll in ('days','log','inbody','plan')),
  id text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, coll, id)
);

alter table public.gym_users enable row level security;
alter table public.gym_sessions enable row level security;
alter table public.gym_docs enable row level security;
revoke all on public.gym_users, public.gym_sessions, public.gym_docs from anon, authenticated;

create or replace function public.gym_key(p_name text) returns text
language sql immutable as $$ select lower(regexp_replace(trim(p_name), '\s+', ' ', 'g')) $$;

create or replace function public.gym_uid(p_token uuid) returns uuid
language plpgsql security definer set search_path = public as $$
declare v uuid;
begin
  select user_id into v from gym_sessions where token = p_token and created_at > now() - interval '180 days';
  if v is null then raise exception 'Phiên đăng nhập đã hết hạn, anh/chị đăng nhập lại nhé'; end if;
  return v;
end $$;

create or replace function public.gym_login(p_name text, p_pin text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare u gym_users; v_tok uuid;
begin
  select * into u from gym_users where name_key = gym_key(p_name);
  -- trả lỗi bằng JSON (không raise) để số lần nhập sai được lưu lại
  if u.id is null then return json_build_object('error', 'Sai họ tên hoặc mã PIN'); end if;
  if u.locked_until is not null and u.locked_until > now() then
    return json_build_object('error', 'Nhập sai nhiều lần, thử lại sau ít phút');
  end if;
  if u.pin_hash <> crypt(p_pin, u.pin_hash) then
    update gym_users set fails = fails + 1,
      locked_until = case when fails + 1 >= 5 then now() + interval '10 minutes' else null end
      where id = u.id;
    return json_build_object('error', 'Sai họ tên hoặc mã PIN');
  end if;
  update gym_users set fails = 0, locked_until = null where id = u.id;
  insert into gym_sessions(user_id) values (u.id) returning token into v_tok;
  update gym_users set last_seen = now() where id = u.id;
  return json_build_object('token', v_tok, 'name', u.name, 'is_admin', u.is_admin);
end $$;

create or replace function public.gym_logout(p_token uuid) returns void
language sql security definer set search_path = public as $$ delete from gym_sessions where token = p_token $$;

create or replace function public.gym_list(p_token uuid, p_coll text) returns json
language plpgsql security definer set search_path = public as $$
declare v uuid := gym_uid(p_token);
begin
  return coalesce((select json_agg(json_build_object('id', id, 'data', data)) from gym_docs where user_id = v and coll = p_coll), '[]'::json);
end $$;

-- Ghi gộp: chỉ thay các trường gửi lên, giữ nguyên trường cũ
create or replace function public.gym_set(p_token uuid, p_coll text, p_id text, p_data jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare v uuid := gym_uid(p_token);
begin
  if length(p_id) > 80 or pg_column_size(p_data) > 20000 then raise exception 'Dữ liệu quá lớn'; end if;
  insert into gym_docs(user_id, coll, id, data) values (v, p_coll, p_id, p_data)
  on conflict (user_id, coll, id) do update set data = gym_docs.data || excluded.data, updated_at = now();
end $$;

create or replace function public.gym_del(p_token uuid, p_coll text, p_id text) returns void
language plpgsql security definer set search_path = public as $$
declare v uuid := gym_uid(p_token);
begin
  delete from gym_docs where user_id = v and coll = p_coll and id = p_id;
end $$;

-- ===== QUẢN TRỊ =====
create or replace function public.gym_admin_uid(p_token uuid) returns uuid
language plpgsql security definer set search_path = public as $$
declare v uuid := gym_uid(p_token);
begin
  if not exists (select 1 from gym_users where id = v and is_admin) then raise exception 'Chỉ quản lý mới làm được việc này'; end if;
  return v;
end $$;

-- Danh sách thành viên kèm số buổi tập và ngày ăn chuẩn 7 ngày gần nhất
create or replace function public.gym_admin_list(p_token uuid) returns json
language plpgsql security definer set search_path = public as $$
declare a uuid := gym_admin_uid(p_token);
begin
  return coalesce((select json_agg(x order by x.name) from (
    select u.id, u.name, u.is_admin, u.created_at, u.last_seen,
      (select count(*) from gym_docs d where d.user_id = u.id and d.coll = 'days' and (d.data->>'trained')::boolean is true
         and to_date(d.id, 'YYYYMMDD') > current_date - 7) as tap7,
      (select count(*) from gym_docs d where d.user_id = u.id and d.coll = 'days' and d.data->>'eat' like '✅%'
         and to_date(d.id, 'YYYYMMDD') > current_date - 7) as an7,
      (select max(d.updated_at) from gym_docs d where d.user_id = u.id) as last_update
    from gym_users u) x), '[]'::json);
end $$;

create or replace function public.gym_admin_add(p_token uuid, p_name text, p_pin text) returns void
language plpgsql security definer set search_path = public, extensions as $$
declare a uuid := gym_admin_uid(p_token);
begin
  if length(trim(coalesce(p_name,''))) < 2 then raise exception 'Họ tên quá ngắn'; end if;
  if p_pin !~ '^\d{4,6}$' then raise exception 'Mã PIN phải gồm 4–6 chữ số'; end if;
  if exists (select 1 from gym_users where name_key = gym_key(p_name)) then raise exception 'Tên này đã có, thêm họ hoặc biệt danh để phân biệt'; end if;
  insert into gym_users(name, name_key, pin_hash) values (trim(p_name), gym_key(p_name), crypt(p_pin, gen_salt('bf')));
end $$;

create or replace function public.gym_admin_reset(p_token uuid, p_user uuid, p_pin text) returns void
language plpgsql security definer set search_path = public, extensions as $$
declare a uuid := gym_admin_uid(p_token);
begin
  if p_pin !~ '^\d{4,6}$' then raise exception 'Mã PIN phải gồm 4–6 chữ số'; end if;
  update gym_users set pin_hash = crypt(p_pin, gen_salt('bf')), fails = 0, locked_until = null where id = p_user;
  delete from gym_sessions where user_id = p_user;
end $$;

create or replace function public.gym_admin_delete(p_token uuid, p_user uuid) returns void
language plpgsql security definer set search_path = public as $$
declare a uuid := gym_admin_uid(p_token);
begin
  if p_user = a then raise exception 'Không tự xoá tài khoản quản lý'; end if;
  delete from gym_users where id = p_user;
end $$;

-- Tạo tài khoản quản lý đầu tiên: chạy 1 lần trong SQL Editor (đổi tên và PIN)
-- select public.gym_bootstrap_admin('Mai Tài Long', '123456');
create or replace function public.gym_bootstrap_admin(p_name text, p_pin text) returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  if p_pin !~ '^\d{4,6}$' then raise exception 'Mã PIN phải gồm 4–6 chữ số'; end if;
  insert into gym_users(name, name_key, pin_hash, is_admin) values (trim(p_name), gym_key(p_name), crypt(p_pin, gen_salt('bf')), true)
  on conflict (name_key) do update set is_admin = true, pin_hash = excluded.pin_hash, fails = 0, locked_until = null;
end $$;

revoke all on function public.gym_uid(uuid), public.gym_admin_uid(uuid), public.gym_bootstrap_admin(text, text) from public, anon, authenticated;
grant execute on function public.gym_login(text, text), public.gym_logout(uuid),
  public.gym_list(uuid, text), public.gym_set(uuid, text, text, jsonb), public.gym_del(uuid, text, text),
  public.gym_admin_list(uuid), public.gym_admin_add(uuid, text, text), public.gym_admin_reset(uuid, uuid, text), public.gym_admin_delete(uuid, uuid) to anon;
