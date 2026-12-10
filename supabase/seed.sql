-- Datos de ejemplo extraídos de las capturas de "el Corte Canciani".

insert into public.categories (slug, name, sort_order) values
  ('carnes', 'Carnes', 1),
  ('achuras', 'Achuras', 2),
  ('embutidos', 'Embutidos', 3),
  ('congelados', 'Congelados', 4);

insert into public.cut_tags (slug, name) values
  ('parrilla', 'Parrilla'),
  ('horno', 'Horno');

insert into public.store_locations (name, street, city, province, opening_hours) values
  ('Canciani — Calchaquí', 'Sargento Cabral 1282', 'Calchaquí', 'Santa Fe', 'Lun a sáb 8:00 a 20:00h');

insert into public.delivery_slots (label, start_time, end_time, fulfillment_type) values
  ('Entrega refrigerada 9:30 a 12:30h', '09:30', '12:30', 'delivery'),
  ('Entrega refrigerada 14 a 18:30h', '14:00', '18:30', 'delivery'),
  ('Retiro en local 9 a 13h', '09:00', '13:00', 'pickup'),
  ('Retiro en local 16 a 20h', '16:00', '20:00', 'pickup');

with carnes as (select id from public.categories where slug = 'carnes'),
     parrilla as (select id from public.cut_tags where slug = 'parrilla'),
     inserted as (
       insert into public.products
         (category_id, slug, name, short_description, description, price_per_kg, is_featured, sort_order)
       select carnes.id, v.slug, v.name, v.short_description, v.description, v.price_per_kg, v.is_featured, v.sort_order
       from carnes, (values
         ('ojo-de-bife', 'Ojo de bife', 'Corte de selección',
          'La joya de la parrilla. El Ojo de bife es un corte que tiene enamorados a los parrilleros de todo el mundo. Su fama se debe a una combinación perfecta: sabor profundo y terneza que se deshace en la boca. Ideal para una comida familiar, una cena especial o simplemente para darte un capricho, este corte garantiza una experiencia culinaria inolvidable.',
          28900.00, true, 1),
         ('vacio', 'Vacío', 'Corte de selección', null, 24600.00, true, 2),
         ('bola-de-lomo', 'Bola de lomo', 'Corte de selección', null, 23000.00, false, 3),
         ('costilla', 'Costilla', 'Corte de selección', null, 24900.00, false, 4)
       ) as v(slug, name, short_description, description, price_per_kg, is_featured, sort_order)
       returning id, slug
     )
insert into public.product_cut_tags (product_id, cut_tag_id)
select inserted.id, parrilla.id from inserted, parrilla;

with carnes as (select id from public.categories where slug = 'carnes'),
     horno as (select id from public.cut_tags where slug = 'horno'),
     parrilla as (select id from public.cut_tags where slug = 'parrilla'),
     inserted as (
       insert into public.products
         (category_id, slug, name, short_description, description, price_per_kg, is_featured, sort_order)
       select carnes.id, v.slug, v.name, v.short_description, v.description, v.price_per_kg, false, v.sort_order
       from carnes, (values
         ('peceto', 'Peceto', 'Corte de selección',
          'Magro y tierno. El Peceto es un corte redondeado, prácticamente sin grasa, ideal para cocciones lentas al horno o para un vitel toné clásico. Se deshace en finas fetas y absorbe muy bien cualquier salsa o marinado.',
          26500.00, 5),
         ('matambre', 'Matambre', 'Corte de selección',
          'El infaltable de los asados. El Matambre es un corte fino y versátil, perfecto para la parrilla o para arrollar relleno. Su textura particular lo hace ideal tanto para un asado de domingo como para una picada especial.',
          21800.00, 6)
       ) as v(slug, name, short_description, description, price_per_kg, sort_order)
       returning id, slug
     )
insert into public.product_cut_tags (product_id, cut_tag_id)
select inserted.id, horno.id from inserted, horno where inserted.slug = 'peceto'
union all
select inserted.id, parrilla.id from inserted, parrilla where inserted.slug = 'matambre';

with carnes as (select id from public.categories where slug = 'carnes'),
     parrilla as (select id from public.cut_tags where slug = 'parrilla'),
     inserted as (
       insert into public.products
         (category_id, slug, name, short_description, description, price_per_kg, is_featured, sort_order)
       select carnes.id, v.slug, v.name, v.short_description, v.description, v.price_per_kg, v.is_featured, v.sort_order
       from carnes, (values
         ('bife-de-chorizo', 'Bife de chorizo', 'Corte de selección',
          'El clásico que nunca falla. Jugoso y de sabor intenso, con una capa de grasa justa que potencia el gusto en la parrilla. Es el corte preferido para quienes buscan un bife generoso, tierno y lleno de sabor en cada bocado.',
          29500.00, true, 7),
         ('tomahawk', 'Tomahawk', 'Corte premium',
          'La estrella de cualquier asado. El Tomahawk es un bife ancho con el hueso largo de la costilla, pensado para compartir. Su marmoleado intenso y cocción lenta sobre brasas lo convierten en una pieza espectacular, tanto en sabor como en presentación.',
          42000.00, true, 8)
       ) as v(slug, name, short_description, description, price_per_kg, is_featured, sort_order)
       returning id, slug
     )
insert into public.product_cut_tags (product_id, cut_tag_id)
select inserted.id, parrilla.id from inserted, parrilla;

with carnes as (select id from public.categories where slug = 'carnes'),
     parrilla as (select id from public.cut_tags where slug = 'parrilla'),
     inserted as (
       insert into public.products
         (category_id, slug, name, short_description, description, price_per_kg, is_featured, sort_order)
       select carnes.id, 'lomo', 'Lomo', 'Corte premium',
         'El mas tierno de todos. El Lomo es un corte extra magro y de una terneza excepcional, perfecto para medallones a la parrilla o al horno. Su versatilidad y textura delicada lo convierten en la eleccion ideal para una ocasion especial.',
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

with carnes as (select id from public.categories where slug = 'carnes'),
     parrilla as (select id from public.cut_tags where slug = 'parrilla'),
     inserted as (
       insert into public.products
         (category_id, slug, name, short_description, description, price_per_kg, is_featured, sort_order)
       select carnes.id, 'caja-de-entranas', 'Caja de Entranas', 'Pack x3',
         'Tres entranas de primera calidad, envasadas al vacio y listas para la parrilla. La entrana es uno de los cortes mas jugosos y sabrosos del asado argentino, con una textura fibrosa caracteristica que se potencia al punto justo de coccion.',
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
