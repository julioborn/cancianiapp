-- Agrega Caja de Entrañas al catálogo y carga fotos para Ojo de bife,
-- Matambre y Tomahawk.

with carnes as (select id from public.categories where slug = 'carnes'),
     parrilla as (select id from public.cut_tags where slug = 'parrilla'),
     inserted as (
       insert into public.products
         (category_id, slug, name, short_description, description, price_per_kg, is_featured, sort_order)
       select carnes.id, 'caja-de-entranas', 'Caja de Entrañas', 'Pack x3',
         'Tres entrañas de primera calidad, envasadas al vacío y listas para la parrilla. La entraña es uno de los cortes más jugosos y sabrosos del asado argentino, con una textura fibrosa característica que se potencia al punto justo de cocción.',
         32000.00, true, 10
       from carnes
       returning id, slug
     )
insert into public.product_cut_tags (product_id, cut_tag_id)
select inserted.id, parrilla.id from inserted, parrilla;

insert into public.product_images (product_id, url, sort_order)
select p.id, v.url, v.sort_order
from public.products p
join (values
  ('ojo-de-bife', '/products/ojo-de-bife.png', 0),
  ('matambre', '/products/matambre.png', 0),
  ('tomahawk', '/products/tomahawk.png', 0),
  ('caja-de-entranas', '/products/caja-de-entranas-1.png', 0),
  ('caja-de-entranas', '/products/caja-de-entranas-2.png', 1)
) as v(slug, url, sort_order) on v.slug = p.slug;
