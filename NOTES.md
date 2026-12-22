# Notes

## Coffee Spot screenshot gallery — done (2026-12-22)

The Coffee Spot app has no public demo URL. All screenshots come from the app running on a local computer, using test data.

### Source app

The local copy is at `..\Online Shopping Cart System`.
It is the `papi-corvo/coffee-spot-website` repo with `node_modules`, `.env` and `data/coffeespot.db`.
Start it with `node server.js`, then open `http://localhost:3000`.

Local URLs:

| View | URL |
| --- | --- |
| Customer menu | `http://localhost:3000` |
| Cashier | `http://localhost:3000/cashier` (after staff login) |
| Admin | `http://localhost:3000/admin` (after admin login) |

### Screenshots

8 screens, JPG, 1262 x 800, 47 to 101 KB each, in `images/projects/coffee-spot/`:

1. `menu.jpg` — customer home and featured picks
2. `coffee-selection.jpg` — menu grid
3. `product.jpg` — product detail (Cafe Latte)
4. `cart.jpg` — cart panel with two items
5. `checkout.jpg` — pick-up or delivery and payment method
6. `tracking.jpg` — order status for test order A-3233D511
7. `admin.jpg` — admin overview
8. `cashier.jpg` — staff cashier queue

The database in `data/coffeespot.db` holds test data. The order tracking screen uses test order A-3233D511.

### Gallery code

- `script.js` — `COFFEE_GALLERY` list and `GALLERIES` map. `Gallery` now takes a project key (`sari` or `coffee`) and sets the dialog label and image `alt` text from the project name. `Zoom` adds the full-screen zoom view.
- `index.html` — Coffee Spot `View project` button opens the gallery with `data-gallery="coffee"`. The gallery frame opens the zoom view on tap. CSS and JS links use `?v=0.2.2` to beat the browser cache.
- `style.css` — shared gallery styles plus the zoom view styles (`/* ===== SCREENSHOT ZOOM ===== */`).
- Version labels and `CHANGELOG.md` were not changed.

### Mobile zoom

On a phone, the desktop screenshots are too small to read in the gallery card. Tap a screenshot to open the zoom view. It opens at a readable size and lets you drag to move, pinch or scroll to zoom, double-tap to toggle, or use the `-`, `FIT` and `+` buttons. Esc or the close button goes back to the gallery.
