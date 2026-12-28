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

## New construction widgets (chrisgrano.com/new-construction)

`dist/new-construction.js` draws the new construction community map, the Coming Soon list with the watchlist form, and the builder cards. Data lives in `new-construction/communities.json` and is fetched at page load (cached for about an hour), so updating that one file updates the page. No rebuild needed.

Embed (Luxury Presence: mount points in Custom Content sections, the script in Global Scripts limited to the page):

```html
<div data-nc="map" data-lead-endpoint="https://…"></div>
<div data-nc="coming" data-lead-endpoint="https://…"></div>
<div data-nc="builders"></div>
<span data-nc-count="communities"></span> <!-- also builders, soon -->
<script src="https://cdn.jsdelivr.net/gh/chrisgrano/suburbs-map@main/dist/new-construction.js"></script>
```

- Forms POST JSON (`kind: "new-construction"`, `intent`: incentives | tour | interest-list | watchlist, community, builder, town, name, email, phone, towns, timeframe, message, page) to `data-lead-endpoint`. Without an endpoint the forms show Chris's number instead.
- The page never links visitors to builder websites (registering directly with a builder can cost a buyer their representation).
- `communities.json`: one community per line; `status` is coming_soon, pre_sales, grand_opening, model_open, now_selling, final_homes or sold_out (sold_out is hidden). `price` is a number or null; `priceLabel` is what's shown.
- Community cards list live MLS homes. `homesFor` asks the site's own Luxury Presence home search (`/federation`, not a documented API) for new builds near the pin, and `matchHomes` keeps those whose MLS subdivision matches the community name. If that request fails, the cards show without homes.
- Edit `new-construction/src/*`, then `node new-construction/build.js`. After pushing, purge `https://purge.jsdelivr.net/gh/chrisgrano/suburbs-map@main/dist/new-construction.js` (and the json).

## Mortgage calculator (chrisgrano.com/mortgage-calculator)

Edit `mortgage-calculator/source.html`, run `node mortgage-calculator/build.js`, commit `dist/mortgage-calculator.js`, then purge it on jsDelivr. The page needs `<div id="cgm-root"></div>` in a Custom Content section and the CG-MC loader block in Global Scripts. The default rates in `source.html` are typed in by hand. Prefill with `?price=&downpct=&rate=&tax=&ins=&hoa=`.
