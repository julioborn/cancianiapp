-- Agrega Bife de chorizo y Tomahawk al catálogo de Carnes.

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
