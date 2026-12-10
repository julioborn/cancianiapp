-- Agrega Lomo al catálogo y carga las fotos reales recibidas para los
-- cortes que ya tienen imagen disponible.

with carnes as (select id from public.categories where slug = 'carnes'),
     parrilla as (select id from public.cut_tags where slug = 'parrilla'),
     inserted as (
       insert into public.products
         (category_id, slug, name, short_description, description, price_per_kg, is_featured, sort_order)
       select carnes.id, 'lomo', 'Lomo', 'Corte premium',
         'El más tierno de todos. El Lomo es un corte extra magro y de una terneza excepcional, perfecto para medallones a la parrilla o al horno. Su versatilidad y textura delicada lo convierten en la elección ideal para una ocasión especial.',
         34000.00, true, 9
       from carnes
       returning id, slug
     )
insert into public.product_cut_tags (product_id, cut_tag_id)
select inserted.id, parrilla.id from inserted, parrilla;

insert into public.product_images (product_id, url, sort_order)
select p.id, v.url, 0
from public.products p
join (values
  ('bife-de-chorizo', '/products/bife-de-chorizo.png'),
  ('vacio', '/products/vacio.png'),
  ('costilla', '/products/costilla.png'),
  ('peceto', '/products/peceto.png'),
  ('lomo', '/products/lomo.png')
) as v(slug, url) on v.slug = p.slug;
