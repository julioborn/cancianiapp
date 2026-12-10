-- Agrega Peceto y Matambre al catálogo de Carnes.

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
