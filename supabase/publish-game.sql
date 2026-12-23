-- Publish the configured game. Safe to rerun.

update public.game_days
set published = true
where slug = 'reannillion-2026';

-- This result should contain one row with published = true.
select slug, title, published
from public.game_days
where slug = 'reannillion-2026';
