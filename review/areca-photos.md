# Areca Leaf Plates gallery

The current local preview uses **AI-generated mockups**. These are temporary
illustrations pending approved product photography. The sleeve and leaf motif
are design concepts. The number of items in each stack does not specify a pack
quantity. No supplier photos, logos, claims or pack sizes were copied into the site.

## Gallery sources

The studio pack designs, empty overhead views and serving scenes were created
with OpenAI image generation for this preview. The five links below informed
the visual direction only. They are third-party references with no verified
commercial reuse permission. No third-party asset is served by the gallery.

- [Pack and stack](https://5.imimg.com/data5/SELLER/Default/2024/11/469193890/JT/PO/FH/220710258/8-inch-square-areca-leaf-plate-500x500.jpg)
- [Size guide](https://5.imimg.com/data5/SELLER/Default/2024/12/472108937/ZJ/WU/GM/220710258/8-inch-square-areca-leaf-plate-500x500.jpg)
- [Grilled food](https://5.imimg.com/data5/SELLER/Default/2024/11/469194077/YX/EV/TQ/220710258/8-inch-square-areca-leaf-plate-500x500.jpg)
- [Food detail](https://5.imimg.com/data5/SELLER/Default/2024/11/469194184/OI/LT/UG/220710258/8-inch-square-areca-leaf-plate-500x500.jpg)
- [Serving view](https://5.imimg.com/data5/SELLER/Default/2024/11/469194295/LI/KM/RM/220710258/8-inch-square-areca-leaf-plate-500x500.jpg)

## Files and replacement

Pack and empty views in `public/images/areca/` use the prefixes `square`, `round`,
`bowl` and `rectangle`. Only the pack and empty plate views are shared across sizes. Shallow,
classic and deep round plates use the same illustrative round shape. Refer to
the specifications and size guides for the listed depth.

| WebP suffix | Dimensions | Use |
| --- | --- | --- |
| -pack | 1254 × 1254 | Vaniga sleeve and stack |
| -small | 500 × 500 | Listings, related items, homepage carousel and index |
| plates-render.webp | 720 × 720 | Transparent AI mockup for the homepage category card |
| -top | 627 × 627 | Empty overhead view and size guide |
| -table | 621 × 621 | Food on a wooden table |
| -dish | Trimmed to the rim | Overhead food and tableware with transparent edges |
| grip.webp | 1254 × 1254 | Shared hand reference for the serving cards |

Each product has a distinct tabletop scene and a separate overhead serving.
The fifth slide combines AI-generated transparent WebP cutouts in an SVG.
Every frame spans 40 cm across 1,000 drawing units. A plate 30 cm wide spans
750 units. A plate 15 cm wide spans 375 units. The rectangle spans 575 × 375
units. The same hands stay at a fixed scale, with their grip points spaced
one plate width apart. The fingers sit behind the dish and the thumbs overlap
the rim. When replacing a dish cutout, trim transparent padding to the outer
rim and keep the camera directly overhead. The tabletop photos are close-ups
with individual framing.

### Portion scale

Nominal outer area is π × (diameter / 2)² for circles and length × width for
rectangles. A 30 cm plate has roughly 707 cm² compared with 177 cm² for
a 15 cm round plate. The 25 cm and 15 cm squares have nominal footprints
of 625 and 225 cm². These areas guide the relative portions only. Sloped
rims, corner radii and unknown base dimensions reduce the usable area.
No exact food weights or liquid capacities have been inferred.

Large plates show meals with sides. Smaller plates show fewer individual
pieces, down to a single jalebi or modak on the 15 cm round. Shallow
plates use low arrangements and small dabs of chutney. A kathi roll cut
in half and a single row of paniyarams suit the 23 × 15 cm rectangle.

The revised bowl mockups use 1,254 × 1,254 px for the pack, top and table views
and 500 × 500 px for the listing. The thin edges, folds and fibres reference
[snandiga’s palm leaf bowl photograph](https://www.needpix.com/photo/824307/round-plates-palm-leaf-material-dishware-wooden)
([CC0](https://creativecommons.org/publicdomain/zero/1.0/)). The reference
informs the material appearance only.

Sharp encoded the local WebPs. Astro builds the 15 measurement graphics and
15 serving cards in `src/pages/images/areca/[id].svg.ts`. Nominal inch
sizes and catalogue centimetre measurements come from `src/data/areca.ts`.
The measurement diagrams are individually framed. Only the fifth slides use a common scale.

Before publication, confirm the packaging design and replace mockups with
licensed product photos if genuine product photography is required. The current
artwork falls below the preferred 1,600 px source resolution.
