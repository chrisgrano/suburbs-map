# suburbs-map

One Chicagoland suburbs map, two looks:

- **Sweet Home Chicagoland** (`data-brand="shcl"`): navy and sky blue, a snapshot card for every town.
- **CG Home Specialists** (`data-brand="cghs"`): charcoal and gold with serif headings. A town's card links to its chrisgrano.com guide page. Towns without a guide page show on the map but can't be clicked.

## Embed

```html
<div data-suburbs-map data-brand="cghs"></div>
<script src="https://cdn.jsdelivr.net/gh/chrisgrano/suburbs-map@main/dist/suburbs-map.js"></script>
```

## Editing

- Towns, prices and blurbs: `src/data/regions.json`
- Map shapes, highways, Metra lines: `src/data/geo.json`
- Which towns have a chrisgrano.com guide page: `src/brands/cghs-guides.json`
- Look: `src/base.css` (shared), `src/themes/shcl.css`, `src/themes/cghs.css`
- Behavior: `src/app.js`; markup: `src/template.html`; brand text and fonts: `build.js`
- Optional `data-map-only` on the map element shows just the region tabs, map and region list, leaving off the newcomer notes, call box and "About the numbers" fine print (used on the chrisgrano.com home page).
- Optional `data-notes-after="<css selector>"` on the map element moves the newcomer notes and call box to just after that element on the page.

Then run `node build.js` and commit `dist/suburbs-map.js`. `reference/` keeps the Sweet Home Chicagoland embed as it was live on 2026-12-05.
