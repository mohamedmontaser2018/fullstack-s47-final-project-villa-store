# Session 47 – Final Project: React "Villa" Store

Rebuilt from the **iNSTANT FULL-ON-SW** recording *"session-47 2026-12-09 Final Project"* (`finalinstant37`).

## What the session covered
1. **New project** with `npx create-react-app finalinstant37`, cleaning the CRA files, then `npm i react-router-dom axios react-use-cart`.
2. **Router** – `createBrowserRouter` + `<RouterProvider router={router}/>`.
3. **Data layer** – `Data/AllData.js`: `createContext`, `useState`/`useEffect` + axios to dummyjson, `<apiValue.Provider value={text}>{children}</apiValue.Provider>`, exported as `{ AllData, apiValue }` and wrapped around the router; pages read it with `useContext(apiValue)`.
4. **Cart** – `<CartProvider>`, `useCart().addItem(item)` on each product, `CartPage` using `items, updateItemQuantity, removeItem, totalItems, totalUniqueItems, cartTotal, emptyCart, isEmpty`.
5. **Product → Details** – `NavLink to={`/details/${item.id}`}`, `useParams()` and `data[id - 1]`.
6. **Using a ready HTML template** – choosing a free template (templatemo "Villa Agency") and converting it to React components with the *HTML-to-JSX* tool (`class` → `className`, self-closing tags, `{/* comments */}`): `Preloader`, `SubNav`, `Navbar` (sticky header), `Banner`, `Footer`, grouped in an `AllTemp` component; template assets go into `public/`.
7. **Carousel in React** – `npm i react-owl-carousel` with its CSS imports; it threw a runtime error because the library needs jQuery on `window` (debugged in class).

## This rebuild
Vite + React 18 instead of CRA, same structure and ideas:
- `Layout` route with `<Outlet/>` so Preloader/SubNav/Navbar/Footer appear on every page
- Home (banner slider, featured accordion, live stats, top-rated products), Products (category filter + search), Details (image gallery, info table, add to cart), Cart, Contact
- Banner slider written with `useState` + `setInterval` (no jQuery dependency)
- Original CSS in the template's spirit (the template's own images/CSS are not redistributed here)

```bash
npm install
npm run dev
```
