-- Safe to rerun on an existing Reannillion database.

update public.questions as q
set prompt = 'Name a dinner food Reanna enjoys.'
from public.game_days as g
where q.game_day_id = g.id
  and g.slug = 'reannillion-2026'
  and q.position = 5;
