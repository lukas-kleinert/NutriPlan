-- NutriPlan: počiatočná schéma databázy (Supabase / PostgreSQL)

-- Vyhľadávanie podľa názvu (ILIKE '%text%')
create extension if not exists pg_trgm with schema extensions;

-- 1) PROFILES: ciele a nastavenia používateľa
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  sex text check (sex in ('female', 'male')),
  age int check (age between 10 and 100),
  height_cm numeric(5,1),
  weight_kg numeric(5,1),
  activity_level text check (activity_level in ('low', 'light', 'moderate', 'high')),
  goal text check (goal in ('lose', 'maintain', 'gain')),
  pace text check (pace in ('slow', 'normal', 'fast')),
  target_kcal int,
  target_protein_g int,
  target_carbs_g int,
  target_fat_g int,
  target_fiber_g int,
  cuisines text[] not null default '{}',
  excluded_foods text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- Profil sa vytvorí automaticky pri registrácii
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, new.raw_user_meta_data ->> 'display_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2) FOODS: potraviny (USDA cache + vlastné), hodnoty na 100 g
create table public.foods (
  id bigint generated always as identity primary key,
  source text not null check (source in ('usda', 'manual')),
  fdc_id int unique,
  name text not null,
  brand text,
  kcal_100g numeric(7,2) not null default 0,
  protein_100g numeric(7,2) not null default 0,
  carbs_100g numeric(7,2) not null default 0,
  fat_100g numeric(7,2) not null default 0,
  fiber_100g numeric(7,2) not null default 0,
  sugar_100g numeric(7,2) not null default 0,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  check (source <> 'usda' or fdc_id is not null),
  check (source <> 'manual' or created_by is not null)
);
create index foods_name_trgm on public.foods using gin (name extensions.gin_trgm_ops);

-- 3) RECIPES
create table public.recipes (
  id bigint generated always as identity primary key,
  author_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  description text,
  image_url text,
  servings int not null default 1 check (servings > 0),
  prep_minutes int check (prep_minutes >= 0),
  instructions text,
  tags text[] not null default '{}',
  is_public boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.recipe_ingredients (
  id bigint generated always as identity primary key,
  recipe_id bigint not null references public.recipes (id) on delete cascade,
  food_id bigint not null references public.foods (id),
  amount_g numeric(8,2) not null check (amount_g > 0)
);
create index recipe_ingredients_recipe on public.recipe_ingredients (recipe_id);

-- Výživové hodnoty receptu na 1 porciu
create view public.recipe_nutrition
with (security_invoker = true) as
select
  r.id as recipe_id,
  round(coalesce(sum(f.kcal_100g * ri.amount_g / 100), 0) / r.servings) as kcal,
  round(coalesce(sum(f.protein_100g * ri.amount_g / 100), 0) / r.servings, 1) as protein_g,
  round(coalesce(sum(f.carbs_100g * ri.amount_g / 100), 0) / r.servings, 1) as carbs_g,
  round(coalesce(sum(f.fat_100g * ri.amount_g / 100), 0) / r.servings, 1) as fat_g,
  round(coalesce(sum(f.fiber_100g * ri.amount_g / 100), 0) / r.servings, 1) as fiber_g
from public.recipes r
left join public.recipe_ingredients ri on ri.recipe_id = r.id
left join public.foods f on f.id = ri.food_id
group by r.id, r.servings;

-- 4) JEDÁLNIČEK A HISTÓRIA
create table public.meal_plans (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  plan_date date not null,
  created_at timestamptz not null default now(),
  unique (user_id, plan_date)
);

create table public.meal_plan_items (
  id bigint generated always as identity primary key,
  plan_id bigint not null references public.meal_plans (id) on delete cascade,
  meal_type text not null check (meal_type in ('breakfast', 'lunch', 'dinner', 'snack')),
  recipe_id bigint references public.recipes (id) on delete set null,
  food_id bigint references public.foods (id) on delete set null,
  servings numeric(5,2) not null default 1 check (servings > 0),
  eaten boolean not null default false,
  check (recipe_id is not null or food_id is not null)
);
create index meal_plan_items_plan on public.meal_plan_items (plan_id);

-- 5) ROW LEVEL SECURITY
alter table public.profiles enable row level security;
alter table public.foods enable row level security;
alter table public.recipes enable row level security;
alter table public.recipe_ingredients enable row level security;
alter table public.meal_plans enable row level security;
alter table public.meal_plan_items enable row level security;

-- profiles: iba vlastný riadok
create policy "profiles_select_own" on public.profiles
  for select to authenticated using (id = (select auth.uid()));
create policy "profiles_update_own" on public.profiles
  for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- foods: USDA potraviny vidí každý prihlásený, vlastné len ich autor
-- (USDA riadky bude vkladať Edge Function, nie aplikácia)
create policy "foods_select" on public.foods
  for select to authenticated
  using (source = 'usda' or created_by = (select auth.uid()));
create policy "foods_insert_manual" on public.foods
  for insert to authenticated
  with check (source = 'manual' and created_by = (select auth.uid()));
create policy "foods_update_own" on public.foods
  for update to authenticated
  using (source = 'manual' and created_by = (select auth.uid()))
  with check (source = 'manual' and created_by = (select auth.uid()));
create policy "foods_delete_own" on public.foods
  for delete to authenticated
  using (source = 'manual' and created_by = (select auth.uid()));

-- recipes: verejné vidí každý prihlásený, upravuje len autor
create policy "recipes_select" on public.recipes
  for select to authenticated
  using (is_public or author_id = (select auth.uid()));
create policy "recipes_insert_own" on public.recipes
  for insert to authenticated with check (author_id = (select auth.uid()));
create policy "recipes_update_own" on public.recipes
  for update to authenticated
  using (author_id = (select auth.uid())) with check (author_id = (select auth.uid()));
create policy "recipes_delete_own" on public.recipes
  for delete to authenticated using (author_id = (select auth.uid()));

-- recipe_ingredients: podľa práv k receptu
create policy "ingredients_select" on public.recipe_ingredients
  for select to authenticated
  using (exists (
    select 1 from public.recipes r
    where r.id = recipe_id and (r.is_public or r.author_id = (select auth.uid()))
  ));
create policy "ingredients_write_own" on public.recipe_ingredients
  for all to authenticated
  using (exists (
    select 1 from public.recipes r
    where r.id = recipe_id and r.author_id = (select auth.uid())
  ))
  with check (exists (
    select 1 from public.recipes r
    where r.id = recipe_id and r.author_id = (select auth.uid())
  ));

-- meal_plans a položky: len vlastné
create policy "plans_own" on public.meal_plans
  for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "plan_items_own" on public.meal_plan_items
  for all to authenticated
  using (exists (
    select 1 from public.meal_plans p
    where p.id = plan_id and p.user_id = (select auth.uid())
  ))
  with check (exists (
    select 1 from public.meal_plans p
    where p.id = plan_id and p.user_id = (select auth.uid())
  ));
