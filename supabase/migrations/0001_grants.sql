-- NutriPlan: prístupové práva (GRANT) pre Data API
--
-- Prečo: Postgres kontroluje prístup v dvoch vrstvách:
--   1) GRANT  – či rola smie s tabuľkou vôbec pracovať (SELECT/INSERT/...)
--   2) RLS    – ktoré konkrétne riadky smie vidieť/meniť (politiky v 0000_init.sql)
-- Bez GRANT databáza odmietne dotaz ešte pred RLS ("permission denied for table").
--
-- Práva dávame iba roli `authenticated` (prihlásený používateľ).
-- Rola `anon` (neprihlásený) nedostáva nič – všetky obrazovky s dátami sú až po prihlásení.

grant usage on schema public to authenticated;

-- profiles: riadok vytvára trigger (security definer), používateľ ho len číta a upravuje
grant select, update on public.profiles to authenticated;

-- foods: čítanie + správa vlastných (manual) potravín; USDA riadky vkladá Edge Function
grant select, insert, update, delete on public.foods to authenticated;

-- recepty a ich suroviny
grant select, insert, update, delete on public.recipes to authenticated;
grant select, insert, update, delete on public.recipe_ingredients to authenticated;

-- jedálničky a ich položky (história = položky s eaten = true)
grant select, insert, update, delete on public.meal_plans to authenticated;
grant select, insert, update, delete on public.meal_plan_items to authenticated;

-- pohľad s výživovými hodnotami receptu (security_invoker => platí RLS podkladových tabuliek)
grant select on public.recipe_nutrition to authenticated;

-- Pozn.: stĺpce `generated always as identity` nepotrebujú samostatné právo na sekvenciu.
