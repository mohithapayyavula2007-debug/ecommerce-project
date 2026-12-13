# Stockroom – React e-commerce front end

A responsive store built with **React 18, Vite and React Router**, using the free
[Fake Store API](https://fakestoreapi.com) as its data source.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

Requires Node 18+ and an internet connection (products load from the API).

## Features

- Browse all products fetched live from the API
- Search by name (debounced), filter by category, filter by max price, sort
- Category filter is stored in the URL (`/?category=jewelery`)
- Product details page (`/product/:id`) with quantity picker
- Cart: add, change quantity, remove, empty, totals, free shipping over $100
- Cart survives page reloads (localStorage)
- Loading spinner, error message with retry, empty states, 404 page
- Responsive layout (mobile, tablet, desktop), keyboard focus styles

## Module 4 concept map

| Concept | Where to look |
|---|---|
| Components | `src/components/*` (Navbar, ProductCard, Filters, CartItem …) |
| Props | `ProductCard({ product })`, `Filters({ search, onSearch, … })`, `Rating`, `CartItem` |
| State (`useState`) | `Shop.jsx` (search, sort, maxPrice), `ProductDetails.jsx` (qty), `ProductCard.jsx` (added flash) |
| Effects (`useEffect`) | `hooks/useFetch.js` (fetch + abort cleanup), `hooks/useDebounce.js`, `CartContext.jsx` (localStorage sync) |
| `useMemo` / `useCallback` | `Shop.jsx` filtered list, `useFetch.js` retry |
| `useReducer` + Context | `context/CartContext.jsx` |
| Custom hooks | `useFetch`, `useDebounce`, `useCart` |
| Routing | `App.jsx` (`Routes`), `useParams`, `useNavigate`, `useSearchParams`, `NavLink` |
| Conditional rendering & lists | loading/error/empty states, `.map()` with `key` |
| Controlled inputs | `Filters.jsx` |

## Project structure

```
src/
  api.js                 API URL + price formatter
  App.jsx, main.jsx      routes + providers
  context/CartContext.jsx
  hooks/useFetch.js, useDebounce.js
  components/            reusable UI pieces
  pages/                 Shop, ProductDetails, Cart, NotFound
  index.css              all styles
```

## Ideas to extend

1. Add a wishlist (another context + localStorage).
2. Add pagination or "load more".
3. Add a dark mode toggle.
4. Write tests for the cart reducer with Vitest.
