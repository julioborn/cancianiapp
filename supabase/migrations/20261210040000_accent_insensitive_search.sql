-- Búsqueda insensible a tildes: "vacio" debe encontrar "Vacío".

create extension if not exists unaccent;

create or replace function public.search_products(search_query text)
returns table (id uuid)
language sql
stable
as $$
  select p.id
  from public.products p
  where p.is_active
    and unaccent(p.name) ilike unaccent('%' || search_query || '%')
  order by p.sort_order;
$$;
